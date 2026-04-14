"use client";

import React from 'react';

const BentoCard4: React.FC = () => {
  return (
    <div className="w-full h-[450px] bg-white rounded-3xl border border-gray-100 shadow-glass flex flex-col items-center overflow-hidden relative font-sans group hover:shadow-premium transition-shadow duration-500">
      
      <div className="mt-10 text-center z-20 px-6 max-w-[90%]">
        <h2 className="text-[28px] font-semibold text-text-primary mb-3 tracking-tight font-geologica">
          The 1% Angel Collective
        </h2>
        <p className="text-[15px] text-text-secondary font-inter">
          How we solve traditional VC flaws.
        </p>
      </div>

      <style>{`
        @keyframes drawScribble {
          to { stroke-dashoffset: 0; }
        }
        @keyframes typingCode {
          from { width: 0; border-right-color: transparent }
          to { width: 100%; border-right-color: #4C6BE8 }
        }
      `}</style>

      <div className="w-full flex-1 relative mt-6 flex flex-col items-center px-10 pb-8">
        
        {/* Split Screen Container */}
        <div className="w-full h-[140px] grid grid-cols-2 gap-4">
            
            {/* Left Box (Traditional) */}
            <div className="bg-background-secondary rounded-xl border border-red-100 overflow-hidden relative flex flex-col items-center justify-center group/left">
                <div className="absolute top-2 left-3">
                   <span className="text-[9px] font-bold text-red-400 uppercase tracking-widest">Traditional</span>
                </div>
                {/* Messy path line */}
                <svg className="w-full h-[60px] mt-4 opacity-50 vector-non-scaling-stroke" viewBox="0 0 100 50" preserveAspectRatio="none">
                   <path d="M0,25 Q10,50 20,10 T40,40 T60,5 T80,45 T100,20" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="200" strokeDashoffset="200" style={{ animation: 'drawScribble 4s linear infinite' }} />
                </svg>
                <div className="absolute bottom-2 bg-white/80 px-2 py-0.5 rounded text-[10px] text-red-500 font-semibold border border-red-100 z-10 transition-transform group-hover/left:scale-105">
                   FOMO & Fees
                </div>
            </div>

            {/* Right Box (Aamukh) */}
            <div className="bg-primary/5 rounded-xl border border-primary/20 overflow-hidden relative flex flex-col items-center justify-center group/right">
                <div className="absolute top-2 left-3">
                   <span className="text-[9px] font-bold text-primary uppercase tracking-widest">Aamukh Way</span>
                </div>
                {/* Clean path line */}
                <svg className="w-full h-[60px] mt-4 vector-non-scaling-stroke" viewBox="0 0 100 50" preserveAspectRatio="none">
                   <path d="M0,40 L30,40 L50,15 L100,15" fill="none" stroke="#4C6BE8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="200" strokeDashoffset="200" style={{ animation: 'drawScribble 2s ease-out forwards' }} />
                   <circle cx="50" cy="15" r="3" fill="#4C6BE8" />
                   <circle cx="100" cy="15" r="3" fill="#4C6BE8" />
                </svg>
                <div className="absolute bottom-2 bg-white px-2 py-0.5 rounded text-[10px] text-primary font-semibold border border-primary/20 z-10 shadow-sm transition-transform group-hover/right:scale-105">
                   Skin in the Game
                </div>
            </div>

        </div>

        {/* Code Snippet */}
        <div className="w-full mt-6 bg-[#0B1221] rounded-lg p-4 shadow-xl border border-gray-800 relative overflow-hidden">
            <div className="flex items-center gap-1.5 mb-2 border-b border-gray-700/50 pb-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                <span className="text-[9px] font-mono text-gray-400 ml-2">aamukh_thesis.ts</span>
            </div>
            <div className="font-mono text-[11px] leading-[1.8] text-gray-300">
                <div className="flex">
                    <span className="text-[#c678dd] mr-2">const</span>
                    <span className="text-[#e5c07b]">calculateReturns</span>
                    <span className="text-[#56b6c2]"> = </span>
                    <span className="text-[#abb2bf]">(</span>
                    <span className="text-[#d19a66]">conviction</span>
                    <span className="text-[#abb2bf]">, </span>
                    <span className="text-[#d19a66]">dilution</span>
                    <span className="text-[#abb2bf]">) </span>
                    <span className="text-[#c678dd]">=&gt;</span>
                    <span className="text-[#abb2bf]"> &#123;</span>
                </div>
                <div className="pl-4 flex overflow-hidden whitespace-nowrap border-r-2 border-primary w-fit pr-1" style={{ animation: 'typingCode 3s steps(30, end) infinite' }}>
                    <span className="text-[#c678dd] mr-2">return</span>
                    <span className="text-[#98c379]">conviction</span>
                    <span className="text-[#56b6c2]"> / </span>
                    <span className="text-[#e06c75]">dilution</span>
                    <span className="text-[#abb2bf]">;</span>
                </div>
                <div><span className="text-[#abb2bf]">&#125;</span></div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default BentoCard4;