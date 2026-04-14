"use client"

import React, { useEffect, useState } from 'react';

const BentoCard2 = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="w-full h-[540px] bg-slate-50 rounded-3xl overflow-hidden flex flex-col border border-slate-200 shadow-bento relative font-sans group">
      
      {/* Header */}
      <div className="px-10 pt-10 pb-6 shrink-0 relative z-10">
        <h2 className="text-[28px] font-bold text-slate-900 mb-4 tracking-tight">
          The Anti-FOMO Investment Engine
        </h2>
        <p className="text-[15px] leading-relaxed text-slate-600 max-w-[480px]">
          Move beyond the "spray and pray" model. We focus on concentrated bets with deep skin in the game and long-term founder alignment.
        </p>
      </div>

      {/* Split Canvas */}
      <div className="flex-grow flex relative mx-6 mb-6 rounded-2xl overflow-hidden border border-slate-200 shadow-sm transition-transform duration-500 group-hover:scale-[1.01]">
        
        {/* Left Side: Traditional (Chaotic) */}
        <div className="w-1/2 bg-white relative p-4 border-r border-slate-100 overflow-hidden">
          <div className="absolute top-4 left-4 font-mono text-[9px] text-slate-400 tracking-wider uppercase">Traditional VC</div>
          
          <div className="w-full h-full relative mt-6">
            {mounted && [...Array(40)].map((_, i) => (
              <div 
                key={`dot-${i}`} 
                className="absolute rounded-full"
                style={{
                  top: `${Math.random() * 80 + 10}%`,
                  left: `${Math.random() * 80 + 10}%`,
                  width: `${Math.random() * 4 + 2}px`,
                  height: `${Math.random() * 4 + 2}px`,
                  backgroundColor: Math.random() > 0.3 ? '#ef4444' : '#94a3b8',
                  opacity: Math.random() * 0.5 + 0.1,
                  animation: `pulse ${Math.random() * 3 + 1}s infinite alternate`
                }}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80" />
        </div>

        {/* Right Side: Aamukh (Structured Conviction) */}
        <div className="w-1/2 bg-[#0a0f25] relative p-4 overflow-hidden">
          <div className="absolute top-4 right-4 font-mono text-[9px] text-blue-200/60 tracking-wider uppercase z-20">Aamukh Capital</div>
          
          {/* Grid Background */}
          <div 
            className="absolute inset-0 opacity-20" 
            style={{ backgroundImage: 'linear-gradient(#2e3855 1px, transparent 1px), linear-gradient(90deg, #2e3855 1px, transparent 1px)', backgroundSize: '20px 20px' }}
          />

          {/* SVG Line Chart */}
          <div className="absolute bottom-0 left-0 w-full h-[70%] z-10">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#483D8B" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#1A237E" stopOpacity="0" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <path 
                d="M 0 100 L 0 80 Q 20 85, 40 60 T 70 30 T 100 10 L 100 100 Z" 
                fill="url(#chart-fill)" 
                className="transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-1000 ease-out-expo" 
              />
              <path 
                d="M 0 80 Q 20 85, 40 60 T 70 30 T 100 10" 
                fill="none" 
                stroke="#CCFF00" 
                strokeWidth="2"
                filter="url(#glow)"
                strokeDasharray="200"
                strokeDashoffset="200"
                className="group-hover:stroke-dashoffset-0 transition-all duration-[1500ms] ease-out-expo delay-300"
              />
              {/* Highlight Dot */}
              <circle cx="100" cy="10" r="3" fill="#ffffff" className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-[1300ms]" />
            </svg>
          </div>
        </div>

        {/* Floating Scorecard UI Segment (Overlapping both sides) */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-48 bg-white/95 backdrop-blur shadow-[0_15px_40px_-10px_rgba(0,0,0,0.15)] rounded-xl border border-slate-100 p-4 z-30 transform group-hover:-translate-y-2 transition-transform duration-500 ease-out-expo">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-3">
             <div className="w-3 h-3 rounded bg-emerald-400 shrink-0" />
             <span className="font-mono text-[10px] uppercase tracking-wider text-slate-800 font-bold">Conviction Engine</span>
          </div>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                <span>CONVICTION SCORE</span>
                <span className="font-bold text-slate-900">9.8</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-darkslateblue rounded-full w-[10%] group-hover:w-[98%] transition-all duration-[1500ms] ease-out-expo" />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                <span>FEE-TO-ALPHA RATIO</span>
                <span className="font-bold text-slate-900">0.1</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full w-[90%] group-hover:w-[15%] transition-all duration-[1500ms] ease-out-expo" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BentoCard2;
