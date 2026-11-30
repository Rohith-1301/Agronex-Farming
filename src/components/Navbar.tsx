import React, { useState } from 'react';
import { Language } from '../types';
import { useFarmer } from '../context/FarmerContext';
import {
  Menu,
  X,
  Bell,
  Globe,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  ArrowRight,
  FileSpreadsheet,
  Download
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  currentLang: Language;
  onSelectLang: (lang: Language) => void;
  onOpenLoginModal: () => void;
  isLoggedIn: boolean;
  userName: string;
}

export default function Navbar({
  currentTab,
  onSelectTab,
  currentLang,
  onSelectLang,
  onOpenLoginModal,
  isLoggedIn
}: NavbarProps) {
  const { profile, notifications, completeNotification, snoozeNotification } = useFarmer();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const activeNotifs = notifications.filter((n) => n.status === 'active');

  const navItems = [
    {
      id: 'home',
      label: currentLang === 'ta' ? 'முகப்பு' : currentLang === 'hi' ? 'होम' : 'Home'
    },
    {
      id: 'dashboard',
      label: currentLang === 'ta' ? 'பண்ணை டாஷ்போர்டு' : currentLang === 'hi' ? 'फार्म डैशबोर्ड' : 'Dashboard',
      moduleNum: '1'
    },
    {
      id: 'crop-selection',
      label: currentLang === 'ta' ? 'பயிர் தேர்வு' : currentLang === 'hi' ? 'फसल चयन' : 'Crop Selection',
      moduleNum: '2'
    },
    {
      id: 'crop-doctor',
      label: currentLang === 'ta' ? 'பயிர் மருத்துவர்' : currentLang === 'hi' ? 'फसल डॉक्टर' : 'Crop Doctor',
      moduleNum: '3'
    },
    {
      id: 'agro-ai',
      label: currentLang === 'ta' ? 'AGRI AI' : currentLang === 'hi' ? 'एग्री AI' : 'AGRI AI',
      moduleNum: '4'
    },
    {
      id: 'schemes',
      label: currentLang === 'ta' ? 'அரசு திட்டங்கள்' : currentLang === 'hi' ? 'योजनाएं' : 'Schemes',
      moduleNum: '5'
    },
    {
      id: 'profit-calc',
      label: currentLang === 'ta' ? 'லாபக் கணக்கு' : currentLang === 'hi' ? 'लाभ-हानि' : 'Profit & Loss',
      moduleNum: '6'
    },
    {
      id: 'spray-advisor',
      label: currentLang === 'ta' ? 'தெளிப்பு AI' : currentLang === 'hi' ? 'स्प्रे AI' : 'Spray AI',
      moduleNum: '7'
    },
    {
      id: 'intercrop-sim',
      label: currentLang === 'ta' ? 'ஊடுபயிர் AI' : currentLang === 'hi' ? 'अंतरफसल' : 'Intercrop AI',
      moduleNum: '8'
    }
  ];

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { code: 'te', label: 'Telugu', native: 'తెలుగు' },
    { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' }
  ];

  const activeLangObj = languages.find((l) => l.code === currentLang) || languages[0];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D4DFCD] shadow-sm">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-[70px] gap-2">
          {/* 1. Official AGRONEX Brand Identity */}
          <div
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-2xl overflow-hidden border border-[#C6D6BE] bg-[#F3F1E7] flex items-center justify-center p-0.5 shadow-xs group-hover:scale-105 transition">
              <img
                src="/agronex-logo.jpg"
                alt="AGRONEX Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-black text-[#244C38] tracking-tight">
                  AGRONEX
                </span>
                <span className="text-[9px] font-black px-1.5 py-0.5 rounded-md bg-[#E5EDE0] text-[#244C38] border border-[#C6D6BE] uppercase tracking-wider">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-[#68766C] font-semibold tracking-wide hidden sm:block">
                Smart Farming. Smarter Future.
              </p>
            </div>
          </div>

          {/* 2. Unified Desktop Module Navigation */}
          <div className="hidden xl:flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#244C38] text-white shadow-sm'
                      : 'text-[#344A3D] hover:text-[#244C38] hover:bg-[#E5EDE0]/70'
                  }`}
                >
                  {item.moduleNum && (
                    <span
                      className={`w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-mono ${
                        isActive
                          ? 'bg-[#D5A64A] text-[#1A3325] font-black'
                          : 'bg-[#E5EDE0] text-[#244C38]'
                      }`}
                    >
                      {item.moduleNum}
                    </span>
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* 3. Right Toolbar: Tracker, Language, Notifications, Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href="/Rohith_AGRONEX_1M1B_Tracker.xlsx"
              download="Rohith_AGRONEX_1M1B_Tracker.xlsx"
              className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#E5EDE0] hover:bg-[#d7e5cf] border border-[#C6D6BE] text-[11px] font-bold text-[#244C38] transition"
              title="Download 1M1B Weekly Tracker (.xlsx)"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#397B50]" />
              <span>Tracker</span>
              <Download className="w-3 h-3" />
            </a>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#D4DFCD] text-xs font-bold text-[#244C38] transition cursor-pointer"
                title="Change Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#397B50]" />
                <span className="hidden sm:inline">{activeLangObj.native}</span>
                <ChevronDown className="w-3 h-3 text-[#68766C]" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-[#D4DFCD] rounded-2xl shadow-lg p-1.5 z-50 space-y-1">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onSelectLang(lang.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition cursor-pointer ${
                        currentLang === lang.code
                          ? 'bg-[#244C38] text-white'
                          : 'text-[#1A3325] hover:bg-[#E5EDE0]/70'
                      }`}
                    >
                      <span>{lang.native}</span>
                      <span className="text-[10px] opacity-70">{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Smart Notification Center Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#D4DFCD] text-[#244C38] transition cursor-pointer"
                title="Smart Farm Notifications & Reminders"
              >
                <Bell className="w-4 h-4 text-[#397B50]" />
                {activeNotifs.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D5A64A] text-[#1A3325] text-[9px] font-black flex items-center justify-center shadow-xs">
                    {activeNotifs.length}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-[#D4DFCD] rounded-3xl shadow-xl p-4 z-50 space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E5EDE0] pb-2.5">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#397B50]" />
                      <h4 className="text-xs font-black text-[#244C38] uppercase tracking-wider">
                        Farm Reminders ({activeNotifs.length})
                      </h4>
                    </div>
                    <button
                      onClick={() => setNotificationsOpen(false)}
                      className="text-[#68766C] hover:text-[#244C38] text-xs font-bold cursor-pointer"
                    >
                      Close
                    </button>
                  </div>

                  <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
                    {activeNotifs.length === 0 ? (
                      <div className="text-center py-6 text-xs text-[#68766C] space-y-1">
                        <CheckCircle2 className="w-8 h-8 text-[#8EAD83] mx-auto" />
                        <p>All field reminders completed!</p>
                      </div>
                    ) : (
                      activeNotifs.map((notif) => (
                        <div
                          key={notif.id}
                          className="p-3 rounded-2xl bg-[#F3F1E7]/70 border border-[#D4DFCD] space-y-2 text-xs"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-[#244C38] line-clamp-1">{notif.title}</span>
                            <span className="text-[10px] text-[#68766C] whitespace-nowrap">{notif.date}</span>
                          </div>
                          <p className="text-[#344A3D] text-[11px] leading-relaxed">{notif.message}</p>

                          <div className="flex items-center justify-between pt-1.5 border-t border-[#D4DFCD] text-[10px]">
                            <button
                              onClick={() => {
                                onSelectTab(notif.targetTab);
                                setNotificationsOpen(false);
                              }}
                              className="text-[#397B50] font-bold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <span>Open Module</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>

                            <div className="flex items-center gap-2.5">
                              <button
                                onClick={() => snoozeNotification(notif.id)}
                                className="text-[#68766C] hover:text-[#244C38] font-semibold cursor-pointer"
                              >
                                Snooze
                              </button>
                              <button
                                onClick={() => completeNotification(notif.id)}
                                className="text-[#244C38] font-bold hover:text-[#397B50] cursor-pointer"
                              >
                                Mark Done
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Farmer Profile / Login Pill */}
            <button
              onClick={isLoggedIn ? () => onSelectTab('dashboard') : onOpenLoginModal}
              className="flex items-center gap-2 p-1 pr-2.5 rounded-xl bg-[#E5EDE0]/80 hover:bg-[#E5EDE0] border border-[#C6D6BE] cursor-pointer transition"
              title="Farmer Profile & Account"
            >
              <div className="w-7 h-7 rounded-lg bg-[#244C38] flex items-center justify-center text-white font-black text-xs">
                {profile.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-[#244C38] line-clamp-1">
                  {currentLang === 'ta' ? profile.tamilName?.split(' ')[0] || profile.name.split(' ')[0] : profile.name.split(' ')[0]}
                </div>
                <div className="text-[9px] text-[#68766C] font-semibold">
                  {profile.totalLandAreaAcres} Ac • {profile.totalFieldsCount} Fields
                </div>
              </div>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-[#F3F1E7] border border-[#D4DFCD] text-[#244C38] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-[#D4DFCD] px-4 pt-3 pb-5 space-y-1.5 shadow-lg">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-[#244C38] text-white'
                    : 'text-[#1A3325] hover:bg-[#E5EDE0]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {item.moduleNum && (
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] ${
                        isActive ? 'bg-[#D5A64A] text-[#1A3325]' : 'bg-[#E5EDE0] text-[#244C38]'
                      }`}
                    >
                      {item.moduleNum}
                    </span>
                  )}
                  <span>{item.label}</span>
                </div>
                <ArrowRight className="w-4 h-4 opacity-60" />
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
