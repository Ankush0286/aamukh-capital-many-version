import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, ExternalLink, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';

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
    name: 'Tennis Premier League (TPL)',
    logo: 'TPL',
    category: 'Signal Series',
    type: 'SportsTech & Media',
    description: 'Revolutionizing sports IP creation in India. TPL operates at the intersection of media, franchise sports, and grassroots engagement, scaling a proven model with institutional backing.',
    highlights: ['Proven PMF', 'Scalable franchise model', 'Secured major brand partnerships'],
    status: 'Growth Phase',
  },
  // Add more conceptual portfolio companies here if needed
];

export default function PipelineShowcaseSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === portfolio.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? portfolio.length - 1 : prev - 1));
  };

  const currentCompany = portfolio[currentIndex];

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-background relative border-t border-gray-100 overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-accent/20 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Content */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl">
            <span className="text-primary font-inter font-semibold uppercase tracking-wider text-sm mb-4 block">Our Portfolio</span>
            <h2 className="text-3xl md:text-5xl font-geologica font-bold text-text-primary mb-6 leading-tight">
              Executing The <span className="bg-gradient-to-r from-primary to-[#7a93fe] bg-clip-text text-transparent">Flywheel</span>
            </h2>
            <p className="text-lg text-text-secondary font-inter leading-relaxed">
              We invest across sectors, looking for conviction where others see risk. From D2C upstarts to established sports IPs, these are the founders we back.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex gap-4 shrink-0">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-background-secondary hover:border-gray-300 transition-all duration-300 group shadow-sm"
              aria-label="Previous portfolio company"
            >
              <ChevronLeft className="w-5 h-5 text-text-primary group-hover:scale-110 transition-transform" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-200 bg-white hover:bg-background-secondary hover:border-gray-300 transition-all duration-300 group shadow-sm"
              aria-label="Next portfolio company"
            >
              <ChevronRight className="w-5 h-5 text-text-primary group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        {/* Showcase Area */}
        <div className="bg-white rounded-[2rem] p-4 lg:p-6 border border-gray-100 shadow-glass min-h-[500px] flex items-center overflow-hidden relative">
          
          {/* Transition wrapper */}
          <div className="w-full flex-grow relative overflow-hidden flex" style={{ minHeight: 'inherit' }}>
            
            {portfolio.map((company, index) => {
              const isActive = index === currentIndex;
              
              return (
                <div 
                  key={company.id}
                  className={clsx(
                    "absolute inset-0 w-full h-full flex flex-col md:flex-row gap-8 lg:gap-16 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] p-4 lg:p-10",
                    isActive ? "opacity-100 translate-x-0 z-10" : "opacity-0 translate-x-24 -z-10"
                  )}
                  style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                >
                  
                  {/* Left Side: Brand Visual */}
                  <div className="w-full md:w-2/5 flex flex-col justify-between bg-gradient-to-br from-background-secondary to-gray-50 rounded-2xl p-8 lg:p-12 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/50 to-transparent"></div>
                    
                    <div className="relative z-10 mb-8 inline-flex items-center gap-2 px-3 py-1 bg-white border border-gray-100 text-xs font-inter font-bold text-primary rounded-full uppercase tracking-wider shadow-sm">
                      {company.category}
                    </div>

                    <div className="flex-grow flex items-center justify-center relative z-10 my-10">
                       {/* Conceptual Logo Placeholder */}
                       <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-gray-50 group-hover:scale-105 transition-transform duration-500">
                          <span className="font-geologica font-bold text-4xl md:text-5xl text-text-primary tracking-tighter">
                             {company.logo}
                          </span>
                       </div>
                    </div>

                    <div className="relative z-10">
                      <p className="text-sm font-inter text-text-muted uppercase tracking-widest">{company.type}</p>
                      <h3 className="text-2xl md:text-3xl font-geologica font-bold text-text-primary mt-2">
                        {company.name}
                      </h3>
                    </div>
                  </div>

                  {/* Right Side: Details */}
                  <div className="w-full md:w-3/5 flex flex-col justify-center py-4 lg:py-8">
                    
                    <div className="flex items-center gap-4 mb-8">
                       <span className="inline-flex items-center px-3 py-1 bg-accent/30 text-accent-dark font-inter font-semibold text-sm rounded-md border border-accent">
                          {company.status}
                       </span>
                    </div>

                    <p className="text-lg md:text-xl text-text-secondary font-inter leading-relaxed mb-10 max-w-xl">
                      {company.description}
                    </p>

                    <div className="mb-10 lg:mb-12">
                      <h4 className="text-sm font-geologica font-bold text-text-primary mb-4 uppercase tracking-wider">Traction & Highlights</h4>
                      <ul className="grid gap-3">
                        {company.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-success/80 flex-shrink-0" />
                            <span className="font-inter text-text-primary font-medium">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto">
                      <button className="flex items-center gap-2 font-inter font-semibold text-primary hover:text-primary-dark transition-colors group">
                        View Complete Case Study
                        <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {portfolio.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={clsx(
                "w-2 h-2 rounded-full transition-all duration-300",
                currentIndex === idx ? "bg-primary w-6" : "bg-gray-300 hover:bg-gray-400"
              )}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}