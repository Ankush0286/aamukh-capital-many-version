'use client';

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const blocks = [
  {
    title: 'THE DILUTION DILEMMA',
    label: 'PROBLEM_01',
    text: 'Traditional angel investing relies on rapid spray-and-pray tactics. This leads to fractured cap tables, misaligned incentives, and ultimately, diluted returns for true believers.',
    image: 'https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/30fa995f-068b-4649-aab8-a5d8a7e336a9.webp',
  },
  {
    title: 'ALIGNMENT OVER FOMO',
    label: 'SOLUTION_01',
    text: 'We strip away the noise. By focusing strictly on deep alignment and shared long-term ambition, we back founders not because we fear missing out, but because we believe deeply in the math.',
    image: 'https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/de386225-b0ad-4171-980c-052f9de76813.webp',
  },
  {
    title: 'CONVICTION AT SCALE',
    label: 'STRUCTURE_01',
    text: 'Aamukh uses a dual-engine structure. Discovery through a vast, decentralized syndicate network fuels our rigorous, high-conviction growth investments down the line.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function ScrollytellingNarrativeSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (val) => {
      if (val < 0.33) setActiveIndex(0);
      else if (val >= 0.33 && val < 0.66) setActiveIndex(1);
      else setActiveIndex(2);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);

  return (
    <section 
      ref={containerRef}
      className="relative flex flex-col lg:flex-row items-start w-full bg-black text-white px-0 md:px-[4vw]"
      id="philosophy"
    >
      {/* LEFT: Sticky Visual Panel */}
      <div className="sticky top-0 hidden lg:flex h-screen w-1/2 flex-col justify-center py-20 pr-10">
        <div className="relative h-full w-full overflow-hidden rounded-[24px] border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)]">
           <AnimatePresence mode="popLayout">
             {blocks.map((block, i) => (
               i === activeIndex && (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, scale: 1.05 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0 }}
                   transition={{ duration: 0.8, ease: "easeInOut" }}
                   className="absolute inset-0 bg-cover bg-center"
                   style={{ 
                     backgroundImage: `url(${block.image})`,
                   }}
                 />
               )
             ))}
           </AnimatePresence>

           <motion.div 
             className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" 
           />
           
           <motion.div className="absolute w-full h-full inset-0 pointer-events-none" style={{ scale: imgScale, y: imgY }}>
           </motion.div>

           <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between mix-blend-screen">
              <div className="font-mono text-[10px] uppercase text-[#8A8A93] tracking-widest">
                [ VISUAL.SIM: CONVICTION_STRUCTURE ]
              </div>
              
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <div 
                    key={i} 
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === activeIndex 
                        ? 'w-8 bg-darkslateblue shadow-[0_0_10px_4px_rgba(72,61,139,0.5)]' 
                        : 'w-2 bg-[rgba(255,255,255,0.2)]'
                    }`} 
                  />
                ))}
              </div>
           </div>
        </div>
      </div>

      {/* RIGHT: Scrolling Content Blocks */}
      <div className="relative flex w-full flex-col lg:w-1/2 pt-10 lg:pt-0 pb-[10vh]">
        {blocks.map((block, i) => (
          <ScrollBlock key={i} block={block} index={i} activeIndex={activeIndex} />
        ))}
      </div>
    </section>
  );
}

function ScrollBlock({ 
  block, 
  index, 
  activeIndex 
}: { 
  block: typeof blocks[0], 
  index: number,
  activeIndex: number
}) {
  const isActive = index === activeIndex;

  return (
    <div className="flex min-h-screen w-full flex-col justify-center px-6 lg:px-12 py-20 relative">
      {/* MOBILE ONLY: Inline Image for smooth stacking on mobile */}
      <div className="relative w-full h-[40vh] mb-8 overflow-hidden rounded-2xl lg:hidden">
        <div 
           className="absolute inset-0 bg-cover bg-center"
           style={{ backgroundImage: `url(${block.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
      </div>

      <motion.div
        initial={false}
        animate={{ 
          opacity: isActive ? 1 : 0.3, 
          scale: isActive ? 1 : 0.98,
          y: isActive ? 0 : 20,
        }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="max-w-xl"
      >
        <div className="mb-4 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-darkslateblue bg-darkslateblue/20 font-mono text-[10px] text-darkslateblue md:h-8 md:w-8">
              0{index + 1}
            </span>
            <span className="font-mono text-[10px] sm:text-xs text-[#8A8A93] uppercase tracking-widest">
              {block.label}
            </span>
        </div>
        
        <h2 className="section-title mb-6 md:mb-8 font-bold text-white">
          {block.title.split(' ')[0]} <br />
          <span className="editorial-italic font-normal text-muted block text-darkslateblue/80 text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] -mt-2">
            {block.title.split(' ').slice(1).join(' ')}
          </span>
        </h2>
        
        <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-[#8A8A93] font-light md:leading-10">
          {block.text}
        </p>

        <AnimatePresence>
          {isActive && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-8 border-t border-[rgba(255,255,255,0.1)] pt-4 overflow-hidden"
            >
               <div className="flex items-center gap-6 font-mono text-xs">
                   <div className="flex flex-col">
                      <span className="text-[#8A8A93]">METRIC.TARGET</span>
                      <span className="text-white mt-1 text-base">Long-Term Multiples</span>
                   </div>
                   <div className="flex flex-col">
                      <span className="text-[#8A8A93]">APPROACH</span>
                      <span className="text-white mt-1 text-base">High-Signal Focus</span>
                   </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}