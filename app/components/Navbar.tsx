'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenModal: () => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services & Operations', href: '#services' },
    { name: 'OEM Technology Stack', href: '#technologies' },
    { name: 'Regulatory GRC', href: '#compliance' },
    { name: 'Sovereign SOC', href: '#soc' },
    { name: 'Co-Sourcing Lending', href: '#lending' },
    { name: 'Capital Efficiency', href: '#calculator' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#040A07]/95 backdrop-blur-md border-b border-[#183325] shadow-2xl py-4'
          : 'bg-transparent border-b border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Sovereign RYMA Logo & Brand */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-lg bg-[#08140E] border border-[#C5A059]/40 flex items-center justify-center p-1.5 shadow-md transition-all duration-300 group-hover:border-[#C5A059]">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <linearGradient id="navRymaGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D4AF37" />
                    <stop offset="35%" stopColor="#F5DE98" />
                    <stop offset="70%" stopColor="#C5A059" />
                    <stop offset="100%" stopColor="#9A7732" />
                  </linearGradient>
                </defs>
                <path d="M 50,6 L 86,22 C 86,54 72,80 50,94 C 28,80 14,54 14,22 Z" fill="#08140E" stroke="url(#navRymaGold)" strokeWidth="4" />
                <path d="M 36,30 L 36,70" stroke="url(#navRymaGold)" strokeWidth="6" strokeLinecap="round" />
                <path d="M 36,30 L 52,30 C 60,30 65,35 65,42 C 65,49 59,53 51,53 L 36,53" fill="none" stroke="url(#navRymaGold)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 50,53 L 64,70" stroke="url(#navRymaGold)" strokeWidth="6" strokeLinecap="round" />
                <circle cx="50" cy="18" r="3.5" fill="#10B981" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-royal tracking-[0.2em] font-extrabold text-[#F4F7F5] flex items-center gap-2">
                RYMA
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
              </span>
              <span className="text-[9px] tracking-[0.28em] uppercase font-mono text-[#8CA395]">
                Sovereign Cyber Defense
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-medium tracking-wide text-[#8CA395] hover:text-[#E6CA85] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Institutional CTA Button & Contact info */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="mailto:info@ryma.co.in"
              className="text-xs font-mono text-[#8CA395] hover:text-[#E6CA85] transition-colors flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
              <span>info@ryma.co.in</span>
            </a>
            <a
              href="tel:+917678369293"
              className="text-xs font-mono text-[#8CA395] hover:text-[#E6CA85] transition-colors"
            >
              +91 7678369293
            </a>
            <button
              onClick={onOpenModal}
              className="px-5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase bg-gradient-to-r from-[#C5A059] via-[#E6CA85] to-[#C5A059] text-[#040A07] hover:brightness-110 transition-all shadow-md flex items-center gap-2"
            >
              <span>Consult Architect</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-[#183325] text-[#8CA395] hover:text-white"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#08140E] border-b border-[#183325] px-6 py-6 space-y-4">
          <div className="flex flex-col gap-3 font-mono text-xs">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#8CA395] hover:text-[#E6CA85] py-2"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-[#183325]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal();
              }}
              className="w-full py-3 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-[#C5A059] to-[#E6CA85] text-[#040A07]"
            >
              Consult Architect
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
