import React from 'react';
import { Phone, ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#D4DFCD] text-[#59665D] text-xs py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl overflow-hidden bg-[#F3F1E7] border border-[#D4DFCD] p-0.5 shrink-0">
            <img src="/agronex-logo.jpg" alt="AGRONEX Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="font-black text-[#244C38] tracking-wide">AGRONEX</span>
            <span className="mx-2 text-[#C6D6BE]">•</span>
            <span>Smart Farming. Smarter Future.</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="tel:18001801551"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E5EDE0] text-[#244C38] font-bold hover:bg-[#d7e5cf] transition"
          >
            <Phone className="w-3.5 h-3.5 text-[#397B50]" />
            <span>Kisan Helpline: 1800-180-1551</span>
          </a>

          <button
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-1.5 text-[#397B50] font-bold hover:underline cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>ICAR & TNAU Calibrated</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
