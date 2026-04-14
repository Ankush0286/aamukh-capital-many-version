import React, { useState } from 'react';
import { Lock, FileSignature, Wallet, Scale, ArrowRight, ShieldCheck, PieChart } from 'lucide-react';
import clsx from 'clsx';

const fundDetails = [
  {
    id: 'spv',
    icon: Lock,
    title: 'SPV Structuring',
    description: 'We utilize isolated Special Purpose Vehicles (SPVs) for each investment, ensuring clean cap tables for founders and precise risk allocation for LPs.',
  },
  {
    id: 'allocation',
    icon: PieChart,
    title: 'Clear Allocation Strategy',
    description: 'Capital is systematically segmented between high-upside early Discovery bets and momentum-driven Signal Series follow-ons.',
  },
  {
    id: 'flexibility',
    icon: Wallet,
    title: 'Flexible LP Participation',
    description: 'LPs maintain control over their exposure with opt-in mechanics on a deal-by-deal basis, breaking away from rigid traditional fund lock-ups.',
  },
  {
    id: 'compliance',
    icon: Scale,
    title: 'Institutional Grade Compliance',
    description: 'Rigorous KYC, AML, and regulatory adherence ensure that every vehicle meets premium institutional standards from inception to exit.',
  },
];

export default function FundStructureSection() {
  const [hoveredDetail, setHoveredDetail] = useState<string | null>(null);

  return (
    <section id="fund-structure" className="py-24 md:py-32 bg-background relative overflow-hidden text-center sm:text-left">
      
      {/* Decorative Background Elements */}
      <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-background-secondary/80 to-transparent pointer-events-none" />
      <div className="absolute -left-[200px] top-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[150px] pointer-events-none -translate-y-1/2"></div>
      
      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/30 text-accent-dark border border-accent rounded-full font-inter text-sm font-semibold tracking-wide mb-6">
            <ShieldCheck className="w-4 h-4 text-primary" />
            Institutional Rigor
          </div>
          
          <h2 className="text-3xl md:text-5xl lg:text-[54px] font-geologica font-bold text-text-primary mb-6 leading-tight tracking-[-0.02em]">
            Transparent, Aligned, <br className="hidden md:block"/> and <span className="bg-gradient-to-r from-primary to-[#7a93fe] bg-clip-text text-transparent">Agile</span>
          </h2>
          
          <p className="text-lg md:text-xl text-text-secondary font-inter leading-relaxed max-w-2xl mx-auto">
            Traditional venture structures often misalign incentives. We provide a modern architecture built on SPVs, offering flexibility, skin in the game, and complete transparency.
          </p>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
          
          {/* Left Side: Skin in the Game Visual */}
          <div className="w-full lg:w-[45%] bg-background-secondary/50 rounded-[2rem] p-8 md:p-12 border border-gray-100 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
             
             <div className="absolute inset-0 bg-mesh-pattern opacity-10 mix-blend-multiply pointer-events-none" />
             
             {/* Centerpiece Visual */}
             <div className="relative z-10 w-full max-w-sm aspect-square bg-white rounded-full shadow-glass flex flex-col items-center justify-center p-8 border border-primary/10">
                
                {/* Decorative Rings */}
                <div className="absolute inset-4 rounded-full border border-gray-100 border-dashed animate-[spin_60s_linear_infinite]" />
                <div className="absolute inset-8 rounded-full border-2 border-accent border-r-transparent animate-[spin_40s_linear_infinite_reverse]" />
                
                <h3 className="font-geologica font-bold text-xl uppercase tracking-wider text-text-muted mb-2 text-center">
                  Skin in the Game
                </h3>
                
                <div className="flex flex-col items-center gap-1 group">
                   <span className="text-5xl md:text-6xl font-geologica font-bold text-primary tracking-tighter">
                     20<span className="text-3xl">%</span>
                   </span>
                   <span className="font-inter text-sm font-medium text-text-secondary uppercase tracking-widest text-center mt-2 group-hover:text-primary transition-colors">
                     Discovery Deals
                   </span>
                </div>
                
                <div className="w-full h-px bg-gray-100 my-4"></div>
                
                <div className="flex flex-col items-center gap-1 group">
                   <span className="text-4xl md:text-5xl font-geologica font-bold text-accent-dark tracking-tighter">
                     10<span className="text-2xl">%</span>
                   </span>
                   <span className="font-inter text-sm font-medium text-text-secondary uppercase tracking-widest text-center mt-2 group-hover:text-accent-dark transition-colors">
                     Signal Deals
                   </span>
                </div>
             </div>

             <div className="mt-8 text-center relative z-10">
               <p className="font-inter font-medium text-text-secondary">
                 We invest alongside you. Our success is fundamentally tied to the success of our founders and LPs. No hidden fees. No misaligned motives.
               </p>
             </div>
          </div>

          {/* Right Side: Details Grid */}
          <div className="w-full lg:w-[55%] flex flex-col gap-4">
             {fundDetails.map((detail) => (
                <div 
                  key={detail.id}
                  className={clsx(
                    "group flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 md:p-8 rounded-[1.5rem] bg-white border border-gray-100 transition-all duration-300 relative overflow-hidden",
                    hoveredDetail === detail.id ? "shadow-premium scale-[1.02] border-primary/20 z-10" : "shadow-sm hover:shadow-md border-transparent hover:border-gray-200 z-0"
                  )}
                  onMouseEnter={() => setHoveredDetail(detail.id)}
                  onMouseLeave={() => setHoveredDetail(null)}
                >
                  
                  {/* Hover background effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  {/* Icon */}
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-background-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300 relative z-10">
                    <detail.icon className="w-8 h-8 text-text-muted group-hover:text-primary transition-colors duration-300" strokeWidth={1.5} />
                  </div>

                  {/* Text */}
                  <div className="flex-grow z-10">
                    <h4 className="text-xl font-geologica font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                      {detail.title}
                    </h4>
                    <p className="text-[15px] text-text-secondary font-inter leading-relaxed group-hover:text-gray-700 transition-colors">
                      {detail.description}
                    </p>
                  </div>
                </div>
             ))}
          </div>

        </div>
        
        {/* Call to Action Footer Area */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-6">
           <p className="text-sm font-inter text-text-muted uppercase tracking-widest font-semibold flex items-center gap-2 text-center md:text-left">
              <FileSignature className="w-4 h-4 text-primary" />
              Accredited Investors Only
           </p>
           <button className="flex items-center justify-center h-12 px-8 font-inter font-medium text-[16px] bg-white text-text-primary border border-gray-200 rounded-full transition-all duration-300 hover:bg-background-secondary hover:border-gray-300 w-full sm:w-auto group shadow-sm hover:shadow">
              Inquire About LP Status
              <ArrowRight className="w-4 h-4 ml-2 opacity-50 transition-transform duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
            </button>
        </div>

      </div>
    </section>
  );
}