'use client';

import { motion } from 'framer-motion';

const STARTUP_LOGOS = [
  'NeevHQ', 'Zomato', 'Polygon', 'Lenskart', 'Ola', 'Postman',
  'Razorpay', 'CRED', 'Meesho', 'Groww', 'Nykaa', 'Pine Labs'
];

export default function PortfolioMarqueeSection() {
  return (
    <section 
      className="relative w-full bg-[#030305] py-[15vh] overflow-hidden flex flex-col items-center justify-center border-y border-[rgba(255,255,255,0.05)]"
      id="network"
    >
      <div className="absolute inset-0 z-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />

      {/* Header Info (Centered above marquees) */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-[4vw] mb-20 text-center flex flex-col items-center">
        <span className="flex items-center gap-2 font-mono text-[10px] sm:text-xs tracking-widest text-darkslateblue uppercase mb-4">
          <span className="h-1.5 w-1.5 bg-darkslateblue rounded-full animate-pulse" />
          The Founder Network
        </span>
        <h2 className="section-title text-[#F4F4F5] max-w-3xl">
          BACKING <br />
          <span className="editorial-italic block text-[#8A8A93] text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] -mt-2">exceptional scale.</span>
        </h2>
      </div>

      {/* Marquee Tracks */}
      <div className="relative z-10 w-[120vw] flex flex-col gap-8 -rotate-2 -ml-[10vw]">
        
        {/* Track 1 (Left) - Massive Outline Type */}
        <div className="flex w-full whitespace-nowrap overflow-hidden">
          <motion.div
            className="flex items-center gap-8 px-4"
            animate={{ x: [0, -1000] }}
            transition={{
              repeat: Infinity,
              duration: 30,
              ease: "linear",
            }}
          >
            {[...STARTUP_LOGOS, ...STARTUP_LOGOS].map((logo, index) => (
              <span
                key={index}
                className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase"
                style={{
                  WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {logo}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Track 2 (Right) - Solid Accent Text */}
        <div className="flex w-full whitespace-nowrap overflow-hidden bg-darkslateblue/10 py-4 border-y border-darkslateblue/20 backdrop-blur-sm">
          <motion.div
            className="flex items-center gap-16 px-4"
            animate={{ x: [-1000, 0] }}
            transition={{
              repeat: Infinity,
              duration: 40,
              ease: "linear",
            }}
          >
            {[...STARTUP_LOGOS, ...STARTUP_LOGOS, ...STARTUP_LOGOS].map((logo, index) => (
              <div key={index} className="flex items-center gap-4">
                 <span className="text-xl md:text-3xl font-bold tracking-tighter text-white uppercase">
                   {logo}
                 </span>
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-darkslateblue rotate-45 opacity-50">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                 </svg>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Track 3 (Left) - Medium Solid Muted Type */}
        <div className="flex w-full whitespace-nowrap overflow-hidden opacity-50">
          <motion.div
            className="flex items-center gap-12 px-4"
            animate={{ x: [0, -1000] }}
            transition={{
              repeat: Infinity,
              duration: 50,
              ease: "linear",
            }}
          >
            {[...STARTUP_LOGOS, ...STARTUP_LOGOS, ...STARTUP_LOGOS].map((logo, index) => (
              <span
                key={index}
                className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[#8A8A93] uppercase"
              >
                {logo}
              </span>
            ))}
          </motion.div>
        </div>

      </div>

      {/* Gradient overlays for infinite effect */}
      <div className="absolute top-0 left-0 w-32 md:w-64 h-full bg-gradient-to-r from-[#030305] to-transparent z-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 md:w-64 h-full bg-gradient-to-l from-[#030305] to-transparent z-20 pointer-events-none" />
    </section>
  );
}