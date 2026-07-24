'use client';

import React, { useState, useEffect } from 'react';
import { Shield, Sun, Moon, Menu, X, ArrowRight, PhoneCall, Users, Cpu } from 'lucide-react';

interface NavbarProps {
  onOpenModal: () => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('ryma-theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      document.documentElement.classList.add('dark');
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('ryma-theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[var(--bg-primary)]/80 backdrop-blur-md border-b border-[var(--border-color)] shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Branding */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-emerald-400 p-[2px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#070B12] rounded-[10px] flex items-center justify-center">
                <Shield className="w-6 h-6 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-wider text-[var(--text-main)] flex items-center gap-1 font-mono">
                RYMA<span className="text-cyan-400 text-xs px-1.5 py-0.5 rounded bg-cyan-400/10 border border-cyan-400/30">CYBER</span>
              </span>
              <span className="text-[10px] text-[var(--text-muted)] tracking-widest uppercase font-semibold">
                Cybersecurity & SOC Services
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <a
              href="#why-lend"
              className="text-sm font-medium text-[var(--text-muted)] hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Users className="w-4 h-4 text-emerald-400" />
              Why Lend vs Hire?
            </a>
            <a
              href="#tools"
              className="text-sm font-medium text-[var(--text-muted)] hover:text-cyan-400 transition-colors flex items-center gap-1.5"
            >
              <Cpu className="w-4 h-4 text-cyan-400" />
              Product Ecosystem
            </a>
            <a
              href="#services"
              className="text-sm font-medium text-[var(--text-muted)] hover:text-cyan-400 transition-colors"
            >
              Managed Services
            </a>
            <a
              href="#soc-matrix"
              className="text-sm font-medium text-[var(--text-muted)] hover:text-cyan-400 transition-colors"
            >
              SOC Tiers (L1-L3)
            </a>
            <a
              href="#troubleshooting"
              className="text-sm font-medium text-[var(--text-muted)] hover:text-cyan-400 transition-colors"
            >
              Troubleshooting
            </a>
          </nav>

          {/* Right Action Buttons & Theme Switcher */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Dark/Light Mode Switcher */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-main)] hover:border-cyan-400 transition-all duration-300"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400 animate-spin-slow" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-600" />
              )}
            </button>

            <button
              onClick={onOpenModal}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-emerald-500 text-black font-bold text-sm hover:shadow-glow-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center gap-2"
            >
              Lend a Resource
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-[var(--border-color)] text-[var(--text-main)]"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-[var(--border-color)] text-[var(--text-main)]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bg-primary)] border-b border-[var(--border-color)] px-4 pt-4 pb-6 space-y-4">
          <a
            href="#why-lend"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-[var(--text-main)] hover:text-cyan-400"
          >
            Why Lend vs Hire?
          </a>
          <a
            href="#tools"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-[var(--text-main)] hover:text-cyan-400"
          >
            Product Ecosystem
          </a>
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-[var(--text-main)] hover:text-cyan-400"
          >
            Managed Services
          </a>
          <a
            href="#soc-matrix"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-[var(--text-main)] hover:text-cyan-400"
          >
            SOC Tiers (L1-L3)
          </a>
          <a
            href="#troubleshooting"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-[var(--text-main)] hover:text-cyan-400"
          >
            Troubleshooting
          </a>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenModal();
            }}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-black font-bold text-sm text-center flex items-center justify-center gap-2"
          >
            Lend a Resource Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
