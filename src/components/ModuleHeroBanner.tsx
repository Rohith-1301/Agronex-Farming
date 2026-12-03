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
    <div className="relative rounded-3xl overflow-hidden border border-[#C6D6BE] shadow-card bg-[#FAFBF7] min-h-[245px] sm:min-h-[275px] flex items-center">
      {/* Seamless Full-Bleed HD Agricultural Photograph */}
      <img
        src={imageUrl}
        alt={imageAlt}
        className={`absolute inset-0 w-full h-full object-cover ${imagePositionClass}`}
      />

      {/* Left-Side Readability Scrim Only (keeps right 55%+ 100% clear, vivid HD) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(250,251,247,0.95) 0%, rgba(243,241,231,0.82) 34%, rgba(243,241,231,0.28) 56%, rgba(243,241,231,0) 72%)'
        }}
      />

      {/* Content Overlay */}
      <div className="relative z-10 w-full p-6 sm:p-8 lg:p-9 max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5EDE0]/95 border border-[#C6D6BE] text-[#244C38] text-[11px] font-bold tracking-wide uppercase shadow-xs">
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
    </div>
  );
}
