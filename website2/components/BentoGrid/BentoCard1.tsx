"use client"

import React, { useEffect, useState } from 'react';

const BentoCard1 = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="w-full h-[540px] bg-white rounded-3xl overflow-hidden flex flex-col border border-slate-200 shadow-bento relative font-sans group cursor-default">
      {/* CSS Animations */}
      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 0; }
          50% { opacity: 0.3; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes radar-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-radar { animation: radar-spin 12s linear infinite; }
        .ticker-track { display: flex; width: max-content; animation: ticker-scroll 20s linear infinite; }
        .delay-100 { animation-delay: 100ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-500 { animation-delay: 500ms; }
      `}</style>

      {/* Header */}
      <div className="px-10 pt-10 pb-6 z-10">
        <h2 className="text-[28px] leading-[1.2] font-bold text-slate-900 mb-4 tracking-tight max-w-[380px]">
          High-Conviction Capital for the 1%
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-600 max-w-[420px]">
          Experience the power of high-conviction investing where we don't just follow trends—we set them by being the first believers.
        </p>
      </div>

      {/* Visual Canvas Area */}
      <div className="relative flex-1 w-full flex items-center justify-center pt-8 pb-16 overflow-hidden">
        
        {/* Radar Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] flex items-center justify-center opacity-80 mt-4">
          {/* Concentric Circles */}
          <div className="absolute w-full h-full border border-dashed border-[#483D8B]/30 rounded-full animate-radar" />
          <div className="absolute w-[240px] h-[240px] border border-dashed border-[#1A237E]/40 rounded-full animate-radar" style={{ animationDirection: 'reverse', animationDuration: '18s' }} />
          <div className="absolute w-[140px] h-[140px] border border-dashed border-[#483D8B]/50 rounded-full animate-radar" style={{ animationDuration: '8s' }} />
          
          {/* Radar Sweep */}
          <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#483D8B]/40 to-transparent animate-radar" />
          <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-[#1A237E]/40 to-transparent animate-radar" />
        </div>

        {/* Floating Deals (Glowing Dots) */}
        <div className="absolute top-[45%] left-[25%] group-hover:-translate-y-1 transition-transform duration-500 delay-100">
          <div className="w-2.5 h-2.5 bg-slate-300 rounded-full shadow-[0_0_10px_rgba(203,213,225,0.8)]" />
        </div>
        <div className="absolute top-[30%] right-[30%] group-hover:-translate-y-1.5 transition-transform duration-500 delay-300">
          <div className="w-2 h-2 bg-slate-300 rounded-full shadow-[0_0_8px_rgba(203,213,225,0.8)]" />
        </div>
        <div className="absolute bottom-[40%] right-[20%] group-hover:-translate-y-1 transition-transform duration-500 delay-500">
          <div className="w-3 h-3 bg-slate-400 rounded-full shadow-[0_0_12px_rgba(148,163,184,0.8)]" />
        </div>

        {/* Highlighted Conviction Deal */}
        <div className="absolute top-[35%] left-[65%] z-20">
          <div className="relative flex items-center justify-center">
            {/* Pulsing ring */}
            <div className="absolute w-12 h-12 bg-[#483D8B] rounded-full animate-[pulse-ring_2s_cubic-bezier(0.215,0.61,0.355,1)_infinite]" />
            <div className="w-3 h-3 bg-white rounded-full relative z-10 shadow-[0_0_15px_rgba(255,255,255,1),_0_0_30px_rgba(72,61,139,0.8)] border-2 border-[#1A237E]" />
            
            {/* Connector Line & Tag */}
            <svg className="absolute top-1 right-2 w-[100px] h-[40px] overflow-visible pointer-events-none">
              <path d="M 0 0 L 30 -20 L 80 -20" fill="none" stroke="#483D8B" strokeWidth="1.5" strokeDasharray="4 2" className="opacity-60" />
            </svg>
            <div className="absolute -top-[34px] left-[32px] bg-[#1A237E] text-white font-mono text-[9px] px-2 py-1 rounded tracking-wider shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
              FIRST BELIEVER
            </div>
          </div>
        </div>

        {/* Central 3D 'A' Logo */}
        <div className="relative z-10 w-24 h-24 flex items-center justify-center mt-4 group-hover:scale-105 transition-transform duration-700 ease-out-expo">
          {mounted && (
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
              <defs>
                <linearGradient id="grad-front" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#483D8B" />
                  <stop offset="100%" stopColor="#1A237E" />
                </linearGradient>
                <linearGradient id="grad-back" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2e3855" />
                  <stop offset="100%" stopColor="#1b2235" />
                </linearGradient>
              </defs>
              {/* Shadow Layer */}
              <path d="M50 15 L85 85 L70 85 L50 45 L30 85 L15 85 Z" fill="url(#grad-back)" transform="translate(4, 6) scale(0.95)" className="opacity-40" />
              {/* Middle Layer */}
              <path d="M50 15 L85 85 L70 85 L50 45 L30 85 L15 85 Z" fill="url(#grad-back)" transform="translate(2, 3)" className="opacity-80" />
              {/* Front Layer */}
              <path d="M50 15 L85 85 L70 85 L50 45 L30 85 L15 85 Z" fill="url(#grad-front)" />
              {/* Crossbar Front */}
              <path d="M35 65 L65 65 L60 75 L40 75 Z" fill="#ffffff" className="opacity-90" />
              {/* Glow Accent */}
              <circle cx="50" cy="45" r="4" fill="#ffffff" className="animate-pulse-glow" filter="blur(2px)" />
            </svg>
          )}
        </div>

      </div>

      {/* Scrolling Ticker at the bottom */}
      <div className="absolute bottom-0 left-0 w-full h-10 bg-slate-900 border-t border-slate-800 flex items-center overflow-hidden">
        <div className="ticker-track">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-4 font-mono text-[11px] font-semibold tracking-widest text-[#8A8A93] whitespace-nowrap">
              <span className="text-white">AAMUKH DEAL FLOW</span>
              <span className="text-emerald-400">BRT +42%</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
              <span className="text-emerald-400">GLBL +18%</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
              <span className="text-amber-400">SAAS WAIT</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
              <span className="text-white">SEED CONVICTION</span>
              <span className="text-emerald-400">D2C +30%</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BentoCard1;
