'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, ArrowUpRight } from 'lucide-react';

const portfolio = [
  {
    id: 'gudgudi',
    name: 'Gudgudi',
    logo: 'G.',
    category: 'Discovery Program',
    type: 'D2C / Lifestyle',
    description: 'A next-generation D2C brand capturing the evolving consumer sentiment in Bharat. Leveraging deep community integration and high-velocity product drops to establish a cult following pre-launch.',
    highlights: ['Community-first approach', 'Rapid prototyping', 'Strong early traction metrics'],
    status: 'Seed Stage',
  },
  {
    id: 'tpl',
    name: 'Tennis Premier League',
    logo: 'TPL',
    category: 'Signal Series',
    type: 'SportsTech & Media',
    description: 'Revolutionizing sports IP creation in India. TPL operates at the intersection of media, franchise sports, and grassroots engagement, scaling a proven model with institutional backing.',
    highlights: ['Proven PMF', 'Scalable franchise model', 'Secured major brand partnerships'],
    status: 'Growth Phase',
  },
];

export default function PipelineShowcaseSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === portfolio.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? portfolio.length - 1 : prev - 1));
  };

  return (
    <section id="portfolio" className="w-full bg-snow py-[10rem] px-6 lg:px-10 flex flex-col items-center border-t border-border/50 overflow-hidden relative selection:bg-brand selection:text-white">
      
      {/* Background Decor */}
      <div className="absolute top-[10%] right-[-5%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-brand/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[-5%] w-[30vw] h-[30vw] max-w-[500px] max-h-[500px] bg-brand-300/5 blur-[100px] rounded-full pointer-events-none z-0" />

      <div className="max-w-[100rem] w-full mx-auto flex flex-col items-center gap-16 md:gap-20 z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full gap-8 border-b border-border pb-12">
          
          <div className="flex flex-col items-start gap-6 max-w-3xl">
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white border border-border shadow-sm">
              <span className="font-mono text-xs font-semibold tracking-widest text-brand uppercase">
                Our Portfolio
              </span>
            </div>
            
            <h2 className="font-geom font-medium text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-[-0.04em] text-text-primary">
              Executing The <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-300">
                Flywheel.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-8">
            <p className="font-geom text-lg md:text-xl text-text-secondary leading-relaxed max-w-md md:text-right">
              We invest across sectors, looking for conviction where others see risk. From D2C upstarts to established sports IPs, these are the founders we back.
            </p>
            
            {/* Navigation Controls */}
            <div className="flex gap-3">
              <button 
                onClick={prevSlide}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-border bg-white hover:bg-background-secondary hover:border-brand/50 text-text-primary hover:text-brand transition-all duration-300 group shadow-sm active:scale-95"
                aria-label="Previous portfolio company"
              >
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <button 
                onClick={nextSlide}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-border bg-white hover:bg-background-secondary hover:border-brand/50 text-text-primary hover:text-brand transition-all duration-300 group shadow-sm active:scale-95"
                aria-label="Next portfolio company"
              >
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>

        {/* Showcase Area */}
        <div className="w-full bg-white rounded-card md:rounded-[2rem] p-6 lg:p-8 border border-border/80 shadow-sm min-h-[550px] flex items-center overflow-hidden relative group">
          
          <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply pointer-events-none"
               style={{ backgroundImage: 'radial-gradient(#4C6BE8 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

          {/* Transition wrapper */}
          <div className="w-full h-full flex-grow relative overflow-hidden flex min-h-[500px]">
            
            {portfolio.map((company, index) => {
              const isActive = index === currentIndex;
              
              return (
                <div 
                  key={company.id}
                  className={`absolute inset-0 w-full h-full flex flex-col lg:flex-row gap-8 lg:gap-16 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]
                    ${isActive ? "opacity-100 translate-x-0 z-10" : "opacity-0 translate-x-12 -z-10"}
                  `}
                  style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                >
                  
                  {/* Left Side: Brand Visual */}
                  <div className="w-full lg:w-[45%] flex flex-col justify-between bg-background-secondary border border-border/50 rounded-2xl p-8 lg:p-10 relative overflow-hidden">
                    <div className="absolute top-[-50px] left-[-50px] w-48 h-48 bg-brand/5 blur-[40px] rounded-full pointer-events-none" />
                    
                    {/* Tags */}
                    <div className="relative z-10 flex gap-3 mb-8">
                      <span className="font-mono text-[10px] font-bold text-brand uppercase tracking-widest bg-brand/5 px-3 py-1.5 rounded-full border border-brand/10 shadow-sm">
                        {company.category}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-text-primary uppercase tracking-widest bg-white px-3 py-1.5 rounded-full border border-border shadow-sm">
                        {company.status}
                      </span>
                    </div>

                    <div className="flex-grow flex items-center justify-center relative z-10 my-8">
                       {/* Conceptual Logo Placeholder */}
                       <div className="w-32 h-32 md:w-40 md:h-40 rounded-[2rem] bg-white shadow-md flex items-center justify-center border border-border/60 transition-transform duration-700 hover:scale-105 hover:shadow-lg hover:border-brand/30">
                          <span className="font-geom font-bold text-4xl md:text-5xl text-text-primary tracking-tighter">
                             {company.logo}
                          </span>
                       </div>
                    </div>

                    <div className="relative z-10 mt-auto">
                      <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2">
                        {company.type}
                      </p>
                      <h3 className="font-geom text-3xl md:text-4xl font-medium text-text-primary tracking-[-0.02em]">
                        {company.name}
                      </h3>
                    </div>
                  </div>

                  {/* Right Side: Details */}
                  <div className="w-full lg:w-[55%] flex flex-col justify-center py-4 lg:py-8 pr-4">
                    
                    <p className="font-geom text-lg md:text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl border-b border-border/60 pb-10">
                      {company.description}
                    </p>

                    <div className="mb-12">
                      <h4 className="font-mono text-xs font-semibold tracking-widest text-brand uppercase mb-6">
                        Traction & Execution
                      </h4>
                      <ul className="grid gap-4">
                        {company.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-4">
                            <CheckCircle className="w-5 h-5 text-brand shrink-0 mt-0.5" strokeWidth={2} />
                            <span className="font-geom text-[1.05rem] text-text-primary font-medium">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto">
                      <a href={`#case-study-${company.id}`} className="inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-wider text-brand hover:text-brand-600 transition-colors group">
                        View Complete Case Study
                        <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center gap-3 mt-4">
          {portfolio.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
                currentIndex === idx ? "bg-brand w-8 shadow-sm shadow-brand/40" : "bg-border w-4 hover:bg-border/80"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}