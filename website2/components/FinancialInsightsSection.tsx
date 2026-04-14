'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const DEAL_PARAMS = [
  { label: 'SWEET SPOT', value: '$2M - $5M', detail: 'Target Initial Ticket' },
  { label: 'RANGE LIMIT', value: 'Up to $10M', detail: 'Follow-on Capacity' },
  { label: 'OWNERSHIP', value: '15% - 20%', detail: 'Target Initial Stake' },
  { label: 'STAGE', value: 'PRE-SERIES A / A', detail: 'Growth Inflection Focus' }
];

export default function FinancialInsightsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  const [activeParam, setActiveParam] = useState<number | null>(null);

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-[#030305] px-[4vw] py-[20vh] min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Side: Abstract Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
          className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] group"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
            style={{ backgroundImage: 'url(https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/0fa3d911-22db-4d26-a2ec-975047c0339f.webp)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-transparent opacity-80" />
          
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end mix-blend-screen">
             <div className="flex flex-col gap-1">
               <span className="font-mono text-[10px] text-darkslateblue/80 tracking-widest">[ DATA.VIZ ]</span>
               <span className="text-white/60 text-xs font-mono uppercase tracking-wider">Fund Math Visualization</span>
             </div>
             
             {/* Reticle UI */}
             <div className="w-12 h-12 border border-[rgba(255,255,255,0.1)] rounded-full flex items-center justify-center relative spin-slow">
                 <div className="w-1 h-1 bg-darkslateblue rounded-full" />
                 <div className="absolute top-0 w-full h-[1px] bg-white/10" />
                 <div className="absolute left-0 w-[1px] h-full bg-white/10" />
             </div>
          </div>
        </motion.div>

        {/* Right Side: Deployment Metrics */}
        <div className="flex flex-col gap-12">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="flex h-[1px] w-8 bg-[rgba(255,255,255,0.2)]"></span>
              <span className="font-mono text-[10px] tracking-widest text-[#8A8A93] uppercase">CAPITAL DEPLOYMENT</span>
            </div>
            
            <h2 className="section-title text-[#F4F4F5] mb-6">
              CONCENTRATED <br />
              <span className="editorial-italic block text-[#8A8A93] text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] -mt-2">firepower.</span>
            </h2>
            
            <p className="text-lg leading-relaxed text-[#8A8A93] max-w-lg">
              We do not track logos; we track ownership. Our check sizes are calibrated to ensure we matter to the cap table, while reserving deep capital to accelerate your highest-leverage growth phases.
            </p>
          </motion.div>

          <div className="flex flex-col">
             {DEAL_PARAMS.map((param, index) => (
               <motion.div
                 key={index}
                 initial={{ opacity: 0, y: 20 }}
                 animate={isInView ? { opacity: 1, y: 0 } : {}}
                 transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease: [0.19, 1, 0.22, 1] }}
                 onMouseEnter={() => setActiveParam(index)}
                 onMouseLeave={() => setActiveParam(null)}
                 className="group border-t border-[rgba(255,255,255,0.08)] py-6 lg:py-8 cursor-pointer relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4"
               >
                  {/* Hover Background Sweep */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[rgba(255,255,255,0.02)] to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[0.19,1,0.22,1]" />
                  
                  <div className="relative z-10 flex items-baseline gap-8 w-full md:w-1/2">
                    <span className="font-mono text-xs text-darkslateblue/60 group-hover:text-darkslateblue transition-colors w-6">
                      0{index + 1}
                    </span>
                    <span className="font-mono text-sm tracking-widest text-[#8A8A93] group-hover:text-white transition-colors">
                      {param.label}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col md:items-end w-full md:w-1/2">
                     <span className={`text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white transition-all duration-300 ${activeParam === index ? 'translate-x-2 lg:translate-x-4' : ''}`}>
                       {param.value}
                     </span>
                     <span className={`font-mono text-[10px] text-darkslateblue md:text-right mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${activeParam === index ? 'translate-x-2 lg:translate-x-4' : ''}`}>
                       {param.detail}
                     </span>
                  </div>
               </motion.div>
             ))}
             <div className="border-t border-[rgba(255,255,255,0.08)]" /> {/* Bottom border */}
          </div>
        </div>

      </div>
    </section>
  );
}