import React from 'react';
import { Target, Lightbulb, Users, Network, TrendingUp, Handshake } from 'lucide-react';
import clsx from 'clsx';

const edgeFeatures = [
  {
    icon: Users,
    title: 'Deep Founder Relationships',
    description: 'We don\'t wait for a pitch to meet founders. We embed ourselves in campuses and hubs early, building trust long before a cap table exists.',
  },
  {
    icon: Target,
    title: 'Unfair Advantage in Discovery',
    description: 'Our proprietary network zeroes in on the brightest minds—from IIT dorm rooms to specialized industry talent pools—giving us first-look access.',
  },
  {
    icon: Lightbulb,
    title: 'Operational Value Beyond Capital',
    description: 'Through our Founder Command Center, we offer targeted assistance in GTM strategy, hiring, branding, and opening retail channels.',
  },
  {
    icon: Network,
    title: 'Strong Advisory Network',
    description: 'Backed by mentors and LPs who have collectively seen 200+ deals, navigating both early-stage pitfalls and late-stage scaling challenges.',
  },
  {
    icon: TrendingUp,
    title: 'Institutional Grade Rigor',
    description: 'We bring structuring expertise, SPV agility, and LP flexibility to every transaction, ensuring seamless execution for all parties.',
  },
  {
    icon: Handshake,
    title: 'The "Conviction" Premium',
    description: 'We commit. When we write a check, we signal to the market that a thorough, belief-driven thesis supports the founders, often catalyzing subsequent funding.',
  },
];

export default function FlywheelEdgeSection() {
  return (
    <section id="our-edge" className="py-24 md:py-32 bg-background relative overflow-hidden border-t border-gray-100">
      
      {/* Background Subtle Gradient & Mesh */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background-secondary/50 to-transparent pointer-events-none" />
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-primary font-inter font-semibold uppercase tracking-wider text-sm mb-4 block animate-fade-in-up">Why We Win Deals</span>
          <h2 className="text-3xl md:text-[40px] font-geologica font-bold text-text-primary mb-6 leading-[1.35] tracking-tight animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            The Structure of <br className="hidden md:block"/> <span className="bg-gradient-to-r from-primary to-[#7a93fe] bg-clip-text text-transparent">Belief-Driven Capital</span>
          </h2>
          <p className="text-lg text-text-secondary font-inter leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            Capital alone is a commodity. Our competitive advantage lies in our structured approach to identifying, supporting, and scaling conviction.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {edgeFeatures.map((feature, index) => (
            <div 
              key={index}
              className={clsx(
                "group relative p-8 bg-white rounded-[1rem] border border-gray-100 shadow-glass transition-all duration-300 hover:shadow-premium hover:-translate-y-1 overflow-hidden",
                "animate-fade-in-up"
              )}
              style={{ animationDelay: `${300 + (index * 100)}ms` }}
            >
              {/* Subtle hover background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-background-secondary flex items-center justify-center mb-6 group-hover:bg-accent/40 transition-colors duration-300">
                  <feature.icon className="w-7 h-7 text-primary group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl font-geologica font-bold text-text-primary mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-[15px] font-inter text-text-secondary leading-relaxed group-hover:text-text-primary/80 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>

              {/* Decorative Corner Element */}
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-10 transition-all duration-500 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 pointer-events-none">
                 <feature.icon className="w-24 h-24 text-primary" strokeWidth={1} />
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Section: The "Command Center" Teaser */}
        <div className="mt-20 bg-background-secondary rounded-3xl p-8 md:p-12 lg:p-16 border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-10 animate-fade-in-up" style={{ animationDelay: '800ms' }}>
           <div className="md:w-2/3">
             <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full border border-gray-100 text-xs font-inter font-semibold text-text-muted mb-4 shadow-sm uppercase tracking-widest">
                Support Infrastructure 
             </div>
             <h3 className="text-2xl md:text-3xl font-geologica font-bold text-text-primary mb-4 leading-tight">
                The Founder Command Center
             </h3>
             <p className="text-base md:text-lg text-text-secondary font-inter leading-relaxed max-w-2xl">
                A dedicated resource hub designed specifically for our portfolio. We don't just write checks; we active operational levers. 
                Whether you need a critical technical hire, a precise GTM strategy iteration, a CFO-level financial model sanity check, or brand architecture refinement, the Command Center delivers.
             </p>
           </div>
           
           <div className="md:w-1/3 flex flex-col items-center justify-center shrink-0">
              <div className="relative w-40 h-40 group cursor-pointer">
                 {/* Animated Pulse Rings */}
                 <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                 <div className="absolute inset-0 rounded-full border border-accent animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite_1s]"></div>
                 
                 <div className="absolute inset-2 bg-white rounded-full shadow-lg border border-gray-50 flex items-center justify-center z-10 group-hover:scale-105 transition-transform duration-300">
                    <Target className="w-12 h-12 text-primary group-hover:animate-pulse" strokeWidth={1.5} />
                 </div>
              </div>
           </div>
        </div>

      </div>
    </section>
  );
}