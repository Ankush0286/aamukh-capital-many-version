import React, { useState } from 'react';
import { ArrowRight, BrainCircuit, Users, Activity, ShieldAlert } from 'lucide-react';
import clsx from 'clsx';

const philosophies = [
  {
    id: 'founders-first',
    title: 'Founders First',
    icon: Users,
    shortDesc: 'Ideas Evolve. Founders Endure.',
    content: "We don't just invest in a pitch deck; we invest in the grit, adaptability, and vision of the founder. When product pivots happen—and they will—it's the founder's resilience that dictates the outcome. We prioritize backing exceptional people over perfect plans.",
  },
  {
    id: 'conviction-driven',
    title: 'Conviction Driven',
    icon: BrainCircuit,
    shortDesc: 'Early & Decisive Capital',
    content: "The traditional investing model is often plagued by FOMO, leading to delayed decisions and crowded rounds. We bypass the noise. We build deep relationships early to develop independent conviction, allowing us to deploy capital swiftly when the signal is clear—long before the herd arrives.",
  },
  {
    id: 'light-touch',
    title: 'Light-Touch Support',
    icon: Activity,
    shortDesc: 'Value Beyond Capital',
    content: "We believe in empowering, not meddling. Our operational support is 'light-touch' but high-impact. Through our Founder Command Center, we plug gaps in GTM, hiring, and branding precisely when requested, avoiding the heavy-handed oversight that slows agile teams down.",
  },
  {
    id: 'skin-in-game',
    title: 'Skin in the Game',
    icon: ShieldAlert,
    shortDesc: 'Aligned Incentives',
    content: "Unlike fee-driven models that prioritize AUM over returns, we put our money where our mouth is. With up to 20% participation in discovery deals and 10% in signal deals, our success is intrinsically linked to the success of our founders and LPs. No diluted returns, just structured belief.",
  },
];

export default function CorePhilosophySection() {
  const [activeTab, setActiveTab] = useState(philosophies[0].id);

  const activeContent = philosophies.find(p => p.id === activeTab);

  return (
    <section id="philosophy" className="py-24 md:py-32 bg-background relative border-t border-gray-100">
      
      {/* Background Subtle Gradient */}
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-background-secondary/50 to-transparent pointer-events-none" />

      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Content */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="text-primary font-inter font-semibold uppercase tracking-wider text-sm mb-4 block">The Aamukh Way</span>
          <h2 className="text-3xl md:text-[40px] font-geologica font-semibold text-text-primary mb-6 leading-[1.35] tracking-tight">
            Fixing the Broken Model of <br className="hidden md:block"/> Traditional Investing
          </h2>
          <p className="text-lg text-text-secondary font-inter leading-relaxed">
            Eliminating fee-driven motives, delayed FOMO execution, and misaligned incentives to bring structured, belief-driven capital exactly when it's needed.
          </p>
        </div>

        {/* Interactive Interactive Tabs & Content Container */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch bg-background-secondary/30 rounded-3xl p-6 md:p-10 border border-gray-100 shadow-sm">
          
          {/* Visual/Content Panel (Left Side on Desktop) */}
          <div className="lg:w-3/5 order-2 lg:order-1 flex flex-col justify-center">
            
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-glass border border-gray-100 transition-all duration-500 min-h-[400px] flex flex-col relative overflow-hidden">
              
              {/* Decorative Accent Pattern in corner */}
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-accent/20 rounded-full blur-[40px] pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-primary/10 rounded-full blur-[40px] pointer-events-none" />

              <div className="relative z-10">
                {activeContent && (
                  <div key={activeContent.id} className="animate-fade-in-up">
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-8 shadow-sm">
                      <activeContent.icon className="w-6 h-6 text-primary" />
                    </div>
                    
                    <h3 className="text-3xl md:text-4xl font-geologica font-bold text-text-primary mb-4 tracking-tight">
                      {activeContent.title}
                    </h3>
                    
                    <p className="text-xl text-primary/80 font-inter font-medium mb-6">
                      {activeContent.shortDesc}
                    </p>
                    
                    <p className="text-lg text-text-secondary font-inter leading-relaxed mt-4 border-l-2 border-primary/20 pl-6 py-2">
                       {activeContent.content}
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Vertical Tabs (Right Side on Desktop) */}
          <div className="lg:w-2/5 order-1 lg:order-2 flex flex-col gap-4">
            <h4 className="text-sm font-inter text-text-muted uppercase tracking-wider mb-2 px-4">Core Principles</h4>
            
            <div className="flex flex-col gap-3 relative">
               {/* Vertical progress line for desktop */}
              <div className="hidden lg:block absolute left-4 top-4 bottom-4 w-0.5 bg-gray-200 -z-10 rounded-full overflow-hidden">
                 <div className="w-full bg-primary transition-all duration-500 ease-out" style={{ 
                    height: '25%', 
                    transform: `translateY(${philosophies.findIndex(p => p.id === activeTab) * 100}%)` 
                 }}></div>
              </div>

              {philosophies.map((item, index) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={clsx(
                      "group flex flex-col text-left py-4 px-6 md:px-8 transition-all duration-300 rounded-xl relative overflow-hidden",
                      isActive 
                        ? "bg-white shadow-md border border-gray-100 translate-x-0 lg:-translate-x-2" 
                        : "hover:bg-gray-50 bg-transparent border border-transparent"
                    )}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-4">
                         
                         {/* Mobile active indicator */}
                        <div className={clsx(
                           "lg:hidden w-1.5 rounded-full transition-all duration-300 bg-primary h-0",
                           isActive ? "h-6 opacity-100" : "h-0 opacity-0"
                        )}></div>

                        <span className={clsx(
                          "font-geologica text-lg md:text-xl font-medium transition-colors duration-300",
                          isActive ? "text-primary" : "text-text-primary group-hover:text-primary/70"
                        )}>
                          {String(index + 1).padStart(2, '0')}. {item.title}
                        </span>
                      </div>
                      
                      <ArrowRight className={clsx(
                        "w-5 h-5 transition-all duration-300",
                        isActive ? "text-primary opacity-100 translate-x-0" : "text-text-muted opacity-0 -translate-x-4 group-hover:opacity-50 group-hover:-translate-x-2"
                      )} />
                    </div>

                    {/* Subtle active state description on mobile/tab view */}
                    <div className={clsx(
                       "mt-2 text-sm text-text-secondary font-inter transition-all duration-300 hidden md:block",
                       isActive ? "opacity-100 h-auto" : "opacity-0 h-0 overflow-hidden"
                    )}>
                       {item.shortDesc}
                    </div>

                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}