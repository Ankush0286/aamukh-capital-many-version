"use client";

import React from 'react';

const BentoCard7: React.FC = () => {
  return (
    <div className="w-full h-[220px] bg-white rounded-3xl border border-gray-100 shadow-glass flex flex-col justify-center items-center text-center p-6 hover:shadow-premium transition-all duration-300 group cursor-pointer font-sans relative overflow-hidden">
      
      <style>{`
         @keyframes scanLight {
            0% { opacity: 0.3; filter: blur(4px); transform: translate(-50%, -50%) scale(1); }
            50% { opacity: 1; filter: blur(8px); transform: translate(-50%, -50%) scale(1.5); }
            100% { opacity: 0.3; filter: blur(4px); transform: translate(-50%, -50%) scale(1); }
         }
         @keyframes drawCurve {
            to { stroke-dashoffset: 0; }
         }
      `}</style>

      <div className="w-full h-[80px] relative mb-4 mt-2 flex items-end justify-center px-4">
         
         {/* Curve */}
         <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
             {/* Base Lifecycle curve */}
             <path d="M10,80 Q80,75 120,40 T250,5" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="300" strokeDashoffset="300" style={{ animation: 'drawCurve 2s ease-out forwards' }} />
         </svg>

         {/* Spotlight Container */}
         <div className="absolute w-[60px] h-[60px] top-[15px] left-[105px]">
             {/* The Beam */}
             <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 w-[20px] h-[70px] bg-gradient-to-b from-primary/5 to-primary/40 rounded-t-full rotate-12 origin-top opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
             
             {/* Inflection Point Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary z-10 shadow-[0_0_15px_#4C6BE8] border-[1.5px] border-white" style={{ animation: 'scanLight 2s infinite' }}></div>
             
             {/* Ring Ripple */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border border-primary z-0 opacity-50" style={{ animation: 'scanLight 2s infinite reverse' }}></div>
         </div>

         {/* Label */}
         <div className="absolute top-[5px] right-[40px] bg-white px-2 py-1 border border-primary/20 shadow-sm rounded flex items-center gap-1 z-20 group-hover:-translate-y-1 transition-transform duration-300">
            <span className="text-[9px] font-bold text-primary tracking-widest uppercase">Signal Series</span>
         </div>

         {/* X-Axis abstract label */}
         <div className="w-full text-left ml-6 mt-8 flex text-[8px] text-gray-400 font-mono tracking-widest opacity-60">
             <span>INCEPTION</span>
         </div>
      </div>

      <h3 className="text-[20px] font-semibold text-text-primary mb-1 tracking-tight font-geologica">
        We Lead Conviction
      </h3>
      
      <p className="text-[13px] text-text-secondary max-w-[280px] font-inter">
        Investing at the right moment.
      </p>

    </div>
  );
};

export default BentoCard7;