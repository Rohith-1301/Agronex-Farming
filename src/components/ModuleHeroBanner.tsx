import React from 'react';

interface ModuleHeroBannerProps {
  moduleNumber: string | number;
  moduleLabel: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  imagePositionClass?: string;
  children?: React.ReactNode;
}

export default function ModuleHeroBanner({
  moduleNumber,
  moduleLabel,
  title,
  description,
  imageUrl,
  imageAlt,
  imagePositionClass = 'object-center',
  children
}: ModuleHeroBannerProps) {
  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#C6D6BE] shadow-card bg-[#FAFBF7] min-h-[245px] sm:min-h-[270px] flex flex-col md:flex-row items-stretch">
      {/* Left: Crisp Content Panel */}
      <div className="relative z-20 w-full md:w-[56%] p-6 sm:p-8 lg:p-9 flex flex-col justify-center space-y-3 bg-[#FAFBF7]">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5EDE0] border border-[#C6D6BE] text-[#244C38] text-[11px] font-bold tracking-wide uppercase shadow-xs self-start">
          <span className="w-4 h-4 rounded-full bg-[#244C38] text-white flex items-center justify-center font-mono text-[10px]">
            {moduleNumber}
          </span>
          <span>{moduleLabel}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A3325] tracking-tight leading-tight">
          {title}
        </h1>

        <p className="text-xs sm:text-sm text-[#344A3D] font-medium leading-relaxed max-w-xl">
          {description}
        </p>

        {children && <div className="pt-1.5 flex flex-wrap items-center gap-2.5">{children}</div>}
      </div>

      {/* Right: 100% Un-fogged Crisp HD Photograph */}
      <div className="relative w-full md:w-[44%] min-h-[190px] md:min-h-full overflow-hidden shrink-0">
        <img
          src={imageUrl}
          alt={imageAlt}
          className={`w-full h-full object-cover ${imagePositionClass}`}
        />
        {/* Narrow left-edge blend only so the photo itself stays 100% vivid HD */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#FAFBF7] to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
