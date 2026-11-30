import React from 'react';
import {
  LayoutDashboard,
  Sprout,
  PlusCircle,
  Bot,
  Landmark,
  TrendingUp,
  CloudRain,
  Layers,
  ArrowRight
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const platformModules = [
    {
      id: 'dashboard',
      name: 'Farm Dashboard',
      icon: LayoutDashboard,
      iconBg: 'bg-[#E5EDE0] text-[#244C38]'
    },
    {
      id: 'crop-selection',
      name: 'Crop Selection',
      icon: Sprout,
      iconBg: 'bg-[#E5EDE0] text-[#397B50]'
    },
    {
      id: 'crop-doctor',
      name: 'AI Crop Doctor',
      icon: PlusCircle,
      iconBg: 'bg-[#E5EDE0] text-[#244C38]'
    },
    {
      id: 'agro-ai',
      name: 'AGRI AI Chat',
      icon: Bot,
      iconBg: 'bg-[#E5EDE0] text-[#397B50]'
    },
    {
      id: 'schemes',
      name: 'Govt Schemes',
      icon: Landmark,
      iconBg: 'bg-[#F3F1E7] text-[#8A6748]'
    },
    {
      id: 'profit-calc',
      name: 'Profit & Loss',
      icon: TrendingUp,
      iconBg: 'bg-[#F3F1E7] text-[#D5A64A]'
    },
    {
      id: 'spray-advisor',
      name: 'Spray & Irrigate',
      icon: CloudRain,
      iconBg: 'bg-[#E5EDE0] text-[#397B50]'
    },
    {
      id: 'intercrop-sim',
      name: 'Intercrop & Risk',
      icon: Layers,
      iconBg: 'bg-[#E5EDE0] text-[#244C38]'
    }
  ];

  return (
    <div className="relative min-h-[calc(100vh-70px)] flex flex-col justify-between overflow-x-hidden font-sans bg-[#F3F1E7]">
      {/* =========================================================================
          MAIN HERO SECTION (Natural Indian Agricultural Landscape)
         ========================================================================= */}
      <section className="relative flex-1 flex flex-col justify-between pt-8 sm:pt-12">
        {/* Clean 2K Photorealistic Backdrop (aligned top so drone & turban are 100% visible) */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-no-repeat bg-top"
          style={{
            backgroundImage: "url('/agronex-hero-backdrop-2k.jpg')"
          }}
        >
          {/* Warm ivory-tinted left readability overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F3F1E7]/90 via-[#F3F1E7]/45 to-transparent w-full md:w-[58%]" />
        </div>

        {/* Hero Foreground Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-between">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-4 sm:py-8">
            <div className="lg:col-span-7 xl:col-span-6 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-bold text-[#244C38] tracking-wide">
                  Empowering Indian Farmers with AI
                </span>
                <span className="h-[2px] w-12 sm:w-16 bg-[#397B50] rounded-full" />
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-[5.25rem] font-black tracking-tight leading-[0.95] text-[#244C38]">
                AGRONEX
              </h1>

              <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold text-[#1A3325] tracking-tight leading-tight">
                Smart Farming. Smarter Future.
              </h2>

              <p className="text-sm sm:text-base text-[#344A3D] font-medium leading-relaxed max-w-lg pt-1">
                Get AI-powered crop recommendations, disease detection, spray timing, intercropping simulation, and government schemes — all in one place.
              </p>

              <div className="pt-3">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-sm sm:text-base shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer group"
                >
                  <span className="w-7 h-7 rounded-full bg-[#D5A64A] flex items-center justify-center text-[#1A3325] group-hover:translate-x-0.5 transition">
                    <ArrowRight className="w-4 h-4 stroke-[2.75]" />
                  </span>
                  <span>Get Started</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 xl:col-span-6 min-h-[180px] sm:min-h-[240px] lg:min-h-[300px]" />
          </div>

          {/* =========================================================================
              FEATURE HIGHLIGHT BAR (Clean White & Sage Glass Dock)
             ========================================================================= */}
          <div className="w-full mt-6 sm:mt-8 mb-5">
            <div className="rounded-2xl xl:rounded-full bg-white/95 backdrop-blur-xl border border-[#D4DFCD] shadow-card p-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 divide-y sm:divide-y-0 xl:divide-x divide-[#E5EDE0]">
                {platformModules.map((mod) => {
                  const Icon = mod.icon;
                  return (
                    <button
                      key={mod.id}
                      onClick={() => onNavigate(mod.id)}
                      className="px-2.5 py-2 hover:bg-[#E5EDE0]/70 rounded-xl xl:rounded-full transition flex items-center gap-2 text-left group cursor-pointer"
                      title={`Open ${mod.name}`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition ${mod.iconBg}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold text-[#1A3325] group-hover:text-[#244C38] transition leading-tight">
                        {mod.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Smooth Curved Warm Ivory Wave Transition */}
        <div className="relative z-10 w-full overflow-hidden leading-none mt-1">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-8 sm:h-12 lg:h-14 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0,28 C320,66 580,6 920,38 C1190,62 1330,18 1440,26 L1440,70 L0,70 Z"
              fill="#E5EDE0"
              opacity="0.9"
            />
            <path
              d="M0,42 C380,74 720,20 1080,48 C1290,64 1390,36 1440,42 L1440,70 L0,70 Z"
              fill="#F3F1E7"
            />
          </svg>
        </div>
      </section>
    </div>
  );
}
