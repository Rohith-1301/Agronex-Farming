import React from 'react';
import { Phone, ExternalLink, ShieldCheck, Download, FileSpreadsheet, Github } from 'lucide-react';

export default function Footer({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <footer className="bg-[#244C38] text-[#E5EDE0] text-xs py-10 border-t border-[#397B50]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* 1M1B Green Internship & GitHub Bar */}
        <div className="p-4 sm:p-5 rounded-3xl bg-[#1C3D2D] border border-[#397B50]/70 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#397B50]/40 border border-[#8EAD83]/40 flex items-center justify-center text-[#D5A64A] shrink-0">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-white font-black text-sm">
                  1M1B Green Internship (YIRP) Weekly Tracker
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#397B50]/60 text-[#E5EDE0] text-[10px] font-bold">
                  Mentor: Paramjeet
                </span>
              </div>
              <p className="text-[#E5EDE0]/80 text-[11px] mt-0.5">
                Official internship progress workbook with weekly milestones and repository synchronization.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://github.com/Rohith-1301/Agronex-Farming"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition border border-white/15"
            >
              <Github className="w-4 h-4 text-[#D5A64A]" />
              <span>GitHub Repo</span>
              <ExternalLink className="w-3 h-3 opacity-75" />
            </a>

            <a
              href="/Rohith_AGRONEX_1M1B_Tracker.xlsx"
              download="Rohith_AGRONEX_1M1B_Tracker.xlsx"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D5A64A] hover:bg-[#c5963c] text-[#1A3325] font-black text-xs transition shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Tracker (.XLSX)</span>
            </a>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/15">
          <div className="space-y-2 max-w-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl overflow-hidden bg-white p-0.5">
                <img src="/agronex-logo.jpg" alt="AGRONEX Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-lg font-black text-white tracking-wide">AGRONEX</span>
            </div>
            <p className="text-[#E5EDE0]/80 text-xs leading-relaxed">
              Smart Farming • Smarter Future. Built for Indian farmers with ICAR & TNAU datasets, multi-field telemetry, and verified welfare schemes.
            </p>
          </div>

          <div className="flex items-center gap-3.5 bg-[#1C3D2D] px-4 py-3 rounded-2xl border border-[#397B50]/70">
            <div className="w-9 h-9 rounded-xl bg-[#397B50]/50 text-[#D5A64A] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-[#E5EDE0]/75 uppercase font-bold block">
                Kisan Call Centre (Toll-Free 24x7)
              </span>
              <a href="tel:18001801551" className="text-white font-black text-sm hover:underline">
                1800-180-1551
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'dashboard', label: '1. Dashboard' },
              { id: 'crop-selection', label: '2. Crops' },
              { id: 'crop-doctor', label: '3. Crop Doctor' },
              { id: 'agro-ai', label: '4. AGRI AI' },
              { id: 'schemes', label: '5. Schemes' },
              { id: 'profit-calc', label: '6. Profit' },
              { id: 'spray-advisor', label: '7. Spray AI' },
              { id: 'intercrop-sim', label: '8. Intercrop AI' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition text-[11px] font-semibold cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[#E5EDE0]/80 text-[11px]">
          <div>© {new Date().getFullYear()} <strong>AGRONEX</strong>. Empowering Indian Agriculture.</div>
          <div className="flex items-center gap-2 text-[#D5A64A] font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>ICAR & TNAU Calibrated • Data Protected</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
