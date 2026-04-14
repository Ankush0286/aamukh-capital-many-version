'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const SITEMAP = [
  {
    title: 'AAMUKH',
    links: ['Manifesto', 'Our Team', 'Investment Protocol', 'Contact']
  },
  {
    title: 'FOUNDERS',
    links: ['Pitch Us', 'Ecosystem Access', 'Portfolio', 'Term Sheets']
  },
  {
    title: 'SYNDICATE',
    links: ['Apply as LP', 'Co-invest', 'Network Login', 'Performance']
  },
  {
    title: 'LEGAL',
    links: ['Privacy Policy', 'Terms of Service', 'Disclosures', 'Cookie Policy']
  }
];

export default function TerminalFooterSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end']
  });

  const yLogo = useTransform(scrollYProgress, [0, 1], ['40%', '0%']);
  const opacityLogo = useTransform(scrollYProgress, [0.5, 1], [0, 0.1]);
  
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  return (
    <footer 
      ref={containerRef}
      className="relative w-full bg-[#050507] pt-[20vh] pb-8 overflow-hidden min-h-screen flex flex-col justify-between"
    >
      <div className="absolute inset-0 z-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />

      {/* Main CTA Area */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-[4vw] flex-1 flex flex-col items-center justify-center text-center">
        
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-20%" }}
           transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
           className="w-full flex flex-col items-center"
        >
          <h2 className="text-5xl sm:text-7xl md:text-9xl lg:text-[10rem] font-bold tracking-tighter uppercase text-[#F4F4F5] leading-none mb-12" style={{ letterSpacing: '-0.04em' }}>
            READY TO BUILD <br />
            <span className="editorial-italic text-darkslateblue lowercase font-normal">the impossible?</span>
          </h2>

          {/* Terminal Input */}
          <div className="relative w-full max-w-4xl group">
            <div className={`absolute -inset-[1px] rounded-full bg-gradient-to-r from-darkslateblue via-[#f4f4f5] to-darkslateblue opacity-20 blur-sm transition-opacity duration-500 ${isFocused ? 'opacity-100 blur-md' : 'group-hover:opacity-60'}`} />
            
            <div className="relative flex w-full items-center rounded-full bg-[#030305] border border-[rgba(255,255,255,0.1)] p-2 backdrop-blur-md transition-colors focus-within:border-darkslateblue/50">
              
              <div className="pl-6 md:pl-8 text-[#8A8A93] font-mono text-xl select-none">
                {'>'}
              </div>
              
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="enter your email_"
                className="w-full bg-transparent px-4 py-4 md:py-6 font-mono text-lg md:text-2xl text-[#F4F4F5] placeholder-[#8A8A93]/50 outline-none"
              />
              
              <button 
                className="magnetic-cta shrink-0 !py-4 md:!py-6 !px-8 md:!px-12 bg-darkslateblue hover:bg-royal text-white font-mono uppercase tracking-widest text-sm md:text-base mr-1 transition-all duration-300"
                style={{ transform: email ? 'scale(1)' : 'scale(0.95)', opacity: email ? 1 : 0.8 }}
              >
                EXECUTE
              </button>
            </div>
          </div>
          
          <div className="mt-8 flex items-center gap-2 font-mono text-xs text-[#8A8A93] uppercase tracking-widest">
             <span className="h-1.5 w-1.5 rounded-full bg-darkslateblue animate-pulse" />
             Connecting to syndicate protocol
          </div>
        </motion.div>
      </div>

      {/* Sitemap & Footer Bottom */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-[4vw] mt-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 border-t border-[rgba(255,255,255,0.05)] pt-12">
          {SITEMAP.map((column,
             idx) => (
            <div key={idx} className="flex flex-col gap-6">
              <h4 className="font-mono text-[10px] tracking-[0.2em] text-[#F4F4F5] uppercase border-b border-[rgba(255,255,255,0.05)] pb-4 inline-block max-w-max">
                {column.title}
              </h4>
              <ul className="flex flex-col gap-4">
                {column.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a href="#" className="font-mono text-[11px] text-[#8A8A93] hover:text-white transition-colors relative group inline-flex">
                      {link}
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-darkslateblue transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-24 mb-12 text-[#8A8A93] font-mono text-[10px] tracking-widest uppercase border-t border-[rgba(255,255,255,0.05)] pt-8">
          <div>© {new Date().getFullYear()} AAMUKH CAPITAL. ALL RIGHTS RESERVED.</div>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-white transition-colors">TWITTER // X</a>
             <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
             <a href="#" className="hover:text-white transition-colors">ANGELLIST</a>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-2">
             <span>SYSTEM: OPERATIONAL</span>
             <span className="h-1.5 w-1.5 rounded-full bg-darkslateblue" />
          </div>
        </div>
      </div>

      {/* Massive Background Logo via Framer Motion transform */}
      <motion.div 
        className="absolute bottom-0 left-0 w-full pointer-events-none z-10 overflow-hidden flex justify-center items-end h-[50vh]"
        style={{ y: yLogo, opacity: opacityLogo }}
      >
        <span className="text-[25vw] font-bold tracking-tighter leading-none text-white select-none translate-y-[20%] uppercase text-center block w-full" style={{ letterSpacing: '-0.06em' }}>
          AAMUKH
        </span>
      </motion.div>
      
    </footer>
  );
}