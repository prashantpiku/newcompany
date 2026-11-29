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
          
          {/* Sovereign Crest & Brand */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-lg bg-[#08140E] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] shadow-md transition-all duration-300 group-hover:border-[#C5A059]">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l8 4.5v6.5c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V6.5L12 2z"/>
                <path d="M12 6v14"/>
                <path d="M8 10h8"/>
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
