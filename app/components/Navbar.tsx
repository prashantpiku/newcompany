'use client';

import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, Sun, Moon, ArrowRight, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onOpenModal: () => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinks = [
    { name: 'Services & Operations', href: '#services' },
    { name: 'OEM & Technology Stack', href: '#technologies' },
    { name: 'Compliance & GRC', href: '#compliance' },
    { name: 'SOC & MDR', href: '#soc' },
    { name: 'Resource Lending', href: '#lending' },
    { name: 'ROI Calculator', href: '#calculator' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-[var(--header-bg)] backdrop-blur-md border-[var(--border-color)] shadow-sm'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-slate-900 dark:bg-slate-800 border border-slate-700/80 flex items-center justify-center text-white relative shadow-sm">
              <Shield className="w-5 h-5 text-[#FF5A1F] transition-transform duration-300 group-hover:scale-105" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                RYMA
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]"></span>
              </span>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-slate-500 dark:text-slate-400">
                Pure-Play Cyber Defense
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#FF5A1F] dark:hover:text-[#FF5A1F] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Controls & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-[var(--border-color)] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Toggle Theme"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-[#FF5A1F]" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Direct Consult Button */}
            <button
              onClick={onOpenModal}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#FF5A1F] text-white hover:bg-[#E04810] transition-colors shadow-sm flex items-center gap-2"
            >
              Consult an Architect
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-[var(--border-color)] text-slate-600 dark:text-slate-300"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-[#FF5A1F]" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-[var(--border-color)] text-slate-700 dark:text-slate-200"
              aria-label="Open Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-6 space-y-4 shadow-xl">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#FF5A1F] py-2"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-[var(--border-color)]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal();
              }}
              className="w-full py-3 rounded-lg text-sm font-semibold bg-[#FF5A1F] text-white hover:bg-[#E04810] transition-colors flex items-center justify-center gap-2"
            >
              Consult an Architect
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
