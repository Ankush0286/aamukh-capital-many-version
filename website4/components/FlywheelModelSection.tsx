'use client';

import React from 'react';
import { motion } from 'framer-motion';

const FlywheelModelSection = () => {
  return (
    <section id="flywheel" className="w-full bg-[#fffafa] py-[8rem] md:py-[12rem] px-6 lg:px-10 flex flex-col items-center overflow-hidden">
      <div className="max-w-[100rem] w-full mx-auto flex flex-col items-center gap-16 md:gap-24">

        {/* Section Header */}
        <div className="flex flex-col items-center w-full border-t border-border pt-16 md:pt-24 gap-6 text-center">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white border border-border shadow-sm">
            <span className="font-mono text-xs font-semibold tracking-widest text-[#4C6BE8] uppercase">
              The Methodology
            </span>
          </div>

          <h2 className="font-geom font-medium text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-[-0.04em] text-text-primary text-balance max-w-4xl uppercase">
            The Aamukh <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4C6BE8] to-[#869CE9]">Flywheel</span>
          </h2>
        </div>

        {/* --- Interactive Graphic Wrapper --- */}
        <div className="relative w-full max-w-[800px] h-[380px] md:h-[600px] flex items-center justify-center">
          
          {/* 1. Static Text Labels (Positioned exactly like the image) */}
          <div className="absolute inset-0 z-30 pointer-events-none font-geom font-bold text-3xl md:text-5xl tracking-tight">
            <div className="absolute top-[8%] left-[0%] md:top-[12%] md:left-[5%] text-[#F59E0B]">
              Discover
            </div>
            <div className="absolute top-[8%] right-[0%] md:top-[12%] md:right-[5%] text-[#92400E]">
              Back
            </div>
            <div className="absolute bottom-[8%] right-[0%] md:bottom-[12%] md:right-[5%] text-[#00BCD4]">
              Scale
            </div>
            <div className="absolute bottom-[8%] left-[0%] md:bottom-[12%] md:left-[5%] text-[#EF4444]">
              Re-map
            </div>
          </div>

          {/* --- The Core Graphic (Arrows & Center Circle) --- */}
          <div className="relative w-[300px] h-[300px] md:w-[480px] md:h-[480px] flex items-center justify-center">
            
            {/* 2. Spinning SVG Arrow Ring (Thinner Arrows) */}
            <motion.div 
              className="absolute inset-0 z-20 w-full h-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl overflow-visible">
                {/* 
                  Thinner SVG Circular Arrow Path:
                  Outer Radius = 90, Inner Radius = 70. Center = 100,100.
                  This ensures the arrows are sleek and leaves a massive safe zone in the middle.
                */}
                <g id="thinner-arrow-segment">
                  <path 
                    d="M 106.3 10.2 A 90 90 0 0 1 188.6 84.4 L 194 81 L 180 102 L 161 88 L 168.9 87.8 A 70 70 0 0 0 104.9 30.2 Z" 
                  />
                </g>

                {/* Back (Brown) - Top Right */}
                <use href="#thinner-arrow-segment" fill="#92400E" transform="rotate(0 100 100)" />
                {/* Scale (Cyan) - Bottom Right */}
                <use href="#thinner-arrow-segment" fill="#00BCD4" transform="rotate(90 100 100)" />
                {/* Re-map (Red) - Bottom Left */}
                <use href="#thinner-arrow-segment" fill="#EF4444" transform="rotate(180 100 100)" />
                {/* Discover (Orange) - Top Left */}
                <use href="#thinner-arrow-segment" fill="#F59E0B" transform="rotate(270 100 100)" />
              </svg>
            </motion.div>

            {/* 3. Central Blue Circle (No Logo) */}
            {/* Sized safely to 60% so it breathes perfectly inside the ring */}
            <div className="absolute z-40 w-[60%] h-[60%] rounded-full bg-[#4C6BE8] shadow-[0_10px_30px_rgba(76,107,232,0.3)] flex flex-col items-center justify-center p-4 md:p-8 text-white border-[6px] md:border-[8px] border-[#fffafa]">
              
              {/* Bold Typography Center */}
              <div className="text-center w-full flex flex-col items-center">
                <span className="block font-geom font-bold text-xl md:text-[2.2rem] text-white uppercase tracking-tighter w-full leading-[1.1]">
                  Aamukh <br/> Capital
                </span>
                <span className="block font-mono text-[7px] md:text-[10px] font-medium uppercase tracking-[0.25em] text-white/90 mt-2 md:mt-4">
                  Seeds of Success
                </span>
              </div>

            </div>

          </div>
          
          {/* Soft background aesthetic glow behind everything */}
          <div className="absolute inset-0 bg-[#4C6BE8]/5 blur-[80px] rounded-full pointer-events-none z-0 scale-75" />
        </div>

        {/* --- Context Grid (Bottom Text Descriptions) --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full max-w-6xl mt-8">
            {[
                { title: 'Discover', desc: 'Sourcing high-signal founders through deep network density.', color: '#F59E0B' },
                { title: 'Back', desc: 'Deploying high-conviction capital with intense skin-in-the-game.', color: '#92400E' },
                { title: 'Scale', desc: 'Activating our operator network to accelerate GTM and growth.', color: '#00BCD4' },
                { title: 'Re-map', desc: 'Creating new ecosystem benchmarks for founder success.', color: '#EF4444' }
            ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left gap-2 p-6 bg-white rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-[#4C6BE8]/30 transition-all duration-300">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-gray-50 mb-2 border border-border" style={{ color: item.color }}>
                      Phase 0{idx+1}
                    </span>
                    <h4 className="font-geom font-bold text-xl text-text-primary">{item.title}</h4>
                    <p className="font-geom text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
};

export default FlywheelModelSection;