'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const OPERATORS = [
  {
    name: 'ROHIT NARANG',
    role: 'FOUNDING PARTNER',
    focus: 'GTM Strategy & Global Scaling',
    bio: 'Former 2x founder. Scaled Enterprise SaaS from $0 to $50M ARR across US and EU markets. Specializes in early-stage organizational design and aggressive cross-border GTM playbooks.',
    image: 'https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/916af5e8-0b37-4247-b6d1-354a027a078d.webp' // Reusing the asset for consistency in the mockup
  },
  {
    name: 'ANJALI DESAI',
    role: 'HEAD OF CONVICTION',
    focus: 'Unit Economics & Capital Structuring',
    bio: 'Ex-VP of Strategy at a global decacorn. Deep expertise in identifying scalable unit economics in low-margin environments. Leads the transition from Discovery phase to Conviction deployment.',
    image: 'https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/916af5e8-0b37-4247-b6d1-354a027a078d.webp'
  },
  {
    name: 'VIKRAM IYER',
    role: 'SYNDICATE LEAD',
    focus: 'Network Density & Founder Alignment',
    bio: 'Architected one of India\'s largest operator-led angel networks. Operates the sensory system of Aamukh, sourcing high-signal founders before they hit the traditional venture radar.',
    image: 'https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/916af5e8-0b37-4247-b6d1-354a027a078d.webp'
  }
];

export default function TeamExpertiseSection() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-[#030305] px-[4vw] py-[20vh] min-h-screen"
      id="team"
    >
      <div className="absolute inset-0 z-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 md:mb-32 gap-8 border-b border-[rgba(255,255,255,0.08)] pb-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          >
            <span className="font-mono text-[10px] tracking-widest text-[#8A8A93] uppercase mb-6 block">
              [ COLLECTIVE OF OPERATORS ]
            </span>
            <h2 className="section-title text-[#F4F4F5]">
              BUILT BY <br />
              <span className="editorial-italic block text-darkslateblue/80 text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] -mt-2">repeat founders.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="flex items-center gap-6"
          >
            <p className="text-[#8A8A93] text-sm md:text-base max-w-xs text-right">
              We do not employ traditional career investors. Our partnership consists entirely of operators who have built, scaled, and exited within the ecosystem.
            </p>
            <div className="hidden md:flex h-16 w-[1px] bg-[rgba(255,255,255,0.1)]" />
          </motion.div>
        </div>

        <div className="flex flex-col relative w-full group/list">
           {/* Interactive hover background line */}
           <motion.div 
             className="absolute left-0 w-[2px] bg-darkslateblue h-0 transition-all duration-300 ease-out hidden lg:block"
             style={{ 
               top: hoveredIndex !== null ? `${hoveredIndex * 33.33}%` : '0%',
               height: hoveredIndex !== null ? '33.33%' : '0%'
             }}
           />

           {OPERATORS.map((person, index) => (
             <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + (index * 0.1), ease: [0.19, 1, 0.22, 1] }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative flex flex-col md:flex-row justify-between border-b border-[rgba(255,255,255,0.05)] py-12 md:py-16 hover:bg-[rgba(255,255,255,0.01)] transition-colors cursor-pointer px-4 lg:pl-12"
             >
                {/* Visual Reveal on Hover (Desktop) */}
                <div 
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 z-20 pointer-events-none overflow-hidden rounded-[20px] transition-all duration-500 ease-[0.19,1,0.22,1] hidden lg:block border border-[rgba(255,255,255,0.1)] shadow-2xl ${hoveredIndex === index ? 'opacity-100 scale-100 rotate-2' : 'opacity-0 scale-95 -rotate-2'}`}
                >
                  <div 
                    className="w-full h-full bg-cover bg-center mix-blend-luminosity opacity-80"
                    style={{ backgroundImage: `url(${person.image})` }}
                  />
                  <div className="absolute inset-0 bg-darkslateblue/20 mix-blend-overlay" />
                </div>

                <div className="flex flex-col lg:w-1/3 mb-6 lg:mb-0 relative z-10">
                   <div className="flex items-center gap-3 mb-2">
                     <span className="font-mono text-[10px] text-darkslateblue/60 group-hover:text-darkslateblue transition-colors">
                       0{index + 1}
                     </span>
                     <h3 className="text-3xl lg:text-5xl font-bold tracking-tight text-[#F4F4F5] uppercase group-hover:-translate-y-1 transition-transform duration-300">
                       {person.name}
                     </h3>
                   </div>
                   <span className="font-mono text-xs tracking-widest text-[#8A8A93] ml-6">
                     {person.role}
                   </span>
                </div>

                <div className="flex flex-col lg:w-2/5 justify-between relative z-10">
                   <p className="text-[#F4F4F5] font-medium mb-4 group-hover:text-darkslateblue transition-colors">
                     {person.focus}
                   </p>
                   <p className="text-[#8A8A93] text-sm md:text-base leading-relaxed max-w-md">
                     {person.bio}
                   </p>
                </div>

                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute right-4 top-1/2 -translate-y-1/2 text-darkslateblue hidden md:block z-10">
                   <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                   </svg>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}