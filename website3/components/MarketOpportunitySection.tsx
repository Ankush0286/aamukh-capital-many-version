import React from 'react';
import { Rocket, ShieldCheck, TrendingUp, Globe } from 'lucide-react';

export default function MarketOpportunitySection() {
  const stats = [
    { value: "100K+", label: "Startups in India", icon: Rocket },
    { value: "100+", label: "Unicorns Born", icon: TrendingUp },
    { value: "$340B+", label: "Ecosystem Valuation", icon: ShieldCheck },
    { value: "72", label: "Indian-origin unicorns in US", icon: Globe },
  ];

  return (
    <section id="opportunity" className="py-24 md:py-32 bg-background-secondary relative overflow-hidden">
      
      {/* Decorative Blur Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/30 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/2"></div>

      <div className="max-w-[1082px] mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-primary font-inter font-semibold uppercase tracking-wider text-sm mb-4 block animate-fade-in-up">The India Startup Opportunity</span>
          <h2 className="text-3xl md:text-5xl font-geologica font-bold text-text-primary mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            From IT Services to <br className="hidden md:block"/> <span className="bg-gradient-to-r from-primary to-[#7a93fe] bg-clip-text text-transparent">IP Creation</span>
          </h2>
          <p className="text-lg text-text-secondary font-inter leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            We are witnessing a structural shift. India is no longer just the back office of the world; it is the innovation engine. The rise of D2C, Creator Economy, Deeptech, and Bharat-tech represents unprecedented scale.
          </p>
        </div>

        {/* Big Numbers Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[1rem] p-6 md:p-8 flex flex-col items-start shadow-glass hover:shadow-premium transition-shadow duration-300 animate-fade-in-up border border-gray-100/50 relative overflow-hidden group"
              style={{ animationDelay: `${300 + (index * 100)}ms` }}
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 translate-x-4 -translate-y-4 group-hover:opacity-10 transition-opacity duration-500">
                <stat.icon className="w-24 h-24" />
              </div>
              <div className="w-10 h-10 rounded-full bg-accent/50 flex items-center justify-center mb-6 text-primary">
                <stat.icon className="w-5 h-5" />
              </div>
              <h3 className="text-3xl md:text-4xl lg:text-[3.75rem] font-geologica font-semibold text-text-primary tracking-[-0.03em] mb-2 leading-none">
                {stat.value}
              </h3>
              <p className="text-sm md:text-base text-text-secondary font-inter font-medium mt-auto w-full border-t border-gray-50 pt-4 group-hover:border-primary/20 transition-colors">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Global Context Block - Deep Dive */}
        <div className="mt-16 bg-white rounded-2xl overflow-hidden shadow-glass border border-gray-100 flex flex-col md:flex-row items-center animate-fade-in-up group" style={{ animationDelay: '700ms' }}>
          
          <div className="w-full md:w-1/2 h-64 md:h-auto self-stretch relative">
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img 
              src="https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/8101f13c-93b8-4d8d-a5a5-35830e4a2203.webp" 
              alt="Exponential Growth Data Visualization" 
              className="w-full h-full object-cover origin-left scale-105 group-hover:scale-100 transition-transform duration-[2s] ease-out"
            />
            {/* Overlay Gradient for seamless blend on mobile */}
            <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-transparent to-white z-10"></div>
          </div>

          <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 relative z-20 bg-white">
            <h3 className="text-2xl md:text-3xl font-geologica font-bold text-text-primary mb-4">
              Fueling Global Entrepreneurship
            </h3>
            <p className="text-text-secondary font-inter mb-6 leading-relaxed">
              The talent density originating from institutions like IITs and BITS doesn't just build for India; they build for the world. We are uniquely positioned to bridge early-stage conviction with global scale capital, identifying cross-border opportunities before they become obvious.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                <span className="text-sm font-inter text-text-primary font-medium">Spotting inflection points early.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                <span className="text-sm font-inter text-text-primary font-medium">Navigating from Bharat-tech nuances to Global SaaS scale.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}