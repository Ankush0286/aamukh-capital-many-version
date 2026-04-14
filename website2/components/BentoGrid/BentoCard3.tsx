"use client"

import React, { useState } from 'react';

const BentoCard3 = () => {
  const [hovered, setHovered] = useState(false);

  // Fake abstract paths for avatars
  const avatarPaths = [
    "M6 14C6 9.58172 9.58172 6 14 6H18C22.4183 6 26 9.58172 26 14V18C26 22.4183 22.4183 26 18 26H14C9.58172 26 6 22.4183 6 18V14Z",
    "M16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4ZM16 10C19.3137 10 22 12.6863 22 16C22 19.3137 19.3137 22 16 22C12.6863 22 10 19.3137 10 16C10 12.6863 12.6863 10 16 10Z",
    "M4 16L16 4L28 16L16 28L4 16Z"
  ];

  return (
    <div 
      className="w-full h-[360px] bg-white rounded-3xl p-8 flex flex-col border border-slate-200 shadow-bento relative group font-sans overflow-hidden cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      
      {/* Title & Desc */}
      <div className="mb-auto z-20">
        <h2 className="text-[22px] font-bold text-slate-900 mb-3 tracking-tight leading-snug">
          A Private Network of Global Operators
        </h2>
        <p className="text-[14px] leading-relaxed text-slate-600 max-w-[90%]">
          Join an elite circle of limited partners and mentors providing more than just capital—providing the blueprint for global scale.
        </p>
      </div>

      {/* Network Visual Canvas */}
      <div className="absolute inset-0 z-0 opacity-40">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Animated Connecting Lines */}
          <path 
            d="M 120 240 Q 180 200, 240 260 T 320 220" 
            fill="none" 
            stroke="#1A237E" 
            strokeWidth="1.5" 
            strokeDasharray="4 4"
            className="opacity-50"
          />
          <path 
            d="M 120 240 Q 180 200, 240 260 T 320 220" 
            fill="none" 
            stroke="#483D8B" 
            strokeWidth="2" 
            strokeDasharray="100" 
            strokeDashoffset={hovered ? "0" : "100"}
            className="transition-all duration-1000 ease-in-out"
          />
        </svg>
      </div>

      {/* Avatars Container */}
      <div className="relative flex items-end justify-center h-full pb-8 z-10 w-full pl-8">
        {[0, 1, 2].map((idx) => (
          <div 
            key={idx}
            className={`
              relative flex items-center justify-center bg-slate-50 rounded-full border-[3px] border-white shadow-lg transition-all duration-500 ease-out
              ${idx !== 0 ? '-ml-6' : ''}
              w-16 h-16
            `}
            style={{ zIndex: 10 - idx, transform: hovered ? `translateY(-${(3 - idx) * 4}px) scale(1.05)` : 'translateY(0) scale(1)' }}
          >
            <svg viewBox="0 0 32 32" className={`w-8 h-8 ${idx === 1 ? 'text-[#1A237E]' : 'text-[#483D8B]'}`}>
              <path d={avatarPaths[idx]} fill="currentColor" opacity="0.8" />
            </svg>
            
            {/* Status Dot */}
            <div className={`absolute bottom-0 right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${idx === 1 ? 'bg-amber-400' : 'bg-emerald-400'}`} />
          </div>
        ))}

        {/* Floating Notification Toast */}
        <div 
          className={`
            absolute top-1/2 left-1/3 -translate-y-1/2 ml-16
            bg-white px-3 py-2 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.1)] border border-slate-100 flex items-center gap-2
            transition-all duration-500 ease-out
            ${hovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'}
          `}
        >
          <div className="relative flex items-center justify-center w-4 h-4">
            <div className="absolute w-full h-full bg-emerald-400 rounded-full animate-ping opacity-40" />
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
          </div>
          <span className="text-[10px] font-mono text-slate-700 font-semibold tracking-tight whitespace-nowrap">
            New Venture Scouted in Bengaluru
          </span>
        </div>
      </div>
      
    </div>
  );
};

export default BentoCard3;
