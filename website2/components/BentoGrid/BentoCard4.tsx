"use client"

import React from 'react';

const BentoCard4 = () => {
  return (
    <div className="w-full h-[360px] bg-slate-50 rounded-3xl p-8 flex flex-col border border-slate-200 shadow-bento relative overflow-hidden font-sans group">
      
      {/* Title & Desc */}
      <div className="relative z-20 mb-auto shrink-0">
        <h2 className="text-[22px] font-bold text-slate-900 mb-3 tracking-tight">
          Built in Bharat, <br/><span className="text-[#483D8B]">Scaled for the World.</span>
        </h2>
        <p className="text-[14px] leading-relaxed text-slate-600 max-w-[85%]">
          We back founders in Bharat who are building for a global audience, leveraging India's engineering depth for world-class products.
        </p>
      </div>

      {/* Visual Canvas: Map & Corridors */}
      <div className="absolute inset-0 top-20 pointer-events-none flex items-center justify-center overflow-hidden">
        
        {/* Abstract India Outline (Dot Pattern Masked) */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[250px] h-[250px] opacity-40 group-hover:opacity-60 transition-opacity duration-700">
          <div 
             className="w-full h-full"
             style={{
               backgroundImage: 'radial-gradient(circle, #8A8A93 2px, transparent 2px)',
               backgroundSize: '12px 12px',
               WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Cpath d=\'M50 0 L70 30 L90 50 L60 90 L40 100 L20 70 L10 40 Z\'/%3E%3C/svg%3E")',
               WebkitMaskSize: 'contain',
               WebkitMaskRepeat: 'no-repeat',
               WebkitMaskPosition: 'center'
             }}
          />
          {/* Bharat Origin Point */}
          <div className="absolute top-[45%] left-[45%] z-10 w-3 h-3 bg-[#1A237E] rounded-full shadow-[0_0_15px_rgba(26,35,126,0.8)]">
            <div className="absolute inset-0 bg-[#483D8B] rounded-full animate-ping opacity-60" style={{ animationDuration: '2s' }} />
          </div>

          {/* Expanding Ripples from Bharat */}
          <svg className="absolute top-[45%] left-[45%] w-[400px] h-[400px] -translate-x-[50%] -translate-y-[50%] overflow-visible">
            <circle cx="200" cy="200" r="40" fill="none" stroke="#483D8B" strokeWidth="1" className="opacity-0 group-hover:animate-[ping_3s_ease-out_infinite]" />
            <circle cx="200" cy="200" r="80" fill="none" stroke="#483D8B" strokeWidth="0.5" className="opacity-0 group-hover:animate-[ping_3s_ease-out_infinite_0.5s]" />
            <circle cx="200" cy="200" r="120" fill="none" stroke="#483D8B" strokeWidth="0.2" className="opacity-0 group-hover:animate-[ping_3s_ease-out_infinite_1s]" />
          </svg>
        </div>

        {/* Global Hubs & Connection Corridors */}
        <div className="absolute inset-0 w-full h-full">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                 <linearGradient id="corridor-gradient" x1="100%" y1="100%" x2="0%" y2="0%">
                   <stop offset="0%" stopColor="#1A237E" stopOpacity="1" />
                   <stop offset="100%" stopColor="#CCFF00" stopOpacity="0.8" />
                 </linearGradient>
                 <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                   <path d="M 0 0 L 10 5 L 0 10 z" fill="#CCFF00" />
                 </marker>
              </defs>

              {/* Path 1: To NYC (Top Left) */}
              <path 
                d="M 320 280 Q 200 250, 80 120" 
                fill="none" 
                stroke="url(#corridor-gradient)" 
                strokeWidth="2" 
                strokeDasharray="8 4"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <path 
                d="M 320 280 Q 200 250, 80 120" 
                fill="none" 
                stroke="url(#corridor-gradient)" 
                strokeWidth="2"
                strokeDasharray="300"
                strokeDashoffset="300"
                markerEnd="url(#arrow)"
                className="group-hover:stroke-dashoffset-0 transition-all duration-[1500ms] ease-out-expo"
              />

              {/* Path 2: To Singapore (Mid Right) */}
              <path 
                d="M 340 300 Q 400 280, 480 200" 
                fill="none" 
                stroke="#483D8B" 
                strokeWidth="1.5" 
                strokeDasharray="4 4" 
                className="opacity-40"
              />
            </svg>

            {/* Global Hub Nodes */}
            <div className="absolute top-[105px] left-[70px] w-4 h-4 rounded-full flex items-center justify-center bg-white shadow-md border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-700">
               <div className="w-1.5 h-1.5 bg-[#483D8B] rounded-full" />
               <span className="absolute -top-5 font-mono text-[8px] tracking-widest text-slate-800">NYC</span>
            </div>
            
            <div className="absolute top-[80px] right-[40px] w-3 h-3 rounded-full bg-white shadow-md border border-slate-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-1000">
               <div className="w-1 h-1 bg-slate-400 rounded-full" />
            </div>
        </div>

      </div>
    </div>
  );
};

export default BentoCard4;
