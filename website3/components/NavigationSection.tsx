"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { name: "Philosophy", href: "#philosophy" },
  { name: "Discovery Program", href: "#discovery" },
  { name: "Signal Series", href: "#signal" },
  { name: "Command Center", href: "#command-center" },
];

export default function NavigationSection() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] flex justify-center w-full px-4 md:px-12 transition-all duration-300 ${
        isScrolled ? "pt-4" : "pt-6"
      }`}
    >
      <div
        className={`w-full max-w-[1082px] flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-lg shadow-premium border border-gray-100"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex-shrink-0 flex items-center gap-2 group">
          <img
            src="https://ankjdegrwwriciiuvhmz.supabase.co/storage/v1/object/public/image_assets/b3df68cb-032b-43d9-a9b7-dc75ac1cf536.webp"
            alt="Aamukh Capital"
            className="h-8 md:h-10 object-contain transition-transform group-hover:scale-105"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-text-primary hover:text-primary transition-colors duration-150 font-inter relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-accent after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#pitch"
            className="group relative flex items-center gap-2 h-10 px-6 font-geologica font-medium text-[15px] bg-primary text-white rounded-full transition-all duration-300 hover:shadow-premium overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2 group-hover:text-accent-dark transition-colors duration-300">
              Pitch Us
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 bg-primary-dark translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex items-center justify-center p-2 text-text-primary"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`fixed inset-0 z-[-1] bg-white pt-24 px-6 transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex flex-col gap-6 items-center w-full">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-geologica font-medium text-text-primary hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#pitch"
            className="mt-4 flex items-center justify-center w-full h-12 bg-primary text-white font-geologica font-semibold rounded-full hover:bg-primary-dark transition-colors focus:ring-4 focus:ring-accent"
            onClick={() => setIsMenuOpen(false)}
          >
            Pitch Us
          </a>
        </div>
      </div>
    </header>
  );
}