import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="relative min-h-[calc(100vh-70px)] flex flex-col justify-between overflow-hidden font-sans bg-[#F3F1E7]">
      {/* =========================================================================
          CLEAN, SPACIOUS AGRICULTURAL HERO SECTION (No Horizontal Feature Bar)
         ========================================================================= */}
      <section className="relative flex-1 flex flex-col justify-between">
        {/* Realistic Indian Farmer, Drone & Green Field Backdrop */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-no-repeat bg-top"
          style={{
            backgroundImage: "url('/agronex-hero-backdrop-2k.jpg')"
          }}
        >
          {/* Warm ivory-tinted left readability overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F3F1E7]/92 via-[#F3F1E7]/50 to-transparent w-full md:w-[60%]" />
        </div>

        {/* Hero Content Centered Vertically for Balanced Layout */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex items-center py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
            <div className="lg:col-span-7 xl:col-span-6 space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-bold text-[#244C38] tracking-wide uppercase">
                  Empowering Indian Farmers with AI
                </span>
                <span className="h-[2px] w-14 sm:w-20 bg-[#397B50] rounded-full" />
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-[0.95] text-[#244C38]">
                AGRONEX
              </h1>

              <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#1A3325] tracking-tight leading-tight">
                Smart Farming. Smarter Future.
              </h2>

              <p className="text-sm sm:text-lg text-[#344A3D] font-medium leading-relaxed max-w-xl pt-1">
                Get AI-powered crop recommendations, disease detection, spray timing, intercropping simulation, and government schemes — all in one place.
              </p>

              <div className="pt-4">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-3.5 px-8 py-4 rounded-full bg-[#244C38] hover:bg-[#397B50] text-white font-bold text-base shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer group"
                >
                  <span className="w-7 h-7 rounded-full bg-[#D5A64A] flex items-center justify-center text-[#1A3325] group-hover:translate-x-0.5 transition">
                    <ArrowRight className="w-4 h-4 stroke-[2.75]" />
                  </span>
                  <span>Get Started</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 xl:col-span-6 min-h-[200px] sm:min-h-[260px] lg:min-h-[340px]" />
          </div>
        </div>

        {/* Smooth Curved Transition Wave */}
        <div className="relative z-10 w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-14 lg:h-16 block"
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
