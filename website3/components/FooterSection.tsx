import React from 'react';
import { Linkedin, Twitter, ArrowUpRight, Github, Send } from 'lucide-react';
import clsx from 'clsx';

const footerLinks = [
  {
    title: 'Model',
    links: [
      { name: 'Discovery Program', href: '#discovery' },
      { name: 'Signal Series', href: '#signal' },
      { name: 'Founder Command Center', href: '#command-center' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'Philosophy', href: '#philosophy' },
      { name: 'Team', href: '#team' },
      { name: 'Portfolio', href: '#portfolio' },
      { name: 'Fund Structure', href: '#fund-structure' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'LP Disclosures', href: '#' },
    ],
  },
];

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-secondary pt-24 pb-12 relative overflow-hidden border-t border-gray-200">
      
      <div className="max-w-[1082px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
          
          {/* Brand Column */}
          <div className="md:col-span-4 lg:col-span-5 flex flex-col items-start pr-8">
            <a href="#" className="mb-6 group inline-block">
              <img
                src="https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/b3df68cb-032b-43d9-a9b7-dc75ac1cf536.webp"
                alt="Aamukh Capital"
                className="h-10 md:h-12 object-contain transition-transform group-hover:scale-105 origin-left"
              />
            </a>
            
            <p className="text-text-secondary font-inter text-[15px] leading-relaxed mb-8 max-w-sm">
              The 1% Angel Collective. Sector-agnostic, conviction-driven, founder-first capital for India's next generation of global founders.
            </p>

            <a
              href="mailto:contact@aamukh.capital"
              className="inline-flex items-center gap-2 text-primary font-inter font-semibold hover:text-primary-dark transition-colors duration-300 group"
            >
              <Send className="w-4 h-4" />
              contact@aamukh.capital
              <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerLinks.map((column, index) => (
              <div key={index} className="flex flex-col gap-4">
                <h4 className="font-geologica font-bold text-text-primary text-[15px] uppercase tracking-wider mb-2">
                  {column.title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-text-secondary hover:text-primary font-inter text-[15px] transition-colors duration-200 relative inline-block group"
                      >
                         {link.name}
                         <span className="absolute -bottom-0.5 left-0 w-full h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Brand Graphic Footer Divider */}
        <div className="w-full relative h-[60px] flex flex-col justify-center mb-8">
            {/* Layered brand lines */}
            <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent top-0" />
            <div className="absolute left-[5%] right-[5%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent top-[10px]" />
            <div className="absolute left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent top-[20px]" />
        </div>

        {/* Bottom Metadata Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-4 border-t border-gray-200/50">
          
          <p className="text-text-muted font-inter text-sm text-center md:text-left">
            &copy; {currentYear} Aamukh Capital. All rights reserved.
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> | </span> 
            Built for Founders.
          </p>

          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300 shadow-sm" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300 shadow-sm" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
             <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300 shadow-sm" aria-label="Github">
              <Github className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}