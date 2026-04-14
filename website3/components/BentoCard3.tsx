"use client";

import React from 'react';

const BentoCard3: React.FC = () => {
  return (
    <div className="w-full h-[450px] bg-white rounded-3xl border border-gray-100 shadow-glass flex flex-col items-center overflow-hidden relative font-sans group hover:shadow-premium transition-shadow duration-500">
      
      <div className="mt-10 text-center z-20 px-6 max-w-[90%]">
        <h2 className="text-[28px] font-semibold text-text-primary mb-3 tracking-tight font-geologica">
          The Aamukh Flywheel
        </h2>
        <p className="text-[15px] text-text-secondary font-inter">
          Detailing the Discovery and Signal pathways.
        </p>
      </div>

      <style>{`
        @keyframes spinSlowTrack {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulseSphere {
          0%, 100% { transform: scale(1); box-shadow: 0 0 20px rgba(76,107,232,0.4); }
          50% { transform: scale(1.05); box-shadow: 0 0 40px rgba(76,107,232,0.8); }
        }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>

      <div className="relative flex-1 w-full mt-6 flex justify-center items-center overflow-visible">
        
        {/* Rotating outer ring */}
        <div className="absolute w-[240px] h-[240px] rounded-full border-[10px] border-transparent pointer-events-none" style={{ animation: 'spinSlowTrack 20s linear infinite' }}>
            {/* SVG Ring with arrows */}
            <svg className="absolute inset-0 w-full h-full -translate-x-[10px] -translate-y-[10px]" viewBox="0 0 260 260" overflow="visible">
                <defs>
                   <linearGradient id="discGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4C6BE8" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#4C6BE8" stopOpacity="0.2"/>
                   </linearGradient>
                   <linearGradient id="sigGrad" x1="100%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#211D1D" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#211D1D" stopOpacity="0.2"/>
                   </linearGradient>
                </defs>
                {/* Discovery Half Ring */}
                <path d="M30,130 A100,100 0 0,1 230,130" fill="none" stroke="url(#discGrad)" strokeWidth="6" strokeDasharray="10 4" />
                <polygon points="230,125 240,140 220,140" fill="#4C6BE8" className="opacity-80"/>
                
                {/* Signal Half Ring */}
                <path d="M230,130 A100,100 0 0,1 30,130" fill="none" stroke="url(#sigGrad)" strokeWidth="6" />
                <polygon points="30,135 20,120 40,120" fill="#211D1D" className="opacity-80"/>
            </svg>
        </div>

        {/* Labels positioned relative to the container */}
        <div className="absolute top-[80px] left-[50%] -translate-x-1/2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-primary/20 shadow-sm z-20">
           <span className="text-[10px] font-bold text-primary font-inter uppercase tracking-wide">Discovery (₹5-25L)</span>
        </div>
        <div className="absolute bottom-[80px] left-[50%] -translate-x-1/2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-200 shadow-sm z-20">
           <span className="text-[10px] font-bold text-text-primary font-inter uppercase tracking-wide">Signal (₹1-10Cr)</span>
        </div>

        {/* Center Sphere */}
        <div className="w-20 h-20 rounded-full bg-[radial-gradient(circle_at_30%_30%,#6B86F2_0%,#4C6BE8_50%,#3A54C2_100%)] z-10 flex items-center justify-center text-white font-geologica font-bold text-[12px] shadow-lg border-2 border-white" style={{ animation: 'pulseSphere 3s infinite' }}>
           Core
        </div>

        {/* Moving UI Cards representing companies */}
        <div className="absolute top-[120px] left-[40px] bg-white border border-gray-100 shadow-md rounded-md px-3 py-2 z-20 flex items-center gap-2" style={{ animation: 'floatCard 4s ease-in-out infinite' }}>
            <div className="w-5 h-5 rounded bg-accent flex items-center justify-center">
                <span className="text-[8px] font-bold text-text-primary">G</span>
            </div>
            <span className="text-[10px] font-bold font-inter text-text-primary">Gudgudi</span>
        </div>

        <div className="absolute bottom-[110px] right-[40px] bg-white border border-gray-100 shadow-md rounded-md px-3 py-2 z-20 flex items-center gap-2" style={{ animation: 'floatCard 4s ease-in-out infinite 1s' }}>
            <div className="w-5 h-5 rounded bg-text-primary flex items-center justify-center">
                <span className="text-[8px] font-bold text-white">TPL</span>
            </div>
            <span className="text-[10px] font-bold font-inter text-text-primary">Tennis League</span>
        </div>

      </div>
    </div>
  );
};

export default BentoCard3;