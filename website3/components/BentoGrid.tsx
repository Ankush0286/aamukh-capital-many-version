"use client";

import React from "react";

import BentoCard1 from "@/components/BentoCard1";
import BentoCard2 from "@/components/BentoCard2";
import BentoCard3 from "@/components/BentoCard3";
import BentoCard4 from "@/components/BentoCard4";
import BentoCard5 from "@/components/BentoCard5";
import BentoCard6 from "@/components/BentoCard6";
import BentoCard7 from "@/components/BentoCard7";

export default function BentoGrid() {
  return (
    <section className="relative w-full bg-background pt-16 pb-24 px-4 md:px-8 font-inter flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background decorations matching Aamukh brand context */}
      <div className="absolute top-[10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] rounded-full bg-accent/30 blur-[100px] pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <span className="text-primary font-inter font-semibold uppercase tracking-wider text-sm mb-4 block">Our Unique Value</span>
        <h2 className="text-3xl md:text-[40px] font-geologica font-semibold text-text-primary mb-4 leading-[1.35] tracking-tight text-balance">
          The Ecosystem Engine Behind Our Founders
        </h2>
        <p className="text-lg text-text-secondary font-inter leading-relaxed text-balance">
          We combine structured, belief-driven capital with light-touch operational firepower. No diluted returns, just strong partnerships engineered for scale.
        </p>
      </div>

      <div className="w-full max-w-[1082px] mx-auto grid grid-cols-1 md:grid-cols-6 gap-6 relative z-10">

        {/* --- ROW 1 (2 Cards) --- */}
        <div className="md:col-span-3">
          <BentoCard1 />
        </div>
        <div className="md:col-span-3">
          <BentoCard2 />
        </div>

        {/* --- ROW 2 (2 Cards) --- */}
        <div className="md:col-span-3">
          <BentoCard3 />
        </div>
        <div className="md:col-span-3">
          <BentoCard4 />
        </div>

        {/* --- ROW 3 (3 Cards) --- */}
        <div className="md:col-span-2">
          <BentoCard5 />
        </div>
        <div className="md:col-span-2">
          <BentoCard6 />
        </div>
        <div className="md:col-span-2">
          <BentoCard7 />
        </div>

      </div>
    </section>
  );
}