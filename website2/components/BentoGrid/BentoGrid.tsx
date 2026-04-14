"use client";

import React from "react";
import BentoCard1 from "./BentoCard1";
import BentoCard2 from "./BentoCard2";
import BentoCard3 from "./BentoCard3";
import BentoCard4 from "./BentoCard4";
import BentoCard5 from "./BentoCard5";

export default function BentoGrid() {
  return (
    <section className="min-h-[100svh] bg-[#030305] py-24 px-6 md:px-[4vw] flex flex-col items-center justify-center font-sans overflow-hidden relative">
      
      {/* Background Ambience matches the rest of the Aamukh site */}
      <div className="absolute inset-0 z-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[50vw] h-[50vw] bg-[#483D8B]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-[1600px] w-full mb-16 relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-[#483D8B] sm:w-24" />
          <span className="font-mono text-xs tracking-widest text-[#8A8A93]">THE PORTFOLIO ENGINE</span>
        </div>
        <h2 className="section-title text-[#F4F4F5] uppercase mb-4 max-w-3xl">
          Everything You Need to <br />
          <span className="editorial-italic text-[#483D8B] lowercase">Succeed.</span>
        </h2>
        <p className="text-lg md:text-xl text-[#8A8A93] max-w-2xl">
          We provide the capital, the global network, and the structuring to help top-tier founders build without boundaries.
        </p>
      </div>

      {/* Bento Grid Container */}
      <div className="w-full max-w-[1600px] relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          
          {/* Top Row: 2 Cards (Equal width in 6 cols = span 3 each) */}
          <div className="md:col-span-3 h-full">
            <BentoCard1 />
          </div>
          <div className="md:col-span-3 h-full">
            <BentoCard2 />
          </div>

          {/* Bottom Row: 3 Cards (Equal width in 6 cols = span 2 each) */}
          <div className="md:col-span-2 h-full">
            <BentoCard3 />
          </div>
          <div className="md:col-span-2 h-full">
            <BentoCard4 />
          </div>
          <div className="md:col-span-2 h-full">
            <BentoCard5 />
          </div>

        </div>
      </div>
    </section>
  );
}