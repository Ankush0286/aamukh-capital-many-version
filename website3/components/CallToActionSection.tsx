import React, { useState } from 'react';
import { ArrowRight, Mail, Sparkles, Send } from 'lucide-react';
import clsx from 'clsx';

export default function CallToActionSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // Conceptual form submission logic here
      setTimeout(() => setSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <section id="pitch" className="py-32 md:py-48 bg-primary relative overflow-hidden text-center sm:text-left isolate">
      
      {/* Dynamic Background Patterns */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-[#2c4bbc] -z-10" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[200px] -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none mix-blend-overlay"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[150px] -z-10 -translate-x-1/2 translate-y-1/2 pointer-events-none mix-blend-overlay"></div>
      
      {/* Conceptual Abstract Graphic Elements */}
      <div className="absolute top-32 left-32 w-4 h-4 rounded-full bg-accent/40 animate-pulse-glow" style={{ animationDelay: '0ms' }} />
      <div className="absolute bottom-32 right-32 w-6 h-6 rounded-full bg-white/40 animate-pulse-glow" style={{ animationDelay: '1000ms' }} />
      <div className="absolute top-1/2 right-1/4 w-3 h-3 rounded-full bg-accent/60 animate-pulse-glow" style={{ animationDelay: '2000ms' }} />

      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white font-inter text-sm font-semibold tracking-wide mb-8 border border-white/20 backdrop-blur-sm shadow-sm scale-110">
          <Sparkles className="w-4 h-4 text-accent" />
          The Pipeline is Open
        </div>

        {/* Main Headings */}
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-geologica font-bold text-white mb-8 leading-tight tracking-[-0.03em] max-w-4xl text-center text-balance">
          Don't Wait for a Round. <br className="hidden md:block"/>
          <span className="text-accent italic pr-2">Build Conviction</span> Early.
        </h2>

        <p className="text-lg md:text-2xl text-blue-100/90 font-inter leading-relaxed max-w-2xl mx-auto mb-16 text-center text-balance font-medium">
          If you are building something extraordinary at the inception or inflection point, we ant to be your first call. No traditional hurdles, just structured belief.
        </p>

        {/* CTA Actions Container */}
        <div className="w-full max-w-3xl flex flex-col items-center gap-12 bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden group">
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />

          {/* Primary Pitch Connect */}
          <div className="w-full flex flex-col md:flex-row gap-6 justify-center relative z-10">
             <a
              href="mailto:pitch@aamukh.capital"
              className="flex items-center justify-center gap-3 h-16 px-10 font-geologica font-bold text-lg md:text-xl bg-accent text-primary-dark rounded-[2rem] transition-all duration-300 hover:bg-white hover:text-primary hover:scale-[1.02] shadow-[0_0_40px_rgba(250,235,215,0.4)] flex-grow md:flex-grow-0"
             >
               <Send className="w-6 h-6" />
               Pitch Aamukh Capital
             </a>
          </div>

          <div className="w-full h-px bg-white/10 relative z-10"></div>

          {/* Newsletter / Updates Form */}
          <div className="w-full max-w-lg relative z-10 text-center">
             <h3 className="font-geologica text-xl md:text-2xl font-bold text-white mb-3">
                Join the Collective Newsletter
             </h3>
             <p className="text-blue-100/70 font-inter text-sm md:text-base mb-6 font-medium">
                Insights on the India startup opportunity, early-stage thesis updates, and portfolio news.
             </p>
             
             <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 group/form shadow-lg overflow-hidden rounded-[2rem]">
                <div className="relative flex-grow">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                   </div>
                   <input 
                      type="email" 
                      placeholder="founder@startup.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full h-14 pl-12 pr-4 bg-white font-inter text-text-primary placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent rounded-t-[2rem] sm:rounded-l-[2rem] sm:rounded-tr-none transition-all"
                   />
                </div>
                <button 
                  type="submit"
                  className="h-14 px-8 font-inter font-semibold text-white bg-primary-dark transition-colors duration-300 focus:outline-none sm:rounded-r-[2rem] rounded-b-[2rem] sm:rounded-bl-none flex items-center justify-center hover:bg-[#2c4bbc] relative overflow-hidden shrink-0"
                >
                  <span className={clsx(
                    "transition-all duration-300 flex items-center gap-2",
                    submitted ? "-translate-y-12 opacity-0" : "translate-y-0 opacity-100"
                  )}>
                    Subscribe <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                  
                  <span className={clsx(
                    "absolute inset-0 flex items-center justify-center transition-all duration-300 gap-2 text-accent",
                    submitted ? "translate-y-0 opacity-100 bg-success border border-success-dark text-white font-bold" : "translate-y-12 opacity-0"
                  )}>
                    Subscribed <Sparkles className="w-4 h-4" />
                  </span>
                </button>
             </form>
          </div>
        </div>

      </div>
    </section>
  );
}