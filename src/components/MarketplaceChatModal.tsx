import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import { useMarketplace } from '../context/MarketplaceContext';
import { translateMarketplaceMessage } from '../utils/marketplaceAI';
import {
  X,
  Send,
  Mic,
  Square,
  Image as ImageIcon,
  Search,
  MessageSquare,
  Languages,
  Trash2,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

interface MarketplaceChatModalProps {
  currentLang: Language;
}

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'മലയാളം' }
];

export default function MarketplaceChatModal({ currentLang }: MarketplaceChatModalProps) {
  const {
    currentUser,
    conversations,
    messages,
    activeConversationId,
    setActiveConversationId,
    isChatOpen,
    setIsChatOpen,
    sendChatMessage,
    markConversationRead
  } = useMarketplace();

  const [searchConv, setSearchConv] = useState('');
  const [textInput, setTextInput] = useState('');
  const [chatLang, setChatLang] = useState<Language>(currentLang);
  const [translatedMsgIds, setTranslatedMsgIds] = useState<Record<string, string>>({});

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordedVoiceUrl, setRecordedVoiceUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const myConversations = conversations.filter((c) =>
    currentUser.role === 'farmer' ? c.farmerId === currentUser.id : c.buyerId === currentUser.id
  );

  const filteredConversations = myConversations.filter((c) => {
    const partnerName = currentUser.role === 'farmer' ? c.buyerCompany : c.farmerName;
    return (
      partnerName.toLowerCase().includes(searchConv.toLowerCase()) ||
      (c.cropContext || '').toLowerCase().includes(searchConv.toLowerCase())
    );
  });

  const activeConv =
    myConversations.find((c) => c.id === activeConversationId) || filteredConversations[0] || null;

  const activeMessages = activeConv
    ? messages.filter((m) => m.conversationId === activeConv.id)
    : [];

  useEffect(() => {
    setChatLang(currentLang);
  }, [currentLang]);

  useEffect(() => {
    if (isChatOpen && activeConv) {
      markConversationRead(activeConv.id);
    }
  }, [isChatOpen, activeConv?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages.length, isChatOpen]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  if (!isChatOpen) return null;

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv || !textInput.trim()) return;
    sendChatMessage({
      conversationId: activeConv.id,
      type: 'text',
      text: textInput.trim(),
      lang: chatLang
    });
    setTextInput('');
  };

  const handleStartRecording = async () => {
    setMicError(null);
    setRecordedVoiceUrl(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      setMicError('Voice recording is not supported in this browser. Text messaging remains active.');
      return;
    }

    try {
      // Enable browser hardware noise suppression, echo cancellation, and auto gain
      const rawStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
          sampleRate: 48000
        }
      });

      // Web Audio DSP Voice Denoising Chain (removes low wind/fan rumble & high hiss)
      let recordStream: MediaStream = rawStream;
      let audioCtx: AudioContext | null = null;
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtx = new AudioCtx();
        const source = audioCtx.createMediaStreamSource(rawStream);

        const highPass = audioCtx.createBiquadFilter();
        highPass.type = 'highpass';
        highPass.frequency.value = 110; // cut low-frequency rumble/fan noise

        const lowPass = audioCtx.createBiquadFilter();
        lowPass.type = 'lowpass';
        lowPass.frequency.value = 7200; // cut high-frequency hiss

        const compressor = audioCtx.createDynamicsCompressor();
        compressor.threshold.value = -26;
        compressor.knee.value = 18;
        compressor.ratio.value = 4;
        compressor.attack.value = 0.005;
        compressor.release.value = 0.15;

        const dest = audioCtx.createMediaStreamDestination();
        source.connect(highPass);
        highPass.connect(lowPass);
        lowPass.connect(compressor);
        compressor.connect(dest);
        recordStream = dest.stream;
      } catch {
        // Fallback directly to noise-suppressed rawStream if AudioContext unavailable
      }

      const preferredMime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : 'audio/webm';

      const recorder = new MediaRecorder(recordStream, {
        mimeType: preferredMime,
        audioBitsPerSecond: 32000 // lightweight crisp speech bitrate for fast, zero-lag recording
      });
      audioChunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: preferredMime });
        const reader = new FileReader();
        reader.onloadend = () => {
          setRecordedVoiceUrl(reader.result as string);
        };
        reader.readAsDataURL(blob);
        rawStream.getTracks().forEach((t) => t.stop());
        if (audioCtx && audioCtx.state !== 'closed') {
          audioCtx.close().catch(() => {});
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250); // 250ms timeslices prevent buffering lag
      setIsRecording(true);
      setRecordSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setMicError('Microphone access was denied or unavailable. Please allow microphone permission or send a text message.');
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const handleSendVoice = () => {
    if (!activeConv || !recordedVoiceUrl) return;
    sendChatMessage({
      conversationId: activeConv.id,
      type: 'voice',
      voiceDataUrl: recordedVoiceUrl,
      voiceDurationSec: Math.max(1, recordSeconds),
      lang: chatLang
    });
    setRecordedVoiceUrl(null);
    setRecordSeconds(0);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeConv) return;
    if (!file.type.startsWith('image/')) {
      setMicError('Only image files (JPG, PNG, WebP) are allowed.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setMicError('Image size must be under 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      sendChatMessage({
        conversationId: activeConv.id,
        type: 'image',
        imageDataUrl: reader.result as string,
        imageCaption: file.name,
        lang: chatLang
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleTranslateMessage = (msgId: string, originalText: string) => {
    const translated = translateMarketplaceMessage(originalText, chatLang);
    setTranslatedMsgIds((prev) => ({ ...prev, [msgId]: translated }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#1A3325]/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border border-[#C6D6BE] rounded-3xl max-w-5xl w-full h-[88vh] max-h-[760px] shadow-2xl overflow-hidden flex flex-col">
        {/* Top Modal Header */}
        <div className="px-5 py-3.5 bg-[#244C38] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MessageSquare className="w-5 h-5 text-[#D5A64A]" />
            <div>
              <h3 className="text-sm font-black">AGRONEX Farmer–Buyer Direct Chat</h3>
              <p className="text-[11px] text-[#E5EDE0]">
                Signed in as {currentUser.name} ({currentUser.role === 'farmer' ? 'Farmer' : 'Buyer'})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-xl border border-white/20">
              <Languages className="w-3.5 h-3.5 text-[#D5A64A]" />
              <select
                value={chatLang}
                onChange={(e) => setChatLang(e.target.value as Language)}
                className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer"
                style={{ color: '#FFFFFF', backgroundColor: '#244C38' }}
              >
                {LANG_OPTIONS.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setIsChatOpen(false)}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body: Left Conversations List + Right Active Chat */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0">
          {/* Left Conversations Sidebar */}
          <div className="w-full md:w-72 border-b md:border-b-0 md:border-r border-[#D4DFCD] bg-[#FAFBF7] flex flex-col max-h-48 md:max-h-full">
            <div className="p-3 border-b border-[#E5EDE0]">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#68766C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchConv}
                  onChange={(e) => setSearchConv(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full bg-white border border-[#C6D6BE] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#1A3325]"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredConversations.length === 0 ? (
                <div className="text-center py-8 px-4 text-xs text-[#59665D]">
                  No conversations yet. Click <strong>Chat with Buyer</strong> or <strong>Chat with Farmer</strong> on any profile to start.
                </div>
              ) : (
                filteredConversations.map((c) => {
                  const isActive = activeConv?.id === c.id;
                  const unread = currentUser.role === 'farmer' ? c.unreadForFarmer : c.unreadForBuyer;
                  const title = currentUser.role === 'farmer' ? c.buyerCompany : c.farmerName;
                  const loc = currentUser.role === 'farmer' ? c.buyerLocation : c.farmerLocation;
                  return (
                    <button
                      key={c.id}
                      onClick={() => {
                        setActiveConversationId(c.id);
                        markConversationRead(c.id);
                      }}
                      className={`w-full text-left p-2.5 rounded-2xl border transition cursor-pointer ${
                        isActive
                          ? 'bg-[#E5EDE0] border-[#397B50]'
                          : 'bg-white border-transparent hover:border-[#D4DFCD]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-[#1A3325] truncate">{title}</span>
                        {unread > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#244C38] text-white text-[9px] font-black">
                            {unread}
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-[#59665D] truncate">{loc}</div>
                      <div className="text-[11px] text-[#344A3D] truncate mt-1">
                        {c.lastMessagePreview}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Active Thread */}
          <div className="flex-1 flex flex-col min-h-0 bg-[#F3F1E7]/60">
            {!activeConv ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-xs text-[#59665D] space-y-2">
                <MessageSquare className="w-10 h-10 text-[#8EAD83]" />
                <p className="font-bold text-[#244C38]">Select a conversation to view messages</p>
                <p>You can send text messages, record voice notes, and share crop photographs.</p>
              </div>
            ) : (
              <>
                {/* Thread Header */}
                <div className="px-4 py-3 bg-white border-b border-[#D4DFCD] flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-black text-[#244C38]">
                      {currentUser.role === 'farmer' ? activeConv.buyerCompany : activeConv.farmerName}
                    </div>
                    <div className="text-[11px] text-[#59665D]">
                      {currentUser.role === 'farmer' ? activeConv.buyerLocation : activeConv.farmerLocation}
                      {activeConv.cropContext ? ` • Regarding: ${activeConv.cropContext}` : ''}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E5EDE0] text-[#244C38] text-[10px] font-bold">
                    In-App Saved History
                  </span>
                </div>

                {/* Messages Stream */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {activeMessages.length === 0 ? (
                    <div className="text-center py-10 text-xs text-[#59665D]">
                      Start the conversation with a text message, voice note, or crop photo.
                    </div>
                  ) : (
                    activeMessages.map((m) => {
                      const isMine = m.senderRole === currentUser.role;
                      const translatedText = translatedMsgIds[m.id];
                      return (
                        <div
                          key={m.id}
                          className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                        >
                          <div
                            className={`max-w-md rounded-2xl p-3.5 text-xs shadow-xs space-y-2 ${
                              isMine
                                ? 'bg-[#244C38] text-white rounded-tr-none'
                                : 'bg-white border border-[#D4DFCD] text-[#1A3325] rounded-tl-none'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3 text-[10px] opacity-75">
                              <span className="font-bold">{m.senderName}</span>
                              <span>{m.timestamp}</span>
                            </div>

                            {m.type === 'text' && m.text && (
                              <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                                {m.text}
                              </p>
                            )}

                            {m.type === 'voice' && m.voiceDataUrl && (
                              <div className="space-y-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider opacity-85 block">
                                  Voice Message ({m.voiceDurationSec || 1}s)
                                </span>
                                <audio controls src={m.voiceDataUrl} className="h-8 max-w-full" />
                              </div>
                            )}

                            {m.type === 'image' && m.imageDataUrl && (
                              <div className="space-y-1.5">
                                <img
                                  src={m.imageDataUrl}
                                  alt={m.imageCaption || 'Shared crop photo'}
                                  className="rounded-xl max-h-52 object-cover border border-white/20"
                                />
                                {m.imageCaption && (
                                  <span className="text-[10px] opacity-80 block">{m.imageCaption}</span>
                                )}
                              </div>
                            )}

                            {/* Separate Translation Block (Never replaces original) */}
                            {translatedText && (
                              <div
                                className={`p-2 rounded-xl text-[11px] border ${
                                  isMine
                                    ? 'bg-white/10 border-white/20 text-[#E5EDE0]'
                                    : 'bg-[#F3F1E7] border-[#D4DFCD] text-[#244C38]'
                                }`}
                              >
                                <span className="font-bold block text-[10px] uppercase">
                                  Translated ({LANG_OPTIONS.find((l) => l.code === chatLang)?.label}):
                                </span>
                                <span>{translatedText}</span>
                              </div>
                            )}

                            {!isMine && m.type === 'text' && m.text && (
                              <button
                                onClick={() => handleTranslateMessage(m.id, m.text!)}
                                className="text-[10px] font-bold text-[#397B50] hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                <Languages className="w-3 h-3" />
                                <span>Translate to {LANG_OPTIONS.find((l) => l.code === chatLang)?.label}</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Mic Error / Status */}
                {micError && (
                  <div className="mx-4 mb-2 p-2.5 rounded-xl bg-amber-50 border border-[#D5A64A] text-[11px] text-[#5C4115] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-[#D5A64A] shrink-0" />
                      <span>{micError}</span>
                    </div>
                    <button onClick={() => setMicError(null)} className="font-bold cursor-pointer">
                      Dismiss
                    </button>
                  </div>
                )}

                {/* Voice Preview Bar */}
                {recordedVoiceUrl && (
                  <div className="mx-4 mb-2 p-3 rounded-2xl bg-[#E5EDE0] border border-[#C6D6BE] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#244C38]" />
                      <span className="text-xs font-bold text-[#244C38]">
                        Voice Preview ({recordSeconds}s)
                      </span>
                      <audio controls src={recordedVoiceUrl} className="h-8" />
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setRecordedVoiceUrl(null);
                          setRecordSeconds(0);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-white text-[#B42318] text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Discard</span>
                      </button>
                      <button
                        onClick={handleSendVoice}
                        className="px-4 py-1.5 rounded-xl bg-[#244C38] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Voice</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Input Toolbar */}
                <form
                  onSubmit={handleSendText}
                  className="p-3 bg-white border-t border-[#D4DFCD] flex items-center gap-2"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2.5 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#D4DFCD] text-[#244C38] cursor-pointer"
                    title="Share crop or stock photograph"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </button>

                  {!isRecording ? (
                    <button
                      type="button"
                      onClick={handleStartRecording}
                      className="p-2.5 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#D4DFCD] text-[#244C38] cursor-pointer"
                      title="Record voice message"
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleStopRecording}
                      className="px-3 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold flex items-center gap-1.5 animate-pulse cursor-pointer"
                    >
                      <Square className="w-3.5 h-3.5" />
                      <span>Stop ({recordSeconds}s)</span>
                    </button>
                  )}

                  <input
                    type="text"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-[#F3F1E7] border border-[#C6D6BE] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#1A3325]"
                  />

                  <button
                    type="submit"
                    disabled={!textInput.trim()}
                    className="px-4 py-2.5 rounded-xl bg-[#244C38] hover:bg-[#397B50] disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
