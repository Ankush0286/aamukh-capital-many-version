import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const FooterSection = () => {
  return (
    <footer className="w-full bg-background-secondary pt-[10rem] pb-[4rem] px-6 lg:px-10 flex flex-col items-center border-t border-border">
      <div className="max-w-[100rem] w-full mx-auto flex flex-col items-center gap-24">

        {/* Directory Columns Wrapper */}
        <div className="w-full flex flex-col md:flex-row justify-between gap-16 md:gap-8 pb-16 border-b border-border/60">
          
          {/* Brand Column */}
           <div className="flex flex-col gap-6 w-full md:w-1/3">
             <a href="/" className="h-10 z-10 w-fit">
              <img 
                src="https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/132c63ee-37aa-4efb-883d-f99896eae771.webp" 
                alt="Aamukh Capital Logo" 
                className="h-full w-auto object-contain mix-blend-multiply"
              />
            </a>
            <p className="font-geom text-sm leading-relaxed text-text-secondary pr-8 w-3/4">
              The 1% Angel Collective. Operator-led capital for founders building generational companies.
            </p>
             <a 
              href="mailto:contact@aamukh.capital" 
              className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-text-primary border border-border rounded-full text-sm font-medium hover:bg-background-secondary transition-all w-fit mt-4"
            >
              contact@aamukh.capital
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
           </div>

          {/* Links Directory 1 */}
          <div className="flex flex-col gap-6 w-full md:w-1/6">
             <h4 className="font-geom text-sm font-semibold tracking-wide text-text-primary border-b border-border/80 pb-2">Platforms</h4>
             <ul className="flex flex-col gap-3 font-mono text-xs uppercase tracking-wider">
               <li><a href="#" className="text-text-secondary hover:text-[#4C6BE8] transition-colors">Twitter // X</a></li>
               <li><a href="#" className="text-text-secondary hover:text-[#4C6BE8] transition-colors">LinkedIn</a></li>
               <li><a href="#" className="text-text-secondary hover:text-[#4C6BE8] transition-colors">Substack</a></li>
               <li><a href="#" className="text-text-secondary hover:text-[#4C6BE8] transition-colors">AngelList</a></li>
             </ul>
          </div>

          {/* Links Directory 2 */}
          <div className="flex flex-col gap-6 w-full md:w-1/6">
             <h4 className="font-geom text-sm font-semibold tracking-wide text-text-primary border-b border-border/80 pb-2">Entity</h4>
             <ul className="flex flex-col gap-3 font-geom text-[15px] font-medium tracking-tight">
               <li><a href="#thesis" className="text-text-secondary hover:text-[#4C6BE8] transition-colors">Thesis</a></li>
               <li><a href="#portfolio" className="text-text-secondary hover:text-[#4C6BE8] transition-colors">Portfolio</a></li>
               <li><a href="#team" className="text-text-secondary hover:text-[#4C6BE8] transition-colors">Principals</a></li>
               <li><a href="#apply" className="text-text-secondary hover:text-[#4C6BE8] transition-colors flex items-center gap-1 group">Submit Pitch <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /></a></li>
             </ul>
          </div>

          {/* Location Block */}
          <div className="flex flex-col gap-6 w-full md:w-1/4">
             <h4 className="font-geom text-sm font-semibold tracking-wide text-text-primary border-b border-border/80 pb-2">Headquarters</h4>
             <p className="font-mono text-xs text-text-secondary leading-relaxed uppercase tracking-wider">
               Bangalore, India <br/>
               The Global Hub for Technical Innovation.
             </p>
             <div className="mt-4 flex flex-col gap-1 items-start">
               <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
               <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest mt-1">Investing Actively</span>
             </div>
          </div>

        </div>

        {/* Legal and Copyright Area */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 mt-10">
           
           <div className="flex flex-col gap-2 w-full md:w-1/2">
             <p className="font-geom font-medium text-xs text-text-muted cursor-default">
               © {new Date().getFullYear()} Aamukh Capital. All rights reserved.
             </p>
           </div>
           
           <div className="w-full md:w-1/2 md:text-right">
             <p className="font-geom text-[11px] text-text-muted/80 leading-relaxed text-balance max-w-2xl ml-auto cursor-default text-justify md:text-right">
                The information provided on this website is for general informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities or investment products. Aamukh Capital does not provide investment, legal, or tax advice. Past performance is not indicative of future results. All investments involve risk, including the loss of principal.
             </p>
           </div>
           
        </div>

      </div>
    </footer>
  );
};

export default FooterSection;