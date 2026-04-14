'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function CinematicHeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacityBackground = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const scaleText = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <section
      ref={containerRef}
      className="relative flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#030305] px-[4vw]"
    >
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: yBackground, opacity: opacityBackground }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 mix-blend-screen"
          style={{ backgroundImage: 'url(https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/de386225-b0ad-4171-980c-052f9de76813.webp)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030305]/40 via-transparent to-[#030305] pointer-events-none" />
        <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />
      </motion.div>

      <motion.div
        className="relative z-10 flex w-full max-w-[1600px] flex-col justify-center"
        style={{ y: yText, scale: scaleText }}
      >
        <h1 className="hero-title text-left z-10 w-full text-[#F4F4F5] mt-10">
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 1.3 }}
            className="block"
          >
            BUILT IN <span className="text-gradient-accent">BHARAT.</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 1.4 }}
            className="block"
          >
            FOR THE <span className="editorial-italic text-[#8A8A93]">World.</span>
          </motion.div>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1], delay: 1.6 }}
          className="mt-8 flex w-full max-w-xl flex-col gap-6 md:mt-12"
        >
          <p className="text-lg leading-relaxed text-[#8A8A93] md:text-xl">
            Aamukh Capital is <strong className="font-semibold text-white">The 1% Angel Collective</strong>. We deploy conviction-driven capital to India&apos;s next generation of global founders, breaking the cycle of diluted returns and FOMO-based investing.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button className="magnetic-cta group !px-8 !py-4 text-sm bg-darkslateblue text-white font-semibold">
              <span className="relative z-10 transition-transform duration-300 group-hover:-translate-y-px">
                VIEW INVESTMENT MODEL
              </span>
            </button>
            <button className="glass-outline-btn">
              READ MANIFESTO
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1], delay: 1.8 }}
          className="absolute right-0 bottom-12 hidden md:flex flex-col items-end gap-2"
        >
          <div className="rounded-full border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] px-4 py-2 backdrop-blur-md">
            <span className="font-mono text-[10px] text-[#8A8A93]">AUM TRACKING [M]</span>
            <div className="text-2xl font-bold tracking-tighter text-white">14.2+</div>
          </div>
          <div className="rounded-full border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] px-4 py-2 backdrop-blur-md">
             <span className="font-mono text-[10px] text-[#8A8A93]">PORTFOLIO CONVICTION</span>
            <div className="text-2xl font-bold tracking-tighter text-darkslateblue animate-pulse-glow">98.5%</div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8A8A93]">Scroll to Initialize</span>
        <div className="relative h-[80px] w-[1px] bg-[rgba(255,255,255,0.1)] overflow-hidden">
          <motion.div 
            className="absolute left-0 top-0 h-[30px] w-full bg-gradient-to-b from-transparent via-darkslateblue to-transparent"
            animate={{ 
              y: [0, 80]
            }}
            transition={{ 
              repeat: Infinity,
              duration: 1.5,
              ease: "linear"
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}