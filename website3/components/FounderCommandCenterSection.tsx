import React from 'react';
import { Target, Users, Megaphone, Calculator, ArrowRight, Zap } from 'lucide-react';
import clsx from 'clsx';

const services = [
  {
    icon: Target,
    title: 'GTM & Distribution',
    description: 'We help you crack early distribution channels, open retail relationships, and refine your Go-To-Market motion before crucial inflection points.',
    color: 'from-blue-500/20 to-primary/20',
  },
  {
    icon: Users,
    title: 'Strategic Hiring',
    description: 'Tap into our network to secure the pivotal early hires—engineering leads, growth hackers, and early functional heads—who define the culture.',
    color: 'from-accent/40 to-accent-dark/40',
  },
  {
    icon: Calculator,
    title: 'Financial Scaling',
    description: 'From structuring SPVs seamlessly to CFO-level modeling and runway optimization, ensuring you’re built for scale, not survival.',
    color: 'from-emerald-500/20 to-success/20',
  },
  {
    icon: Megaphone,
    title: 'Brand Architecture',
    description: 'We help crystalize your narrative, ensuring your brand resonates powerfully with early adopters, future talent, and Tier 1 co-investors.',
    color: 'from-purple-500/20 to-[#7a93fe]/20',
  },
];

export default function FounderCommandCenterSection() {
  return (
    <section id="command-center" className="py-24 md:py-32 bg-[#0B1221] relative overflow-hidden text-white border-t border-white/5">
      
      {/* Dark Theme Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>
      
      {/* Hexagon Subtile pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
      ></div>

      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent font-inter text-sm font-semibold tracking-wide mb-6">
            <Zap className="w-4 h-4 text-primary animate-pulse" />
            Active Value Creation
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-geologica font-bold text-white mb-6 leading-tight tracking-[-0.02em]">
            The Founder <br className="hidden md:block"/> Command Center
          </h2>
          
          <p className="text-lg md:text-xl text-gray-400 font-inter leading-relaxed max-w-2xl mx-auto">
            Light-touch but high-impact operational support precisely when requested. 
            We provide the scaffolding for growth while you retain absolute control over execution.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative bg-[#12192A] rounded-[1.5rem] p-8 lg:p-10 border border-white/5 hover:border-white/10 transition-all duration-300 overflow-hidden text-left shadow-2xl"
            >
              {/* Card Hover Glow */}
              <div className={clsx(
                "absolute -right-20 -top-20 w-64 h-64 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-br",
                service.color
              )}></div>

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-white/10 transition-colors shadow-inner">
                  <service.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-2xl font-geologica font-bold text-white mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 font-inter leading-relaxed mb-8 text-[16px]">
                  {service.description}
                </p>

                {/* Conceptual Link/Action */}
                <div className="inline-flex items-center gap-2 text-sm font-inter font-medium text-accent hover:text-white transition-colors duration-300 cursor-pointer group/link mt-auto">
                  <span>Explore capabilities</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Bar */}
        <div className="mt-20 lg:mt-24 bg-gradient-to-r from-primary/10 via-primary/20 to-transparent w-full rounded-3xl p-8 lg:p-12 border border-primary/20 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-8 relative overflow-hidden">
          
          {/* Subtle accent line */}
          <div className="absolute top-0 left-0 w-2 h-full bg-primary" />

          <div className="max-w-xl z-10">
            <h3 className="text-2xl lg:text-3xl font-geologica font-bold text-white mb-3">
              Ready to execute your vision?
            </h3>
            <p className="text-gray-400 font-inter">
              Pitch us your idea and leverage our network to accelerate your journey from Discovery to Signal.
            </p>
          </div>
          
          <button className="flex-shrink-0 inline-flex items-center justify-center h-14 px-8 font-inter font-semibold text-[16px] bg-white text-[#0B1221] rounded-full transition-all duration-300 hover:bg-accent hover:shadow-[0_0_30px_rgba(250,235,215,0.3)] z-10 group">
            Access The Network
            <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

        </div>

      </div>
    </section>
  );
}