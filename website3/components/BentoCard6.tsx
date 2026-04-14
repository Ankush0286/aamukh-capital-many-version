"use client";

import React from 'react';

const BentoCard6: React.FC = () => {
  return (
    <div className="w-full h-[220px] bg-white rounded-3xl border border-gray-100 shadow-glass flex flex-col justify-center items-center text-center p-6 hover:shadow-premium transition-all duration-300 group cursor-pointer font-sans relative overflow-hidden">
      
      <style>{`
        @keyframes subtlePulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
      `}</style>

      {/* Background dense web abstract */}
      <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
         <svg className="w-full h-full" viewBox="0 0 200 200">
            <path d="M100,100 L20,40 M100,100 L180,40 M100,100 L20,160 M100,100 L180,160 M40,20 L160,180" stroke="#4C6BE8" strokeWidth="1" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="#4C6BE8" strokeWidth="1" />
            <circle cx="100" cy="100" r="80" fill="none" stroke="#4C6BE8" strokeWidth="1" strokeDasharray="4 4"/>
         </svg>
      </div>

      <div className="relative w-full h-24 mb-4 mt-2 flex items-center justify-center">
        
        {/* Connection Lines between main nodes */}
        <svg className="absolute inset-0 w-full h-full z-0" viewBox="0 0 100 50">
           <path d="M25,25 L50,15 L75,25" fill="none" stroke="#4C6BE8" strokeWidth="1.5" className="opacity-40" />
           <path d="M25,25 L75,25" fill="none" stroke="#4C6BE8" strokeWidth="1.5" className="opacity-40" strokeDasharray="2 2" />
        </svg>

        {/* Nodes */}
        <div className="absolute z-10 left-[15%] flex flex-col items-center group/node1">
           <div className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center font-geologica font-bold text-sm shadow-sm border border-gray-200 z-10" style={{ animation: 'subtlePulse 3s infinite 0.2s' }}>A</div>
           <span className="text-[9px] mt-1 font-semibold text-text-secondary bg-white px-1 relative z-20">Anurag</span>
        </div>

        <div className="absolute z-10 top-0 flex flex-col items-center group/node2">
           <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-geologica font-bold text-sm shadow-[0_0_15px_rgba(76,107,232,0.4)] border-2 border-white z-10" style={{ animation: 'subtlePulse 3s infinite 0.7s' }}>R</div>
           <span className="text-[9px] mt-1 font-semibold text-text-secondary bg-white px-1 relative z-20">Ravi</span>
        </div>

         <div className="absolute z-10 right-[15%] flex flex-col items-center group/node3">
           <div className="w-10 h-10 rounded-full bg-[#0B1221] text-white flex items-center justify-center font-geologica font-bold text-sm shadow-sm border border-gray-200 z-10" style={{ animation: 'subtlePulse 3s infinite 1.2s' }}>A</div>
           <span className="text-[9px] mt-1 font-semibold text-text-secondary bg-white px-1 relative z-20">Arjun</span>
        </div>

        {/* Tooltip */}
        <div className="absolute z-20 top-2 right-[50%] translate-x-12 px-2 py-1 bg-white border border-gray-200 shadow-md text-[8px] font-bold text-primary rounded opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
           Operational Value
        </div>

      </div>

      <h3 className="text-[20px] font-semibold text-text-primary mb-1 tracking-tight font-geologica relative z-20">
        Tested Expertise: 200+ Deals
      </h3>
      
      <p className="text-[13px] text-text-secondary max-w-[250px] font-inter relative z-20">
        Our leadership and advisory strength.
      </p>

    </div>
  );
};

export default BentoCard6;