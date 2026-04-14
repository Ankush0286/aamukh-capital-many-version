'use client';

import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const STEPS = [
  {
    phase: 'STAGE 01',
    title: 'THE DISCOVERY SYNDICATE',
    subtitle: 'EARLY STAGE ALIGNMENT',
    content: 'We operate a vast, decentralized syndicate of high-signal angels and operators. This network acts as our sensory system, discovering unpolished diamonds and establishing first-believer alignment before standard VC structures can mobilize.',
    metric: '400+ Active LPs',
    tag: 'DECENTRALIZED SOURCING'
  },
  {
    phase: 'STAGE 02',
    title: 'THE CONVICTION ENGINE',
    subtitle: 'GROWTH ACCELERATION',
    content: 'When signal density peaks and unit economics stabilize, our centralized fund initiates high-conviction growth checks. We transition from being early participants to lead-backers, providing intense strategic and operational scaling support.',
    metric: '$2M - $10M Checks',
    tag: 'CONCENTRATED CAPITAL'
  },
  {
    phase: 'STAGE 03',
    title: 'THE FOUNDER ECOSYSTEM',
    subtitle: 'LIFECYCLE BACKING',
    content: 'The flywheel completes as scaled founders cycle back into the ecosystem as mentors, LPs, and board advisors. Our capital is patient, our support is aggressive, and our alignment is structural.',
    metric: 'Built for 10-Yr Cycles',
    tag: 'RECURSIVE SUPPORT'
  }
];

export default function InvestmentFlywheelSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section 
      ref={containerRef}
      className="relative flex min-h-[100vh] w-full flex-col items-center justify-center bg-[#050507] py-32 px-[4vw]"
      id="model"
    >
      <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />
      
      {/* Background Gradients */}
      <div className="absolute -left-1/4 top-1/4 h-[50vh] w-[50vh] rounded-full bg-darkslateblue/20 blur-[150px]" />
      <div className="absolute -right-1/4 bottom-1/4 h-[40vh] w-[40vh] rounded-full bg-royal/20 blur-[120px]" />

      <div className="relative z-10 w-full max-w-[1400px]">
        
        {/* Header */}
        <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <span className="mb-6 block font-mono text-xs tracking-[0.2em] text-[#8A8A93]">THE STRUCTURAL ADVANTAGE</span>
            <h2 className="section-title text-[#F4F4F5]">
              DUAL ENGINE <br />
              <span className="editorial-italic block text-darkslateblue/80 text-4xl sm:text-6xl md:text-8xl lg:text-[6rem] -mt-2">architecture.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-md text-lg leading-relaxed text-[#8A8A93]">
              A continuous loop of discovery and escalation. We don&apos;t just write checks; we engineer early alignment through broad intelligence and compound it through concentrated capital.
            </p>
          </div>
        </div>

        {/* Interactive Flywheel Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Text Content */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            {STEPS.map((step, idx) => (
              <div 
                key={idx}
                className={`group cursor-pointer rounded-[24px] border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] p-8 transition-all duration-500 hover:border-darkslateblue/50 hover:bg-[rgba(255,255,255,0.05)] ${activeStep === idx ? 'border-darkslateblue/80 bg-[rgba(72,61,139,0.1)]' : ''}`}
                onMouseEnter={() => setActiveStep(idx)}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-[#8A8A93] group-hover:text-white transition-colors">
                    {step.phase}
                  </span>
                  <span className={`inline-flex rounded-full border border-darkslateblue/30 bg-darkslateblue/10 px-3 py-1 font-mono text-[10px] text-darkslateblue transition-colors group-hover:border-darkslateblue/60 ${activeStep === idx ? 'bg-darkslateblue/20 border-darkslateblue' : ''}`}>
                    {step.tag}
                  </span>
                </div>
                
                <h3 className="mb-2 text-xl font-bold tracking-tight text-white md:text-2xl">
                  {step.title}
                </h3>
                <h4 className="mb-4 font-mono text-xs tracking-wider text-darkslateblue uppercase">
                  {step.subtitle}
                </h4>
                
                <p className={`text-sm leading-relaxed text-[#8A8A93] transition-all duration-500 overflow-hidden ${activeStep === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 m-0'}`}>
                  {step.content}
                </p>
              </div>
            ))}
          </div>

          {/* Right Visual Flywheel */}
          <div className="relative flex min-h-[50vh] items-center justify-center lg:col-span-7 lg:min-h-full">
             <div className="relative flex aspect-square w-full max-w-[500px] items-center justify-center rounded-full border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.01)] backdrop-blur-3xl shadow-glow">
                
                {/* Rotating Rings */}
                <motion.div 
                  className="absolute inset-4 rounded-full border border-dashed border-[rgba(255,255,255,0.2)]"
                  style={{ rotate }}
                />
                <motion.div 
                  className="absolute inset-[15%] rounded-full border border-darkslateblue/40"
                  style={{ rotate: useTransform(rotate, (v) => -v) }}
                />
                
                {/* Center Core */}
                <div className="relative z-10 flex h-[40%] w-[40%] flex-col items-center justify-center rounded-full bg-[#050507] border border-darkslateblue/30 shadow-[0_0_40px_rgba(72,61,139,0.3)] text-center">
                   <span className="font-mono text-[10px] text-[#8A8A93] mb-1">CURRENT PHASE</span>
                   <span className="text-xl md:text-3xl font-bold text-white tracking-tighter transition-all duration-300">
                     0{activeStep + 1}
                   </span>
                </div>

                {/* Nodes corresponding to steps */}
                {[0, 1, 2].map((idx) => {
                  const angle = (idx * 120 - 90) * (Math.PI / 180);
                  const radius = 45; // percentage
                  const x = 50 + radius * Math.cos(angle);
                  const y = 50 + radius * Math.sin(angle);
                  
                  return (
                    <div 
                      key={idx}
                      className={`absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-[#050507] transition-all duration-500 ${activeStep === idx ? 'border-darkslateblue shadow-[0_0_20px_rgba(72,61,139,0.6)] scale-125 z-20' : 'border-[rgba(255,255,255,0.2)] scale-100 z-10'}`}
                      style={{ left: `${x}%`, top: `${y}%` }}
                    >
                      <div className={`h-2 w-2 rounded-full ${activeStep === idx ? 'bg-white' : 'bg-[#8A8A93]'}`} />
                    </div>
                  );
                })}
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}