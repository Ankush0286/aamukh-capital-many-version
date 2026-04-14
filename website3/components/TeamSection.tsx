import React from 'react';
import { Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';

const teamMembers = [
  {
    name: 'Anurag Sharma',
    role: 'Chief Executive Officer',
    bio: 'Guiding the overarching vision of Aamukh Capital. Anurag brings multi-cycle experience in scaling ventures and structuring high-conviction capital.',
    image: 'AS', // Placeholder for actual image
    linkedin: '#',
  },
  {
    name: 'Ravi Gupta',
    role: 'Partner, Discovery Program',
    bio: 'Spearheading early-stage investments. Ravi deeply understands the campus-to-startup pipeline and identifies exceptional founders at inception.',
    image: 'RG',
    linkedin: '#',
  },
  {
    name: 'Arjun Prasad',
    role: 'Partner, Signal Series',
    bio: 'Driving growth-stage conviction. Arjun focuses on scaling proven product-market fit and aligning co-investments with Tier 1 institutions.',
    image: 'AP',
    linkedin: '#',
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="py-24 md:py-32 bg-background-secondary relative overflow-hidden text-center sm:text-left">
      
      {/* Subtle Background Elements */}
      <div className="absolute top-1/4 left-0 w-1/3 h-[500px] bg-accent/20 rounded-full blur-[150px] pointer-events-none -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-0 w-1/4 h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Content */}
        <div className="text-center sm:text-left mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-2xl">
            <span className="text-primary font-inter font-semibold uppercase tracking-wider text-sm mb-4 block">The Partners</span>
            <h2 className="text-3xl md:text-5xl font-geologica font-bold text-text-primary mb-6 leading-tight">
              Belief Guided by <br className="hidden md:block"/>
              <span className="text-primary italic">Experience</span>
            </h2>
            <p className="text-lg text-text-secondary font-inter leading-relaxed">
              Our partners bring complementary expertise across inception spotting, growth scaling, and institutional structuring, all grounded in a founder-first ethos.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 font-inter font-semibold text-primary hover:text-primary-dark transition-colors group shrink-0">
             View Full Advisory Network
             <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              className="group flex flex-col items-center sm:items-start text-center sm:text-left"
            >
              {/* Image Container / Placeholder */}
              <div className="relative w-full aspect-[4/5] rounded-[2rem] bg-gray-100 overflow-hidden mb-8 shadow-sm group-hover:shadow-glass transition-all duration-500 isolation-isolate">
                
                {/* Image Placeholder Background Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50 mix-blend-multiply"></div>
                
                {/* Conceptual Image Replacement / Typography */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white to-gray-50 border border-gray-200/50 rounded-[2rem] transition-transform duration-700 group-hover:scale-105">
                  <span className="font-geologica font-bold text-6xl text-gray-200 tracking-tighter">
                    {member.image}
                  </span>
                </div>

                {/* Overlays and Interactions */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex justify-center sm:justify-start gap-4 z-10">
                  <a href={member.linkedin} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/40 transition-colors text-white" aria-label={`LinkedIn for ${member.name}`}>
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/40 transition-colors text-white" aria-label={`Twitter for ${member.name}`}>
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Text Content */}
              <div className="max-w-[90%] sm:max-w-full">
                 <h3 className="text-2xl font-geologica font-bold text-text-primary mb-2 tracking-tight group-hover:text-primary transition-colors">
                   {member.name}
                 </h3>
                 <p className="text-[15px] font-inter uppercase tracking-widest text-primary font-bold mb-4">
                   {member.role}
                 </p>
                 <p className="text-text-secondary font-inter leading-relaxed">
                   {member.bio}
                 </p>
              </div>

            </div>
          ))}
        </div>

        {/* Mobile secondary CTA */}
        <div className="mt-16 flex justify-center md:hidden">
           <button className="flex items-center gap-2 font-inter font-semibold text-primary hover:text-primary-dark transition-colors group">
              View Full Advisory Network
              <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
           </button>
        </div>

      </div>
    </section>
  );
}