'use client';

import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const METRICS = [
  {
    value: 110,
    suffix: 'K+',
    label: 'STARTUPS INCUBATED',
    description: 'India\'s startup ecosystem is the 3rd largest globally, compounding rapidly year over year.',
    colSpan: 'col-span-12 md:col-span-6 lg:col-span-4'
  },
  {
    value: 400,
    suffix: 'B+',
    label: 'CUMULATIVE VALUATION ($)',
    description: 'Capital flow is maturing, seeking structured, high-conviction deployment strategies.',
    colSpan: 'col-span-12 md:col-span-6 lg:col-span-4'
  },
  {
    value: 20,
    suffix: '%',
    label: 'FOUNDER GLOBAL EXPANSION',
    description: '"Built in Bharat" is shifting to "Built for the World", demanding cross-border scalable networks.',
    colSpan: 'col-span-12 lg:col-span-4'
  }
];

export default function EcosystemMetricsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-[#030305] px-[4vw] py-[20vh] overflow-hidden"
      id="metrics"
    >
      <div className="absolute inset-0 z-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-darkslateblue/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="mb-16 md:mb-24 max-w-4xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-darkslateblue sm:w-24" />
            <span className="font-mono text-xs tracking-widest text-[#8A8A93]">THE BHARAT OPPORTUNITY</span>
          </div>
          <h2 className="section-title text-[#F4F4F5] uppercase">
            Data-Backed <br />
            <span className="editorial-italic text-darkslateblue lowercase">conviction</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-12 gap-6 relative">
           {/* Connecting Line Backdrop */}
           <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[rgba(255,255,255,0.05)] -z-10 hidden lg:block" />

          {METRICS.map((metric, index) => (
            <MetricCard 
              key={index} 
              metric={metric} 
              index={index} 
              inView={isInView} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function MetricCard({ metric, index, inView }: { metric: typeof METRICS[0], index: number, inView: boolean }) {
  const [currentValue, setCurrentValue] = useState(0);
  
  // Spring animation for number counting
  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.5
  });

  useEffect(() => {
    if (inView) {
      springValue.set(metric.value);
    }
  }, [inView, metric.value, springValue]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setCurrentValue(Math.floor(latest));
    });
    return () => unsubscribe();
  }, [springValue]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.19, 1, 0.22, 1] }}
      className={`bento-card flex flex-col justify-between p-8 md:p-12 ${metric.colSpan} group`}
    >
       <div className="flex justify-between items-start mb-12">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] font-mono text-xs text-[#8A8A93] group-hover:border-darkslateblue transition-colors">
            {index + 1}
          </span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-20 group-hover:opacity-100 transition-opacity text-darkslateblue">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
       </div>

       <div>
          <div className="flex items-baseline mb-4 overflow-hidden h-24 md:h-32">
             <motion.span 
                className="text-7xl md:text-8xl lg:text-[7rem] font-bold tracking-tighter text-[#F4F4F5]"
             >
                {currentValue}
             </motion.span>
             <span className="text-4xl md:text-5xl font-light text-darkslateblue mb-2 md:mb-4">
                {metric.suffix}
             </span>
          </div>
          
          <div className="border-t border-[rgba(255,255,255,0.08)] pt-6 mt-2 relative overflow-hidden">
             <div className="absolute left-0 top-0 h-[1px] w-0 bg-darkslateblue transition-all duration-700 ease-out group-hover:w-full" />
             <h3 className="font-mono text-sm tracking-widest text-white mb-3">
               {metric.label}
             </h3>
             <p className="text-[#8A8A93] text-sm md:text-base leading-relaxed">
               {metric.description}
             </p>
          </div>
       </div>
       
       <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-darkslateblue opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none rounded-[24px]" />
    </motion.div>
  );
}