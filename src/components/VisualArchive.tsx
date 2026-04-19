import { Code } from 'lucide-react';
import { useState, useRef } from 'react';

export default function VisualArchive() {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#050505]">
      <header className="h-20 border-b border-neutral-900 bg-[#0f0f0f] px-10 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-light text-white tracking-wide">Archive / <span className="text-muted">Monstera Deliciosa</span></h1>
        </div>
        <div className="flex items-center gap-4 text-sm font-data">
          <div className="flex items-center gap-2 text-right">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Specimen ID</span>
            <span className="text-white">MNST-042</span>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-10 flex flex-col gap-10 max-w-7xl mx-auto w-full">
        <section className="bg-[#0f0f0f] border border-neutral-900 p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-sm font-medium uppercase tracking-widest text-white">Chronological Sequence</h3>
            <div className="flex gap-2 text-[10px] font-bold uppercase tracking-widest text-muted border border-neutral-800 p-1 rounded-lg glass">
              <button className="px-4 py-2 bg-neutral-800 text-white rounded transition-colors">All</button>
              <button className="px-4 py-2 hover:bg-neutral-800/50 rounded transition-colors">Significant</button>
              <button className="px-4 py-2 hover:bg-neutral-800/50 rounded transition-colors">Diagnostics</button>
            </div>
          </div>
          
          <div className="relative w-full h-16 flex items-center">
            <div className="absolute left-0 right-0 h-px bg-neutral-800 top-1/2 -translate-y-1/2"></div>
            <div className="absolute inset-0 flex justify-between items-center px-4 text-[10px] uppercase font-bold tracking-widest text-muted">
              <div className="relative flex flex-col items-center gap-3 group cursor-pointer z-10 w-24 text-center">
                <div className="w-3 h-3 bg-[#0f0f0f] rounded-full border-2 border-neutral-700 group-hover:border-emerald-500 transition-colors z-10"></div>
                <span>Jan 12</span>
              </div>
              <div className="relative flex flex-col items-center gap-3 group cursor-pointer z-10 w-24 text-center">
                <div className="w-4 h-4 bg-emerald-500 rounded-full border border-emerald-400 z-10 shadow-[0_0_15px_rgba(16,185,129,0.3)]"></div>
                <span className="text-white">Mar 05 (A)</span>
              </div>
              <div className="relative flex flex-col items-center gap-3 group cursor-pointer z-10 w-24 text-center">
                <div className="w-3 h-3 bg-[#0f0f0f] rounded-full border-2 border-neutral-700 group-hover:border-emerald-500 transition-colors z-10"></div>
                <span>Jun 20</span>
              </div>
              <div className="relative flex flex-col items-center gap-3 group cursor-pointer z-10 w-24 text-center">
                <div className="w-4 h-4 bg-amber-500 rounded-full border border-amber-400 z-10 shadow-[0_0_15px_rgba(245,158,11,0.3)]"></div>
                <span className="text-white">Oct 15 (B)</span>
              </div>
              <div className="relative flex flex-col items-center gap-3 group cursor-pointer z-10 w-24 text-center">
                <div className="w-3 h-3 bg-[#0f0f0f] rounded-full border-2 border-neutral-700 group-hover:border-emerald-500 transition-colors z-10"></div>
                <span>Dec 01</span>
              </div>
            </div>
            {/* Active Range Highlight */}
            <div className="absolute h-1 bg-neutral-800 top-1/2 -translate-y-1/2 z-0" style={{ left: '25%', right: '25%' }}></div>
          </div>
        </section>

        <section className="flex-1 min-h-[400px] flex flex-col bg-[#0f0f0f] border border-neutral-900 rounded-2xl p-6 relative gap-4">
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Point A: Mar 05, 2023
            </div>
            <div className="flex items-center gap-2">
              Point B: Oct 15, 2023
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            </div>
          </div>
          
          <div className="relative flex-1 bg-[#1a1a1a] overflow-hidden rounded-xl border border-neutral-800">
            {/* Base Image (After / Right Side) */}
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfXL7q2yllD8aHOF6d6TT4_SXCQcyQM7T7NtEXc9AdvMC4DrDOiaA9VtbrwA8EZaNKBGf-PbiUUTsM0k1JRZ66DGkSuwpi550tO7poEWFnvMKuwptI0c-_L7b0KCGvQVo7-Z8b-Hra7WeDRLvCyzEHi7mhaRw8GQ2ARY1JDrwDQ3wW-tR-Lt86fbah1Y3uyxUtG0XQtPEPu5KF2yLksU5pssVGsESd6TjydgPGwUaGMEXwDBOpgexkh63VOtolCKAAW45O9hkuF9o" 
              alt="After" 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            {/* Overlay Image (Before / Left Side) */}
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ_q46YuqH_zBRxmpNrJQDY_kAT0sIZqufkSMzB_5-qmcnXJMgePMdAiGtB7dAwSXCcqnL1ZJ1K3xVGyVBqh_oHopLXwRMTKAwt_uRwv93rqmyiO0BA6k3RTG7B49tU076KYY-5vUQoCN2EQFLydjVo3huEnxp1egtmBTl2lIb-RAJvC-hWOEqXLQ30_JSMn359FPaptvUs6HwGjM0NIJkl6yBZ_bVQkFcM9xZkCZ-Bzd5GOOTTWcdwVe8XXJDYajAcGdJgqUDPSo" 
              alt="Before" 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              style={{ clipPath: `polygon(0 0, ${sliderValue}% 0, ${sliderValue}% 100%, 0 100%)` }}
            />
            
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md rounded border border-white/10 text-emerald-500 font-bold uppercase tracking-widest text-[10px] px-3 py-1.5 z-10">Mar 05</div>
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md rounded border border-white/10 text-amber-500 font-bold uppercase tracking-widest text-[10px] px-3 py-1.5 z-10">Oct 15</div>
            
            <div className="absolute top-0 bottom-0 w-0.5 bg-neutral-800 z-10 pointer-events-none transform -translate-x-1/2" style={{ left: `${sliderValue}%` }}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-neutral-900 border border-neutral-700 rounded-full flex items-center justify-center shadow-lg">
                <Code className="text-white w-4 h-4 rotate-90" />
              </div>
            </div>
            
            <input 
              type="range" 
              min="0" max="100" 
              value={sliderValue}
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-20"
            />
          </div>
        </section>

        <section className="bg-[#0f0f0f] border border-neutral-900 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-neutral-900 bg-[#0f0f0f] flex justify-between items-center">
            <h3 className="text-sm font-medium uppercase tracking-widest text-white">Intervention Log</h3>
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">Mar 05 - Oct 15</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-neutral-800 text-[10px] font-bold uppercase tracking-widest text-muted bg-[#141414]">
                  <th className="p-4 font-normal">Date</th>
                  <th className="p-4 font-normal">Action Taken</th>
                  <th className="p-4 font-normal">Metrics Post-Action</th>
                  <th className="p-4 font-normal">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900">
                <tr className="hover:bg-neutral-900/50 transition-colors group">
                  <td className="p-4 font-mono text-xs w-32 text-muted group-hover:text-white transition-colors">Apr 12, 2023</td>
                  <td className="p-4 w-48 text-white"><span className="inline-flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-neutral-600 inline-block"></span> Repotting</span></td>
                  <td className="p-4 font-mono text-xs w-56 text-muted">Vol: +2L | Soil: Aroid Mix</td>
                  <td className="p-4 text-xs text-muted/70">Transferred to larger terracotta container to accommodate root growth.</td>
                </tr>
                <tr className="hover:bg-neutral-900/50 transition-colors group bg-emerald-900/5">
                  <td className="p-4 font-mono text-xs w-32 text-emerald-500">Jun 20, 2023</td>
                  <td className="p-4 w-48 text-white"><span className="inline-flex items-center gap-2"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-pulse"></span> Fertilization Protocol</span></td>
                  <td className="p-4 font-mono text-xs w-56 text-emerald-500/80">N: 10 | P: 10 | K: 10</td>
                  <td className="p-4 text-xs text-muted">Initiated aggressive liquid fertilizer routine for growing season.</td>
                </tr>
                <tr className="hover:bg-neutral-900/50 transition-colors group">
                  <td className="p-4 font-mono text-xs w-32 text-muted group-hover:text-white transition-colors">Aug 05, 2023</td>
                  <td className="p-4 w-48 text-white"><span className="inline-flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full inline-block"></span> Pest Intervention</span></td>
                  <td className="p-4 font-mono text-xs w-56 text-muted">Agent: Neem Oil 2%</td>
                  <td className="p-4 text-xs text-muted/70">Minor thrips infestation detected on lower leaves. Treated and isolated.</td>
                </tr>
                <tr className="hover:bg-neutral-900/50 transition-colors group">
                  <td className="p-4 font-mono text-xs w-32 text-muted group-hover:text-white transition-colors">Sep 10, 2023</td>
                  <td className="p-4 w-48 text-white"><span className="inline-flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-neutral-600 inline-block"></span> Pruning</span></td>
                  <td className="p-4 font-mono text-xs w-56 text-muted">Nodes Removed: 2</td>
                  <td className="p-4 text-xs text-muted/70">Removed older, non-fenestrated basal leaves to direct energy to new growth.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
