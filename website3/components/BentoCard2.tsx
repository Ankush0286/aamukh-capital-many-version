"use client";

import React from 'react';

const BentoCard2: React.FC = () => {
  return (
    <div className="w-full h-[450px] bg-white rounded-3xl border border-gray-100 shadow-glass flex flex-col items-center overflow-hidden relative font-sans group hover:shadow-premium transition-shadow duration-500">
      
      <div className="mt-10 text-center z-20 px-6 max-w-[90%]">
        <h2 className="text-[28px] font-semibold text-text-primary mb-3 tracking-tight font-geologica">
          The India Opportunity
        </h2>
        <p className="text-[15px] text-text-secondary font-inter">
          Highlighting India's massive growth metrics.
        </p>
      </div>

      <style>{`
        @keyframes floatBadges {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(2deg); }
        }
        @keyframes drawLine {
          to { stroke-dashoffset: 0; }
        }
        @keyframes riseUp {
          from { height: 0; }
        }
      `}</style>

      <div className="relative flex-1 w-full mt-10 px-10 flex items-end justify-between pb-12 z-10">
        
        {/* Floating Badges */}
        <div className="absolute top-4 left-8 bg-white border border-gray-100 shadow-md rounded-lg px-3 py-1.5 flex items-center gap-2 z-20" style={{ animation: 'floatBadges 5s ease-in-out infinite' }}>
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <span className="text-[10px] font-bold text-text-primary font-inter tracking-wider">IIT FUNNEL</span>
        </div>
        <div className="absolute top-12 right-10 bg-white border border-gray-100 shadow-md rounded-lg px-3 py-1.5 flex items-center gap-2 z-20" style={{ animation: 'floatBadges 6s ease-in-out infinite 1s' }}>
            <div className="w-2 h-2 rounded-full bg-[#7a93fe] animate-pulse"></div>
            <span className="text-[10px] font-bold text-text-primary font-inter tracking-wider">BITS ALUMNI</span>
        </div>

        {/* Charts Container */}
        <div className="relative w-full h-[180px] flex justify-between items-end px-4 border-b-2 border-gray-100">
           
           {/* Line Graph Overlay */}
           <svg className="absolute inset-0 w-full h-full z-10 overflow-visible" preserveAspectRatio="none">
              <path d="M20,160 C80,160 120,80 170,90 C220,100 280,10 330,0" fill="none" stroke="#4C6BE8" strokeWidth="4" strokeLinecap="round" strokeDasharray="500" strokeDashoffset="500" style={{ animation: 'drawLine 2s ease-out forwards 0.5s' }} className="drop-shadow-sm filter opacity-50" />
           </svg>

           {/* Bars */}
           <div className="w-[25%] flex flex-col items-center justify-end group/bar relative">
               <div className="w-full bg-primary/20 rounded-t-sm transition-all duration-500 group-hover/bar:bg-primary/40 h-[60px]" style={{ animation: 'riseUp 1s ease-out forwards' }}></div>
               <div className="absolute top-[-25px] flex flex-col items-center opacity-0 group-hover/bar:opacity-100 transition-opacity duration-300">
                   <span className="bg-text-primary text-white text-[10px] px-2 py-1 rounded font-mono font-semibold">100K+</span>
                   <div className="w-2 h-2 bg-text-primary rotate-45 -mt-1"></div>
               </div>
               <span className="mt-3 text-[11px] font-inter font-medium text-text-secondary text-center leading-tight">Startups</span>
           </div>

           <div className="w-[25%] flex flex-col items-center justify-end group/bar relative">
               <div className="w-full bg-primary/60 rounded-t-sm transition-all duration-500 group-hover/bar:bg-primary/80 h-[110px]" style={{ animation: 'riseUp 1s ease-out forwards 0.2s' }}></div>
               <div className="absolute top-[-25px] flex flex-col items-center opacity-0 group-hover/bar:opacity-100 transition-opacity duration-300 z-30">
                   <span className="bg-text-primary text-white text-[10px] px-2 py-1 rounded font-mono font-semibold">100+</span>
                   <div className="w-2 h-2 bg-text-primary rotate-45 -mt-1"></div>
               </div>
               <span className="mt-3 text-[11px] font-inter font-medium text-text-secondary text-center leading-tight">Unicorns</span>
           </div>

           <div className="w-[25%] flex flex-col items-center justify-end group/bar relative">
               <div className="w-full bg-primary rounded-t-sm transition-all duration-500 group-hover/bar:bg-[#3A54C2] h-[160px] shadow-[0_0_20px_rgba(76,107,232,0.3)]" style={{ animation: 'riseUp 1s ease-out forwards 0.4s' }}></div>
               <div className="absolute top-[-25px] flex flex-col items-center opacity-0 group-hover/bar:opacity-100 transition-opacity duration-300 z-30">
                   <span className="bg-text-primary text-white text-[10px] px-2 py-1 rounded font-mono font-semibold">$340B+</span>
                   <div className="w-2 h-2 bg-text-primary rotate-45 -mt-1"></div>
               </div>
               <span className="mt-3 text-[11px] font-inter font-medium text-text-secondary text-center leading-tight">Valuation</span>
           </div>

        </div>

      </div>
    </div>
  );
};

export default BentoCard2;