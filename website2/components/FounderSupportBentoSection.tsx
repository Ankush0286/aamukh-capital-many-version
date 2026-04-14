'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const BENTO_CARDS = [
  {
    colSpan: 'col-span-12 md:col-span-8',
    rowSpan: 'row-span-2',
    title: 'THE SKIN IN THE GAME',
    type: 'MAIN_DRIVE',
    content: 'We don’t just deploy capital; we inject raw operational bandwidth. Our LPs are not silent institutional spectators. They are active operators, repeat founders, and domain experts who have scaled decacorns. We structurally align their expertise with your most critical bottlenecks.',
    visual: 'network',
  },
  {
    colSpan: 'col-span-12 md:col-span-4',
    rowSpan: 'row-span-1',
    title: 'PATIENT CAPITAL',
    type: 'METRIC.01',
    content: 'Designed for 10-year cycles, insulated from the friction of standard venture deployment timelines.',
    visual: 'number',
    number: '10 YR+'
  },
  {
    colSpan: 'col-span-12 md:col-span-4',
    rowSpan: 'row-span-1',
    title: 'GLOBAL ACCESS',
    type: 'METRIC.02',
    content: 'Immediate cross-border GTM pathways via our syndicate network in US, EU, and SEA.',
    visual: 'number',
    number: '3 GEOs'
  },
  {
    colSpan: 'col-span-12 md:col-span-6',
    rowSpan: 'row-span-1',
    title: 'FOUNDER LIQUIDITY',
    type: 'STRUCTURE.01',
    content: 'Prioritizing early secondary alignment to untether founders from short-term financial stress, enabling them to build massive outcomes.',
    visual: 'text'
  },
  {
    colSpan: 'col-span-12 md:col-span-6',
    rowSpan: 'row-span-1',
    title: 'REVERSE PITCHING',
    type: 'PHILOSOPHY.01',
    content: 'We don’t expect you to understand why we are valuable. We proactively pitch our specific utility to your business model before you sign a term sheet.',
    visual: 'text'
  }
];

export default function FounderSupportBentoSection() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-[#030305] px-[4vw] py-[15vh] overflow-hidden"
      id="support"
    >
      {/* Interactive global flashlight behind the grid */}
      <motion.div
        className="absolute w-[600px] h-[600px] bg-darkslateblue/20 rounded-full blur-[100px] pointer-events-none z-0"
        animate={{
          x: mousePosition.x - 300,
          y: mousePosition.y - 300,
        }}
        transition={{ type: "spring", damping: 40, stiffness: 100, mass: 0.5 }}
      />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-[rgba(255,255,255,0.08)] pb-12"
        >
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="flex h-2 w-2 items-center justify-center rounded-full bg-darkslateblue animate-pulse"></span>
              <span className="font-mono text-xs tracking-widest text-[#8A8A93]">THE BACKING PROTOCOL</span>
            </div>
            <h2 className="section-title text-[#F4F4F5]">
              OPERATIONAL <br />
              <span className="editorial-italic block text-darkslateblue/80 text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] -mt-2">firepower.</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-[#8A8A93]">
            More than a cap table entry. We provide structured, asymmetrical advantages to compound your growth velocity from day zero.
          </p>
        </motion.div>

        <div className="grid grid-cols-12 auto-rows-min gap-4 md:gap-6">
          {BENTO_CARDS.map((card, index) => (
            <BentoCard key={index} card={card} index={index} inView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BentoCard({ card, index, inView }: { card: typeof BENTO_CARDS[0], index: number, inView: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.19, 1, 0.22, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`bento-card group flex flex-col justify-between p-8 md:p-10 ${card.colSpan} ${card.rowSpan} min-h-[300px] relative overflow-hidden bg-[rgba(255,255,255,0.02)] border-[rgba(255,255,255,0.05)]`}
    >
      {/* Inner Hover Glow */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br from-darkslateblue/5 to-transparent opacity-0 transition-opacity duration-700 pointer-events-none ${isHovered ? 'opacity-100' : ''}`} 
      />

      <div className="relative z-10 flex justify-between items-start mb-12">
        <span className="font-mono text-[10px] tracking-widest text-[#8A8A93] px-3 py-1 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] group-hover:border-darkslateblue/50 transition-colors">
          [{card.type}]
        </span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white opacity-20 group-hover:opacity-100 transition-opacity">
          <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <div className="relative z-10 mt-auto">
        {card.visual === 'number' && (
          <div className="mb-6 font-mono text-5xl md:text-6xl font-bold tracking-tighter text-white">
            {card.number}
          </div>
        )}
        
        {card.visual === 'network' && (
          <div className="absolute top-1/2 right-10 -translate-y-1/2 w-48 h-48 opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-700 hidden lg:block">
            {/* Abstract Network SVG */}
             <svg viewBox="0 0 200 200" className="w-full h-full text-darkslateblue animate-[rotate-blob_30s_linear_infinite]">
                 <path fill="currentColor" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.4,-46.3C91,-33.5,97.2,-18,97.9,-2.1C98.6,13.7,93.8,29.8,84.7,43.3C75.6,56.8,62.2,67.7,47.8,75.4C33.4,83.1,18,87.6,2.1,84C-13.8,80.4,-29.3,68.7,-43.3,58C-57.3,47.3,-69.8,37.6,-78.4,24.4C-87,11.2,-91.7,-5.5,-88.7,-20.5C-85.7,-35.5,-75,-48.8,-62.1,-57.4C-49.2,-66,-34,-70,-19.7,-75.6C-5.4,-81.2,8.9,-88.4,22.9,-86.7C36.9,-85,50.6,-74.4,44.7,-76.4Z" transform="translate(100 100)" />
             </svg>
          </div>
        )}

        <h3 className="mb-4 text-xl md:text-2xl font-bold tracking-tight text-[#F4F4F5] max-w-[80%]">
          {card.title}
        </h3>
        <p className={`text-[#8A8A93] text-sm md:text-base leading-relaxed ${card.colSpan.includes('md:col-span-8') ? 'max-w-2xl text-base md:text-lg' : 'max-w-sm'}`}>
          {card.content}
        </p>
      </div>

      {/* Decorative Corner Borders */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/20 rounded-tl-xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-darkslateblue/50 rounded-br-xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}