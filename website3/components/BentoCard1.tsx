"use client";

import React from 'react';

const BentoCard1: React.FC = () => {
  return (
    <div className="w-full h-[450px] bg-white rounded-3xl border border-gray-100 shadow-glass flex flex-col items-center overflow-hidden relative font-sans group hover:shadow-premium transition-shadow duration-500">
      
      {/* Header Updated */}
      <div className="mt-10 text-center z-20 px-6 max-w-[90%]">
        <h2 className="text-[28px] font-semibold text-text-primary mb-3 tracking-tight font-geologica">
          Founder-First, Conviction-Driven
        </h2>
        <p className="text-[15px] text-text-secondary font-inter">
          Focus on Aamukh's unique investment philosophy.
        </p>
      </div>

      <style>{`
        @keyframes pulse-link {
          0%, 100% { opacity: 0.2; stroke-width: 1; }
          50% { opacity: 0.8; stroke-width: 3; }
        }
        @keyframes blobBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      {/* Canvas */}
      <div className="relative flex-1 w-full mt-4 flex items-center justify-center pointer-events-none">
        {/* Abstract Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(76,107,232,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(76,107,232,0.03)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className="relative w-[300px] h-[300px] flex items-center justify-center translate-y-4">
          
          {/* Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 300">
             <circle cx="150" cy="150" r="90" fill="none" stroke="#4C6BE8" strokeWidth="1" strokeDasharray="4 4" className="opacity-30" />
             {/* Lines radiating to specific points */}
             <path d="M150,150 L150,60" stroke="#4C6BE8" strokeWidth="2" style={{ animation: 'pulse-link 2s ease-in-out infinite' }} />
             <path d="M150,150 L72,195" stroke="#4C6BE8" strokeWidth="2" style={{ animation: 'pulse-link 2s ease-in-out infinite 0.6s' }} />
             <path d="M150,150 L228,195" stroke="#4C6BE8" strokeWidth="2" style={{ animation: 'pulse-link 2s ease-in-out infinite 1.2s' }} />
          </svg>

          {/* Central Node */}
          <div className="absolute z-20 w-24 h-24 rounded-full bg-white shadow-[0_0_40px_rgba(76,107,232,0.2)] border-2 border-primary flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
             <div className="absolute inset-0 rounded-full bg-primary opacity-10 blur-xl animate-pulse"></div>
             <span className="font-geologica font-bold text-primary text-[15px]">Founder</span>
          </div>

          {/* Satellites */}
          <div className="absolute z-10 w-20 h-20 rounded-full bg-background-secondary border border-gray-200 shadow-sm flex items-center justify-center top-[40px]" style={{ animation: 'blobBounce 4s ease-in-out infinite' }}>
             <span className="font-inter text-[11px] font-semibold text-text-secondary">Inception</span>
          </div>
          <div className="absolute z-10 w-20 h-20 rounded-full bg-background-secondary border border-gray-200 shadow-sm flex items-center justify-center left-[40px] bottom-[70px]" style={{ animation: 'blobBounce 4s ease-in-out infinite 0.5s' }}>
             <span className="font-inter text-[11px] font-semibold text-text-secondary">Inflection</span>
          </div>
          <div className="absolute z-10 w-20 h-20 rounded-full bg-background-secondary border border-gray-200 shadow-sm flex items-center justify-center right-[40px] bottom-[70px]" style={{ animation: 'blobBounce 4s ease-in-out infinite 1s' }}>
             <span className="font-inter text-[10px] font-semibold text-text-secondary text-center px-2">Global Scale</span>
          </div>
        </div>
      </div>
      
      {/* Bottom text fade overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none z-30"></div>
    </div>
  );
};

export default BentoCard1;