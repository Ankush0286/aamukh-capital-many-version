"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const synergyData = [
  { name: 'CloudScale', logo: 'https://img.logo.dev/aws.com?token=pk_OhWf3zjnTHujYhgl0faDQA&size=40', type: 'Infrastructure Partner' },
  { name: 'AuthRight', logo: 'https://img.logo.dev/okta.com?token=pk_OhWf3zjnTHujYhgl0faDQA&size=40', type: 'API Integration' },
  { name: 'Insightly', logo: 'https://img.logo.dev/amplitude.com?token=pk_OhWf3zjnTHujYhgl0faDQA&size=40', type: 'Go-to-Market' },
  { name: 'Connecta', logo: 'https://img.logo.dev/segment.com?token=pk_OhWf3zjnTHujYhgl0faDQA&size=40', type: 'Customer Intro' },
  { name: 'SecureFlow', logo: 'https://img.logo.dev/snyk.io?token=pk_OhWf3zjnTHujYhgl0faDQA&size=40', type: 'Talent Network' },
  { name: 'DataWeave', logo: 'https://img.logo.dev/snowflake.com?token=pk_OhWf3zjnTHujYhgl0faDQA&size=40', type: 'Strategic Advisor' },
];

const satelliteVariants = {
  hidden: (custom: { center: number }) => ({ 
    left: custom.center, 
    top: custom.center, 
    x: "-50%", 
    y: "-50%",
    scale: 0, 
    opacity: 0 
  }),
  visible: (custom: { x: number; y: number; controlX: number; controlY: number; center: number }) => ({
    left: [custom.center, custom.controlX, custom.x],
    top: [custom.center, custom.controlY, custom.y],
    x: "-50%", 
    y: "-50%",
    scale: [0, 1.2, 1],
    opacity: [0, 1, 1],
    transition: {
      duration: 1,
      ease: [0.25, 1, 0.5, 1] as const,
      delay: 0.3,
    },
  }),
};

const centralNodeVariants = {
  hidden: { scale: 0, opacity: 0, x: "-50%", y: "-50%" },
  visible: { 
    scale: 1, 
    opacity: 1,
    x: "-50%", 
    y: "-50%",
    transition: { type: 'spring', stiffness: 100, damping: 15, delay: 0.1 }
  },
};

const EcosystemCard = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [animationKey, setAnimationKey] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  
  // Default dimensions
  const [dimensions, setDimensions] = useState({ cardSize: 400, center: 200, radius: 150 });
  
  const ref = useRef(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const height = containerRef.current.offsetHeight;
        
        // ==========================================
        // 🛠️ HOW TO TWEAK THE SPREAD / SIZING 🛠️
        // ==========================================
        
        // 1. MAX_SIZE: Controls how big the invisible animation circle can get overall.
        // I increased this from 400 to 500 to allow the logos to spread out further.
        const MAX_SIZE = 450; 
        const size = Math.min(width, height, MAX_SIZE); 
        
        // 2. cardSize: Sets the actual canvas size.
        const cardSize = Math.max(size * 0.95, 300); 
        const center = cardSize / 2;
        
        // 3. PADDING_FROM_EDGE: Determines how far the logos sit from the edge of the cardSize.
        // Decrease this number (e.g., 10) to push logos FURTHER out.
        // Increase this number (e.g., 50) to bring logos CLOSER to the center star.
        const PADDING_FROM_EDGE = 30; 
        const radius = (cardSize / 2) - PADDING_FROM_EDGE; 
        
        setDimensions({ cardSize, center, radius });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (isInView && !hasAnimated) setHasAnimated(true);
  }, [isInView, hasAnimated]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (hasAnimated) {
      interval = setInterval(() => {
        setAnimationKey(prevKey => prevKey + 1);
      }, 6000);
    }
    return () => clearInterval(interval);
  }, [hasAnimated]);

  useEffect(() => {
    setHoveredIndex(null);
  }, [animationKey]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] as const, delay: 0.3 },
    },
  };

  const { cardSize, center, radius } = dimensions;

  // 4. ANIMATION CURVE (Tweak this to change how they swing outwards)
  // 0.5 = normal swing. 0.8 = wide swing. 0.2 = tight straight line.
  const SWING_FACTOR = 0.5;

  return (
    <div ref={ref} className="w-full h-full min-h-[440px] bg-white rounded-card md:rounded-[2rem] p-6 md:p-8 flex flex-col border border-border shadow-sm font-geom relative overflow-hidden group">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-brand/5 blur-[50px] rounded-full pointer-events-none" />

      {/* Increased min-h from 300px to 360px to give the newly expanded radius room to breathe vertically */}
      <div ref={containerRef} className="flex-1 w-full relative flex items-center justify-center min-h-[360px] mb-6 z-10 py-6">
        <AnimatePresence mode="wait">
          {hasAnimated && (
            <motion.div
              key={animationKey}
              className="relative"
              style={{ width: cardSize, height: cardSize }}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Connection Lines Canvas */}
              <svg className="absolute inset-0" viewBox={`0 0 ${cardSize} ${cardSize}`}>
                {synergyData.map((_, index) => {
                  const angle = (index / synergyData.length) * 2 * Math.PI - Math.PI / 2;
                  const x = center + radius * Math.cos(angle);
                  const y = center + radius * Math.sin(angle);
                  const controlPointAngle = angle + 0.5; // Offset for the curve
                  const controlX = center + (radius * SWING_FACTOR) * Math.cos(controlPointAngle);
                  const controlY = center + (radius * SWING_FACTOR) * Math.sin(controlPointAngle);
                  const pathData = `M ${center},${center} Q ${controlX},${controlY} ${x},${y}`;

                  return (
                    <motion.path
                      key={`path-${index}`}
                      d={pathData}
                      fill="none"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="transition-all duration-300"
                      style={{
                        stroke: hoveredIndex === null || hoveredIndex === index ? '#4C6BE8' : '#f3f3f3',
                        opacity: hoveredIndex === null || hoveredIndex === index ? 0.8 : 0.4,
                      }}
                      variants={pathVariants}
                    />
                  );
                })}
              </svg>

              {/* Satellite Nodes */}
              {synergyData.map((company, index) => {
                const angle = (index / synergyData.length) * 2 * Math.PI - Math.PI / 2;
                const x = center + radius * Math.cos(angle);
                const y = center + radius * Math.sin(angle);
                const controlPointAngle = angle + 0.5;
                const controlX = center + (radius * SWING_FACTOR) * Math.cos(controlPointAngle);
                const controlY = center + (radius * SWING_FACTOR) * Math.sin(controlPointAngle);
                
                return (
                  <motion.div
                    key={`node-${index}`}
                    className="absolute z-20 w-12 h-12 sm:w-14 sm:h-14"
                    variants={satelliteVariants}
                    custom={{ x, y, controlX, controlY, center }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    style={{ willChange: 'transform, opacity' }}
                  >
                    <motion.div
                      className="relative flex flex-col items-center justify-center cursor-pointer w-full h-full"
                      whileHover={{ scale: 1.15 }}
                      animate={{ opacity: hoveredIndex === null || hoveredIndex === index ? 1 : 0.4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="w-full h-full bg-white rounded-xl shadow-md border border-border flex items-center justify-center p-1.5 transition-colors group-hover:border-brand">
                        <img src={company.logo} alt={company.name} className="w-full h-full object-contain rounded-md" />
                      </div>
                      <AnimatePresence>
                        {hoveredIndex === index && (
                          <motion.span 
                            className="absolute -bottom-6 text-center font-mono text-[9px] uppercase tracking-wider text-text-primary bg-white border border-border px-2 py-1 rounded shadow-sm whitespace-nowrap z-30"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            {company.type}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* Central Primary Node */}
              <motion.div
                className="absolute top-1/2 left-1/2 z-30 w-16 h-16 sm:w-20 sm:h-20 bg-brand rounded-2xl shadow-[0_10px_30px_rgba(76,107,232,0.4)] border border-brand/50 flex flex-col items-center justify-center text-white"
                variants={centralNodeVariants}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7 sm:w-8 sm:h-8 mb-0.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-auto z-10 pt-6 border-t border-border/50 text-center">
        <h3 className="text-xl md:text-2xl font-medium text-text-primary mb-2 tracking-tight">Ecosystem Synergy</h3>
        <p className="text-[15px] text-text-secondary leading-relaxed max-w-[90%] mx-auto">
          We connect founders to a curated network of strategic partners, operators, and talent.
        </p>
      </div>
    </div>
  );
};

export default EcosystemCard;