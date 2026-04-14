'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function CallToActionSection() {
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  return (
    <section className="relative w-full bg-[#fffafa] pt-[20vh] pb-[15vh] overflow-hidden flex flex-col justify-center items-center border-t border-border/50">
      
      {/* Background Mesh Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-[#4C6BE8]/10 blur-[120px] rounded-full mix-blend-multiply pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] bg-[#869CE9]/15 blur-[100px] rounded-full mix-blend-multiply pointer-events-none" />
        
        {/* Subtle Geometric Grid */}
        <div 
          className="absolute inset-0 opacity-[0.3] mix-blend-multiply"
          style={{
            backgroundImage: 'radial-gradient(#4C6BE8 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }}
        />
      </div>

      {/* Main CTA Container */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-[6vw] lg:px-[8vw] flex flex-col items-center text-center">
        
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-10%" }}
           transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
           className="w-full flex flex-col items-center"
        >
          {/* Pill Badge */}
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-8 rounded-full bg-white border border-[#4C6BE8]/20 shadow-sm">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#4C6BE8] uppercase">
              Initiate Contact
            </span>
          </div>

          {/* Massive Headline */}
          <h2 className="font-geom font-extrabold text-[clamp(3.5rem,8.5vw,9rem)] tracking-[-0.03em] uppercase text-text-primary leading-[0.9] mb-12">
            READY TO BUILD <br />
            <span className="font-serif italic lowercase tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-[#4C6BE8] to-[#869CE9]">
              the impossible?
            </span>
          </h2>

          {/* Light-Mode Terminal Input */}
          <div className="relative w-full max-w-4xl group mt-4">
            {/* Focus Glow Ring */}
            <div className={`absolute -inset-[2px] rounded-full bg-gradient-to-r from-[#4C6BE8] via-[#869CE9] to-[#4C6BE8] opacity-20 blur-md transition-all duration-500 ${isFocused ? 'opacity-100 scale-[1.02]' : 'group-hover:opacity-60 scale-100'}`} />
            
            <div className="relative flex w-full items-center rounded-full bg-white/90 border border-border shadow-sm p-2 backdrop-blur-xl transition-colors focus-within:border-[#4C6BE8]/50">
              
              <div className="pl-6 md:pl-8 text-[#4C6BE8] font-mono text-xl select-none font-bold">
                {'>'}
              </div>
              
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="enter your pitch deck URL or email_"
                className="w-full bg-transparent px-4 py-4 md:py-6 font-mono text-sm md:text-lg text-text-primary placeholder-text-muted outline-none"
              />
              
              <button 
                className="shrink-0 py-4 md:py-6 px-8 md:px-12 bg-[#4C6BE8] hover:bg-[#3a58d6] text-white rounded-[10rem] font-mono uppercase tracking-widest text-xs md:text-sm font-semibold transition-all duration-300 shadow-md shadow-[#4C6BE8]/20"
                style={{ transform: email ? 'scale(1)' : 'scale(0.98)', opacity: email ? 1 : 0.8 }}
              >
                Execute
              </button>
            </div>
          </div>
          
          {/* Status Indicator */}
          <div className="mt-8 flex items-center gap-2 font-mono text-xs text-text-muted uppercase tracking-widest bg-white/50 px-4 py-2 rounded-full border border-border/50 backdrop-blur-sm">
             <span className="h-2 w-2 rounded-full bg-[#4C6BE8] animate-pulse" />
             Syndicate Network Status: Operational
          </div>

        </motion.div>
      </div>
    </section>
  );
}