'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const NAV_LINKS = [
  { name: 'PHILOSOPHY', href: '#philosophy' },
  { name: 'AAMUKH DUAL MODEL', href: '#model' },
  { name: 'INSIGHTS', href: '#metrics' },
  { name: 'PORTFOLIO', href: '#network' },
];

export default function NavigationSection() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    // Check if at the top
    if (latest <= 50) {
      setAtTop(true);
      setHidden(false);
      return;
    }
    
    setAtTop(false);

    // Hide if scrolling down, show if scrolling up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1, scale: 1 },
        hidden: { y: -100, opacity: 0, scale: 0.95 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
      className={`fixed top-6 inset-x-0 mx-auto z-[999] flex w-[94vw] max-w-[1400px] items-center justify-between rounded-full border border-[rgba(255,255,255,0.08)] px-4 py-3 backdrop-blur-[40px] transition-all duration-500 md:px-6 md:py-4 ${
        atTop ? 'bg-[rgba(3,3,5,0.2)] shadow-none' : 'bg-[rgba(3,3,5,0.6)] shadow-glass'
      }`}
    >
      {/* Logo Area */}
      <div className="flex items-center gap-3 relative z-10">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-dark border border-[rgba(255,255,255,0.1)]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 22H22L12 2Z" className="stroke-white" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M12 12L7 22H17L12 12Z" className="fill-white"/>
          </svg>
        </div>
        <span className="hidden leading-none font-bold tracking-tight text-[#F4F4F5] sm:block">
          AAMUKH.CAPITAL
        </span>
      </div>

      {/* Center Links (Desktop Only) */}
      <div className="hidden absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="group relative font-mono text-[11px] font-semibold tracking-widest text-[#8A8A93] transition-colors hover:text-white"
          >
            {link.name}
            <span className="absolute -bottom-2 left-0 h-[1px] w-full origin-left scale-x-0 bg-darkslateblue transition-transform duration-300 ease-[0.19,1,0.22,1] group-hover:scale-x-100" />
          </a>
        ))}
      </div>

      {/* CTA Button */}
      <div className="relative z-10 flex items-center gap-3">
        {/* Mobile Menu Toggle (Simplified placeholder for visual completeness) */}
        <button aria-label="Menu" className="lg:hidden text-white p-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="4" y1="8" x2="20" y2="8"></line>
            <line x1="4" y1="16" x2="20" y2="16"></line>
          </svg>
        </button>
        
        {/* Primary Action */}
        <button className="magnetic-cta hidden sm:inline-flex !py-2 !px-5 !text-[12px] !font-mono whitespace-nowrap bg-darkslateblue hover:bg-royal transition-colors">
          JOIN THE SYNDICATE
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="ml-1 opacity-70">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </motion.nav>
  );
}