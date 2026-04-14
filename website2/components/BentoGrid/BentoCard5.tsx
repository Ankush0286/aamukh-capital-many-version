"use client"

import React, { useState, useEffect } from 'react';

const BentoCard5 = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Number counter animation
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev >= 5000000) return 5000000;
        return prev + 125000;
      });
    }, 40);

    // Step cycler for labels
    const stepInterval = setInterval(() => {
      setStep(prev => (prev + 1) % 3);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, []);

  const formattedCount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(count);

  return (
    <div className="w-full h-[360px] bg-white rounded-3xl p-8 flex flex-col border border-slate-200 shadow-bento relative overflow-hidden font-sans group">
      
      {/* Title & Desc */}
      <div className="mb-auto z-20">
        <h2 className="text-[22px] font-bold text-slate-900 mb-3 tracking-tight">
          The Alpha Discovery Flywheel
        </h2>
        <p className="text-[14px] leading-relaxed text-slate-600 max-w-[90%]">
          Our dual-track system identifies talent early and doubles down on winners through our proprietary discovery-to-growth flywheel.
        </p>
      </div>

      {/* Flywheel Canvas */}
      <div className="absolute -bottom-8 -right-8 w-[280px] h-[280px] flex items-center justify-center opacity-90 transition-transform duration-1000 group-hover:scale-105">
        
        {/* Animated Gears / Circles SVG */}
        <svg viewBox="0 0 200 200" className="absolute w-[240px] h-[240px] animate-[rotate-blob_15s_linear_infinite]">
          <defs>
            <linearGradient id="gear1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#483D8B" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#1A237E" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="gear2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#483D8B" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path d="M100 10 A 90 90 0 1 1 99 10" fill="none" stroke="url(#gear1)" strokeWidth="4" strokeDasharray="14 14" />
          <path d="M100 25 A 75 75 0 1 1 99 25" fill="none" stroke="url(#gear2)" strokeWidth="2" strokeDasharray="6 6" className="origin-center animate-[rotate-blob_10s_linear_infinite_reverse]" />
          <path d="M100 40 A 60 60 0 1 1 99 40" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 2" />
        </svg>

        {/* Center Content: Live Counter */}
        <div className="absolute flex flex-col items-center justify-center w-24 h-24 bg-white rounded-full shadow-[0_10px_30px_rgba(72,61,139,0.15)] border border-slate-100 z-10">
          <span className="text-[9px] font-mono text-slate-500 mb-1">AUM ADDED</span>
          <span className="text-sm font-bold text-[#1A237E] font-mono tracking-tighter">
            {count === 5000000 ? '$5M+' : formattedCount}
          </span>
        </div>

        {/* Orbiting Labels */}
        <div className="absolute w-full h-full flex items-center justify-center pointer-events-none">
          {['SOURCE', 'NURTURE', 'SCALE'].map((label, i) => {
             const angle = (i * 120 - 90) * (Math.PI / 180);
             const radius = 95;
             const x = Math.cos(angle) * radius;
             const y = Math.sin(angle) * radius;
             const isActive = step === i;
             return (
               <div 
                 key={label}
                 className={`absolute px-2 py-1 rounded text-[9px] font-mono font-bold uppercase transition-all duration-300 ${
                   isActive 
                   ? 'bg-[#483D8B] text-white scale-110 shadow-lg' 
                   : 'bg-white text-slate-400 border border-slate-200 scale-100'
                 }`}
                 style={{ transform: `translate(${x}px, ${y}px)` }}
               >
                 {label}
               </div>
             )
          })}
        </div>
      </div>

      {/* Verified Strategy Badge */}
      <div className="absolute bottom-6 left-8 bg-[#f4f6fb] min-w-max border border-[#cfdaeb] rounded-full px-3 py-1.5 flex items-center gap-2 overflow-hidden shadow-sm">
         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -translate-x-[150%] animate-[marquee_2.5s_infinite_linear]" />
         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#483D8B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="M9 12l2 2 4-4"/>
         </svg>
         <span className="text-[10px] font-mono text-[#3e4f7a] font-semibold">VERIFIED STRATEGY</span>
      </div>

    </div>
  );
};

export default BentoCard5;
