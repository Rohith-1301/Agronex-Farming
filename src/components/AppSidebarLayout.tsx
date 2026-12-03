import React, { useState } from 'react';
import { Language } from '../types';
import { useFarmer } from '../context/FarmerContext';
import {
  LayoutDashboard,
  Sprout,
  Stethoscope,
  Bot,
  Landmark,
  TrendingUp,
  CloudRain,
  Layers,
  Home,
  Bell,
  Globe,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  User
} from 'lucide-react';

interface AppSidebarLayoutProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  currentLang: Language;
  onSelectLang: (lang: Language) => void;
  onOpenLoginModal: () => void;
  isLoggedIn: boolean;
  children: React.ReactNode;
}

export default function AppSidebarLayout({
  currentTab,
  onSelectTab,
  currentLang,
  onSelectLang,
  onOpenLoginModal,
  isLoggedIn,
  children
}: AppSidebarLayoutProps) {
  const { profile, notifications, completeNotification, snoozeNotification } = useFarmer();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const activeNotifs = notifications.filter((n) => n.status === 'active');

  const modules = [
    {
      id: 'dashboard',
      label: currentLang === 'ta' ? 'பண்ணை டாஷ்போர்டு' : currentLang === 'hi' ? 'फार्म डैशबोर्ड' : 'Farm Dashboard',
      icon: LayoutDashboard
    },
    {
      id: 'crop-selection',
      label: currentLang === 'ta' ? 'பயிர் தேர்வு & வளர்ச்சி' : currentLang === 'hi' ? 'फसल चयन व विकास' : 'Crop Selection & Growth',
      icon: Sprout
    },
    {
      id: 'crop-doctor',
      label: currentLang === 'ta' ? 'AI பயிர் மருத்துவர்' : currentLang === 'hi' ? 'AI फसल डॉक्टर' : 'AI Crop Doctor',
      icon: Stethoscope
    },
    {
      id: 'agro-ai',
      label: currentLang === 'ta' ? 'AGRI AI உதவியாளர்' : currentLang === 'hi' ? 'AGRI AI सहायक' : 'AGRI AI Assistant',
      icon: Bot
    },
    {
      id: 'schemes',
      label: currentLang === 'ta' ? 'அரசு திட்டங்கள்' : currentLang === 'hi' ? 'सरकारी योजनाएं' : 'Government Schemes',
      icon: Landmark
    },
    {
      id: 'profit-calc',
      label: currentLang === 'ta' ? 'லாபம் & நஷ்டம்' : currentLang === 'hi' ? 'लाभ और हानि' : 'Profit & Loss',
      icon: TrendingUp
    },
    {
      id: 'spray-advisor',
      label: currentLang === 'ta' ? 'தெளிப்பு & நீர்ப்பாசனம்' : currentLang === 'hi' ? 'स्प्रे और सिंचाई' : 'Spray & Irrigation',
      icon: CloudRain
    },
    {
      id: 'intercrop-sim',
      label: currentLang === 'ta' ? 'ஊடுபயிர் & ஆபத்து' : currentLang === 'hi' ? 'अंतरफसल व जोखिम' : 'Intercrop & Risk Management',
      icon: Layers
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
  const activeModuleObj = modules.find((m) => m.id === currentTab);

  return (
    <div className="min-h-screen flex bg-[#F3F1E7] text-[#1A3325]">
      {/* =========================================================================
          1. DESKTOP FIXED / STICKY LEFT SIDEBAR
         ========================================================================= */}
      <aside
        className={`hidden lg:flex flex-col justify-between sticky top-0 h-screen bg-[#FFFFFF] border-r border-[#D4DFCD] shadow-sm transition-all duration-300 shrink-0 z-40 ${
          collapsed ? 'w-20' : 'w-[272px]'
        }`}
      >
        {/* Top Brand + Collapse Toggle */}
        <div className="p-4 border-b border-[#E5EDE0] flex items-center justify-between gap-2">
          <div
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-2.5 cursor-pointer group min-w-0"
          >
            <div className="w-10 h-10 rounded-2xl overflow-hidden border border-[#C6D6BE] bg-[#F3F1E7] p-0.5 shrink-0">
              <img
                src="/agronex-logo.jpg"
                alt="AGRONEX Logo"
                className="w-full h-full object-contain"
              />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="text-lg font-black text-[#244C38] tracking-tight leading-none">
                  AGRONEX
                </div>
                <div className="text-[10px] text-[#59665D] font-semibold mt-1 truncate">
                  Smart Farming
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg bg-[#F3F1E7] hover:bg-[#E5EDE0] text-[#244C38] transition cursor-pointer shrink-0"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Vertical Module Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5">
          {!collapsed && (
            <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#68766C] flex items-center justify-between">
              <span>Farm Modules</span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#E5EDE0] text-[#244C38] text-[9px] font-black">8</span>
            </div>
          )}

          {modules.map((mod) => {
            const Icon = mod.icon;
            const isActive = currentTab === mod.id;
            const isAI = ['crop-doctor', 'agro-ai', 'spray-advisor', 'intercrop-sim'].includes(mod.id);
            return (
              <button
                key={mod.id}
                onClick={() => onSelectTab(mod.id)}
                title={mod.label}
                className={`group relative w-full flex items-center gap-3 px-2.5 py-2 rounded-2xl text-xs font-bold transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#244C38] to-[#2F6348] text-white border-[#244C38] shadow-md shadow-[#244C38]/15'
                    : 'bg-transparent text-[#344A3D] border-transparent hover:bg-[#F3F1E7] hover:border-[#D4DFCD] hover:text-[#1A3325] hover:translate-x-0.5'
                } ${collapsed ? 'justify-center px-2' : ''}`}
              >
                {isActive && !collapsed && (
                  <span className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-[#D5A64A]" />
                )}

                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                    isActive
                      ? 'bg-white/15 text-[#D5A64A] ring-1 ring-white/25'
                      : 'bg-[#F3F1E7] text-[#397B50] group-hover:bg-[#E5EDE0] group-hover:text-[#244C38]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>

                {!collapsed && (
                  <div className="flex-1 min-w-0 flex items-center justify-between gap-1.5">
                    <span className="truncate text-left">{mod.label}</span>
                    {isAI && (
                      <span
                        className={`text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider shrink-0 ${
                          isActive
                            ? 'bg-[#D5A64A] text-[#1A3325]'
                            : 'bg-[#E5EDE0] text-[#244C38] group-hover:bg-[#d7e5cf]'
                        }`}
                      >
                        AI
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom: Sunlit Tractor Scenery + Home Link + Farmer Profile */}
        <div className={`relative border-t border-[#E5EDE0] space-y-2 overflow-hidden ${collapsed ? 'p-3' : 'pt-14 pb-3 px-3'}`}>
          {!collapsed && (
            <>
              <img
                src="/tractor-field-real.jpg"
                alt="Sunlit farm tractor"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-95 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white via-white/35 to-transparent pointer-events-none" />
            </>
          )}
          <button
            onClick={() => onSelectTab('home')}
            title="Back to Homepage"
            className={`relative z-10 w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#244C38] bg-white/90 hover:bg-white border border-[#D4DFCD] shadow-xs transition cursor-pointer ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <Home className="w-4 h-4 text-[#397B50] shrink-0" />
            {!collapsed && <span>Homepage</span>}
          </button>

          <button
            onClick={isLoggedIn ? () => onSelectTab('dashboard') : onOpenLoginModal}
            className={`relative z-10 w-full flex items-center gap-2.5 p-2 rounded-2xl bg-white/95 border border-[#D4DFCD] hover:border-[#8EAD83] shadow-xs transition cursor-pointer ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <div className="w-8 h-8 rounded-xl bg-[#244C38] text-white font-black text-xs flex items-center justify-center shrink-0">
              {profile.name.charAt(0)}
            </div>
            {!collapsed && (
              <div className="text-left min-w-0 flex-1">
                <div className="text-xs font-bold text-[#244C38] truncate">
                  {profile.name}
                </div>
                <div className="text-[10px] text-[#59665D] truncate">
                  {profile.totalLandAreaAcres} Ac • {profile.district}
                </div>
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* =========================================================================
          2. MOBILE SLIDE-OUT DRAWER
         ========================================================================= */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between z-10">
            <div className="p-4 border-b border-[#E5EDE0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#C6D6BE] bg-[#F3F1E7] p-0.5">
                  <img src="/agronex-logo.jpg" alt="AGRONEX" className="w-full h-full object-contain" />
                </div>
                <span className="text-lg font-black text-[#244C38]">AGRONEX</span>
              </div>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="p-1.5 rounded-lg bg-[#F3F1E7] text-[#244C38]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-1.5">
              {modules.map((mod) => {
                const Icon = mod.icon;
                const isActive = currentTab === mod.id;
                const isAI = ['crop-doctor', 'agro-ai', 'spray-advisor', 'intercrop-sim'].includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    onClick={() => {
                      onSelectTab(mod.id);
                      setMobileDrawerOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-bold transition border ${
                      isActive
                        ? 'bg-gradient-to-r from-[#244C38] to-[#2F6348] text-white border-[#244C38] shadow-sm'
                        : 'bg-transparent text-[#344A3D] border-transparent hover:bg-[#F3F1E7] hover:border-[#D4DFCD]'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-white/15 text-[#D5A64A]' : 'bg-[#F3F1E7] text-[#397B50]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="flex-1 text-left truncate">{mod.label}</span>
                    {isAI && (
                      <span
                        className={`text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase ${
                          isActive ? 'bg-[#D5A64A] text-[#1A3325]' : 'bg-[#E5EDE0] text-[#244C38]'
                        }`}
                      >
                        AI
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="p-3 border-t border-[#E5EDE0] space-y-2 bg-[#F3F1E7]">
              <button
                onClick={() => {
                  onSelectTab('home');
                  setMobileDrawerOpen(false);
                }}
                className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#D4DFCD] text-xs font-bold text-[#244C38]"
              >
                <Home className="w-4 h-4 text-[#397B50]" />
                <span>Back to Homepage</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          3. MAIN WORKSPACE COLUMN (Top Utility Bar + Module Content)
         ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sleek Top Utility Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#D4DFCD] px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-[#F3F1E7] border border-[#D4DFCD] text-[#244C38]"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#59665D]">
                AGRONEX Workspace
              </div>
              <div className="text-sm sm:text-base font-black text-[#244C38] truncate">
                {activeModuleObj?.label || 'Farm Dashboard'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#D4DFCD] text-xs font-bold text-[#244C38] transition cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#397B50]" />
                <span>{activeLangObj.native}</span>
                <ChevronDown className="w-3 h-3 text-[#59665D]" />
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
                          : 'text-[#1A3325] hover:bg-[#E5EDE0]'
                      }`}
                    >
                      <span>{lang.native}</span>
                      <span className="text-[10px] opacity-70">{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-xl bg-[#F3F1E7] hover:bg-[#E5EDE0] border border-[#D4DFCD] text-[#244C38] transition cursor-pointer"
                title="Farm Reminders"
              >
                <Bell className="w-4 h-4 text-[#397B50]" />
                {activeNotifs.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D5A64A] text-[#1A3325] text-[9px] font-black flex items-center justify-center">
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
                      className="text-[#59665D] hover:text-[#244C38] text-xs font-bold cursor-pointer"
                    >
                      Close
                    </button>
                  </div>

                  <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
                    {activeNotifs.length === 0 ? (
                      <div className="text-center py-6 text-xs text-[#59665D] space-y-1">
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
                            <span className="text-[10px] text-[#59665D] whitespace-nowrap">{notif.date}</span>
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
                                className="text-[#59665D] hover:text-[#244C38] font-semibold cursor-pointer"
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

            {/* Farmer Profile Action */}
            <button
              onClick={onOpenLoginModal}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E5EDE0] hover:bg-[#d7e5cf] border border-[#C6D6BE] text-xs font-bold text-[#244C38] transition cursor-pointer"
            >
              <User className="w-3.5 h-3.5 text-[#397B50]" />
              <span>{isLoggedIn ? profile.name.split(' ')[0] : 'Login'}</span>
            </button>
          </div>
        </header>

        {/* Main Page Content */}
        <div className="flex-1 flex flex-col justify-between">
          {children}
        </div>
      </div>
    </div>
  );
}
