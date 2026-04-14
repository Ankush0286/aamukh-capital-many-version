"use client";

import React from 'react';

const BentoCard5: React.FC = () => {
  return (
    <div className="w-full h-[220px] bg-white rounded-3xl border border-gray-100 shadow-glass flex flex-col justify-center items-center text-center p-6 hover:shadow-premium transition-all duration-300 group cursor-pointer font-sans relative overflow-hidden">
      
      {/* Live Badge */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-100">
         <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
         LIVE
      </div>

      <div className="w-full max-w-[200px] grid grid-cols-2 gap-3 mb-4 mt-2">
         {/* Icon 1: Hiring */}
         <div className="bg-background-secondary border border-gray-100 rounded-xl h-12 flex flex-col items-center justify-center hover:scale-105 hover:bg-primary/5 hover:border-primary/40 hover:shadow-[0_0_15px_rgba(76,107,232,0.15)] transition-all duration-300 group/icon">
            <svg className="w-4 h-4 text-text-secondary group-hover/icon:text-primary mb-1 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <span className="text-[9px] font-semibold text-text-muted group-hover/icon:text-primary transition-colors">Hiring</span>
         </div>
         {/* Icon 2: GTM */}
         <div className="bg-background-secondary border border-gray-100 rounded-xl h-12 flex flex-col items-center justify-center hover:scale-105 hover:bg-primary/5 hover:border-primary/40 hover:shadow-[0_0_15px_rgba(76,107,232,0.15)] transition-all duration-300 group/icon">
            <svg className="w-4 h-4 text-text-secondary group-hover/icon:text-primary mb-1 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            <span className="text-[9px] font-semibold text-text-muted group-hover/icon:text-primary transition-colors">GTM</span>
         </div>
         {/* Icon 3: Finance */}
         <div className="bg-background-secondary border border-gray-100 rounded-xl h-12 flex flex-col items-center justify-center hover:scale-105 hover:bg-primary/5 hover:border-primary/40 hover:shadow-[0_0_15px_rgba(76,107,232,0.15)] transition-all duration-300 group/icon">
            <svg className="w-4 h-4 text-text-secondary group-hover/icon:text-primary mb-1 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span className="text-[9px] font-semibold text-text-muted group-hover/icon:text-primary transition-colors">Finance</span>
         </div>
         {/* Icon 4: Branding */}
         <div className="bg-background-secondary border border-gray-100 rounded-xl h-12 flex flex-col items-center justify-center hover:scale-105 hover:bg-primary/5 hover:border-primary/40 hover:shadow-[0_0_15px_rgba(76,107,232,0.15)] transition-all duration-300 group/icon">
            <svg className="w-4 h-4 text-text-secondary group-hover/icon:text-primary mb-1 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
            <span className="text-[9px] font-semibold text-text-muted group-hover/icon:text-primary transition-colors">Branding</span>
         </div>
      </div>

      <h3 className="text-[20px] font-semibold text-text-primary mb-1 tracking-tight font-geologica">
        Founder Command Center
      </h3>
      
      <p className="text-[13px] text-text-secondary max-w-[250px] font-inter">
        Support beyond the check.
      </p>

    </div>
  );
};

export default BentoCard5;