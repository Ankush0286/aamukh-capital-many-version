import React, { useState } from 'react';
import { Network, LineChart, Target, Building, Sparkles, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

const tabs = [
  {
    id: 'discovery',
    title: 'Discovery Program',
    icon: Network,
    subtitle: 'The Insight Stage',
    description: 'We back student and idea-stage founders from top-tier campuses with minimal dilution, securing long-term rights to fuel their evolution.',
    details: [
      '₹5L – ₹25L Investment Size',
      'Extremely Low Dilution',
      'Targeting IITs, BITS, ISB, Global Campuses',
      'Support: Office Hours, GTM Strategy, Network Access',
    ],
    highlight: 'Up to 20% Skin in the Game',
  },
  {
    id: 'signal',
    title: 'Signal Series',
    icon: LineChart,
    subtitle: 'The Scale Stage',
    description: 'We lead conviction, not rounds. We write substantial checks at critical inflection points once PMF and traction are undeniable.',
    details: [
      '₹1Cr – ₹10Cr Investment Size',
      'Growth Stage (Pre-A to Series B)',
      'Focus on PMF, Traction, and Brand Momentum',
      'Co-investing with Tier 1 Funds',
    ],
    highlight: 'Up to 10% Skin in the Game',
  },
];

export default function DualModelTabsSection() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const activeContent = tabs.find(t => t.id === activeTab);

  return (
    <section id="dual-model" className="py-24 md:py-32 bg-background-secondary relative overflow-hidden text-center sm:text-left">
      
      {/* Background Decor */}
      <div className="absolute inset-0 bg-mesh-pattern opacity-[0.15] mix-blend-multiply pointer-events-none" />
      
      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center sm:text-left mb-16 max-w-2xl">
          <span className="text-primary font-inter font-semibold uppercase tracking-wider text-sm mb-4 block">The Aamukh Flywheel</span>
          <h2 className="text-3xl md:text-5xl font-geologica font-bold text-text-primary mb-6 leading-tight">
            Discovery feeds Signal. <br className="hidden md:block"/>
            <span className="text-primary italic">Signal scales Discovery.</span>
          </h2>
          <p className="text-lg text-text-secondary font-inter leading-relaxed">
            Our dual-model approach ensures we capture value at the genesis of an idea and amplify it when the trajectory is proven. We don’t just observe the ecosystem; we cultivate it.
          </p>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-glass border border-gray-100 flex flex-col xl:flex-row">
          
          {/* Visual Area */}
          <div className="xl:w-1/2 relative bg-gray-50 flex flex-col justify-center overflow-hidden min-h-[400px]">
            <img 
              src="https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/4be0eb1a-2f36-4fe2-b392-681abe0d06c4.webp" 
              alt="Aamukh Dual Model Transition" 
              className="absolute inset-0 w-full h-full object-cover sm:object-contain xl:object-cover scale-100 transition-transform duration-1000 ease-out"
              style={{
                transform: activeTab === 'discovery' ? 'scale(1.02) translateX(-2%)' : 'scale(1.02) translateX(2%)'
              }}
            />
            {/* Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-transparent to-white/10 xl:bg-gradient-to-t xl:from-transparent xl:to-black/5 mix-blend-overlay"></div>
          </div>

          {/* Interactive Content Panel */}
          <div className="xl:w-1/2 flex flex-col p-8 md:p-12 lg:p-16 relative">
            
            {/* Tab Controls */}
            <div className="flex bg-gray-100 p-1 rounded-2xl mb-12 relative z-20 overflow-hidden shadow-inner">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={clsx(
                      "flex-1 flex flex-col sm:flex-row items-center justify-center gap-3 py-4 sm:py-3 px-4 rounded-xl font-geologica font-semibold text-sm sm:text-base transition-all duration-300 relative z-10",
                      isActive ? "text-primary bg-white shadow-sm" : "text-text-muted hover:text-text-primary hover:bg-white/50"
                    )}
                  >
                    <tab.icon className={clsx("w-5 h-5 transition-colors", isActive ? "text-primary" : "text-text-muted opacity-70")} />
                    {tab.title}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Content */}
            <div className="relative min-h-[350px]">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <div 
                    key={tab.id} 
                    className={clsx(
                      "absolute inset-0 transition-all duration-500 ease-in-out flex flex-col text-left",
                      isActive ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-8 pointer-events-none"
                    )}
                  >
                    <div className="inline-flex items-center gap-2 mb-4 bg-accent/30 text-accent-dark font-inter font-semibold text-xs py-1 px-3 rounded-full w-min whitespace-nowrap border border-accent/50">
                      <Sparkles className="w-3.5 h-3.5" />
                      {tab.subtitle}
                    </div>
                    
                    <h3 className="text-3xl font-geologica font-bold text-text-primary mb-4">
                      {tab.title}
                    </h3>
                    
                    <p className="text-text-secondary font-inter leading-relaxed mb-8 text-[15px] sm:text-[16px]">
                      {tab.description}
                    </p>

                    <ul className="space-y-4 mb-8">
                      {tab.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="font-inter text-text-primary font-medium">{detail}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto bg-primary/5 border border-primary/10 rounded-xl p-4 sm:p-5 flex items-center justify-between group overflow-hidden relative">
                       <div className="absolute inset-0 bg-primary/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out z-0"></div>
                       <div className="relative z-10">
                          <span className="block text-xs font-inter text-text-secondary uppercase tracking-wider mb-1">Fund Structure</span>
                          <span className="block font-geologica font-bold text-text-primary text-lg sm:text-xl">
                            {tab.highlight}
                          </span>
                       </div>
                    </div>
                    
                    {/* Thematic quote for Signal mode */}
                    {activeTab === 'signal' && (
                        <div className="mt-6 pl-4 border-l-2 border-primary/30 py-1">
                          <p className="font-geologica italic text-text-secondary text-sm sm:text-base font-medium">
                             "We don't lead rounds—<br className="sm:hidden" /><span className="text-text-primary">we lead conviction.</span>"
                          </p>
                        </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}