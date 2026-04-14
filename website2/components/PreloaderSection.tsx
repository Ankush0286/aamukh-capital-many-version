'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BOOT_LOGS = [
  '[SYS.INIT] KERNEL BOOT SEQUENCE STARTED',
  '[LOAD.DATA] ESTABLISHING SECURE CONNECTION_VER: 1.0.4',
  '[FETCH] AUTHENTICATING ALIGNMENT PROTOCOLS ... OK',
  '[SYNC] LOADING FOUNDER BACKING NETWORK ... 100%',
  '[COMPILE] INITIATING CONVICTION MATRICES',
  '[AAMUKH.CORE] THE 1% ANGEL COLLECTIVE IS ONLINE',
];

export default function PreloaderSection() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // Disable scrolling while loading
    document.body.style.overflow = 'hidden';

    // Simulate boot logs
    let currentLogIndex = 0;
    const logInterval = setInterval(() => {
      if (currentLogIndex < BOOT_LOGS.length) {
        setLogs((prev) => [...prev, BOOT_LOGS[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 300);

    // Simulate fast staggered loading progress
    let currentProgress = 0;
    const progressInterval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(progressInterval);
        // Add a slight delay at 100% before triggering exit
        setTimeout(() => {
          setIsLoading(false);
          document.body.style.overflow = '';
        }, 600);
      }
      setProgress(currentProgress);
    }, 150);

    return () => {
      clearInterval(logInterval);
      clearInterval(progressInterval);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col justify-end bg-[#030305] px-[4vw] pb-[4vw] overflow-hidden"
          exit={{ 
            opacity: 0,
            scale: 5,
            filter: 'blur(30px)',
            transition: { 
              duration: 1.2, 
              ease: [0.19, 1, 0.22, 1] 
            }
          }}
        >
          <div className="flex flex-col gap-2 font-mono text-sm md:text-base">
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`${
                  index === BOOT_LOGS.length - 1 
                    ? 'text-[#aabedc] font-bold mt-4' 
                    : 'text-[#8A8A93]'
                }`}
              >
                {log}
              </motion.div>
            ))}
            
            <div className="mt-8 flex items-end justify-between border-b border-[rgba(255,255,255,0.08)] pb-2 text-[#F4F4F5]">
              <span className="animate-pulse">_LOADING.DATA</span>
              <span className="text-4xl lg:text-8xl tracking-tighter leading-none">
                {progress}%
              </span>
            </div>
            
            <div className="h-1 w-full bg-[#18181b] mt-1 overflow-hidden relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-darkslateblue"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}