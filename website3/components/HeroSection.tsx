import React from 'react';
import { ArrowRight, ChevronRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative w-full bg-background overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32">
      {/* Background ambient glow - utilizing primary and accent colors */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-5%] w-[40%] h-[40%] rounded-full bg-accent/40 blur-[100px] pointer-events-none" />

      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/40 border border-accent-dark/30 animate-fade-in-up" style={{ animationDelay: '0ms' }}>
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-geologica text-sm font-medium text-text-primary tracking-wide">
              The 1% Angel Collective
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-8 text-4xl md:text-6xl lg:text-[68px] font-geologica font-semibold leading-[1.15] tracking-tight text-text-primary max-w-4xl animate-fade-in-up text-balance" style={{ animationDelay: '150ms' }}>
            First Believers in India's Next Generation of <span className="text-primary italic pr-2">Global</span> Founders.
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg md:text-xl text-text-secondary font-inter leading-relaxed max-w-2xl animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            A sector-agnostic, conviction-driven investment collective. We provide structured, belief-driven capital at inception and inflection points—without the FOMO or diluted returns.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up w-full sm:w-auto" style={{ animationDelay: '450ms' }}>
            <button className="flex items-center justify-center h-12 px-8 font-inter font-medium text-[16px] bg-primary text-white rounded-full transition-all duration-300 hover:opacity-90 hover:shadow-premium hover:-translate-y-0.5 w-full sm:w-auto overflow-hidden group relative">
              <span className="relative z-10 flex items-center gap-2">
                Pitch Your Vision
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
            </button>
            <button className="flex items-center justify-center h-12 px-8 font-inter font-medium text-[16px] bg-transparent text-text-primary border border-gray-200 rounded-full transition-all duration-300 hover:bg-background-secondary hover:border-gray-300 w-full sm:w-auto group">
              Explore Our Portfolio
              <ChevronRight className="w-4 h-4 ml-1 opacity-50 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
            </button>
          </div>
        </div>

        {/* Hero Image / 3D Asset */}
        <div className="mt-20 flex justify-center w-full animate-fade-in-up" style={{ animationDelay: '600ms' }}>
          <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(76,107,232,0.15)] border border-white/50 bg-white/50 backdrop-blur-sm group">
            {/* Image Overlay for Gradient Blend */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent z-10 pointer-events-none"></div>
            
            <img 
              src="https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/348d6027-5471-44e9-933b-77af8e948711.webp" 
              alt="Aamukh Capital - Growth and Vision" 
              className="w-full h-auto object-cover transform transition-transform duration-[2s] group-hover:scale-[1.02]"
              loading="eager"
            />
            
            {/* Play/Watch Video Floating Button Context (Optional conceptual anchor) */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-gray-100 cursor-pointer hover:bg-white transition-colors duration-300 group/btn hover:scale-105">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shadow-inner">
                <Play className="w-4 h-4 text-primary ml-0.5" fill="currentColor" />
              </div>
              <span className="font-geologica text-sm font-semibold text-text-primary">Our Investment Thesis</span>
            </div>
          </div>
        </div>

        {/* Brand/Social Proof Strip */}
        <div className="mt-16 border-t border-gray-100 pt-10 flex flex-col items-center animate-fade-in-up" style={{ animationDelay: '750ms' }}>
          <p className="text-sm font-medium text-text-muted mb-6 tracking-wide uppercase">Backed by networks spanning</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Placeholder typographic logos for institutions */}
            <h3 className="font-geologica text-xl font-bold text-text-primary">IITs</h3>
            <h3 className="font-geologica text-xl font-bold text-text-primary">BITS Pilani</h3>
            <h3 className="font-geologica text-xl font-bold text-text-primary">ISB</h3>
            <h3 className="font-geologica text-xl font-bold text-text-primary">Global Campuses</h3>
          </div>
        </div>

      </div>
    </section>
  );
}