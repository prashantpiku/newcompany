'use client';

import React from 'react';
import { ShieldCheck, Zap, TrendingDown, Clock, CheckCircle2, ArrowRight, ShieldAlert, Award, Sparkles, Network } from 'lucide-react';

interface HeroProps {
  onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-cyber-grid">
      {/* Dynamic Background Glow Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-purple-500/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-cyan-400 uppercase tracking-widest font-mono">
              24/7 Managed NOC & SOC • Networking & Cyber Resource Lending
            </span>
          </div>

          {/* Main Core Tagline & Value Hook */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--text-main)] leading-[1.1]">
            Why Hire a Full-Time Engineer <br className="hidden sm:inline" />
            When You Can <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent underline decoration-cyan-400/30 decoration-wavy">Lend One?</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-[var(--text-muted)] max-w-3xl mx-auto leading-relaxed">
            Eliminate payroll overhead, recruitment delays, and training costs. <strong className="text-[var(--text-main)] font-semibold">RYMA</strong> provides turnkey <strong className="text-[var(--text-main)] font-semibold">Networking Implementations & Operations Management</strong>, day-to-day security management, multi-tier L1–L3 troubleshooting, and 24/7 Managed NOC & SOC services.
          </p>

          {/* Key Value Pill Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto text-left">
            <div className="p-3 rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-sm flex items-center gap-2.5">
              <TrendingDown className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <div className="text-xs text-[var(--text-muted)]">Cost Savings</div>
                <div className="text-sm font-bold text-[var(--text-main)] font-mono">Save 60%+ Overhead</div>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-sm flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-cyan-400 shrink-0" />
              <div>
                <div className="text-xs text-[var(--text-muted)]">SLA Resolution</div>
                <div className="text-sm font-bold text-[var(--text-main)] font-mono">15-Min L3 Incident SLA</div>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-sm flex items-center gap-2.5">
              <Network className="w-5 h-5 text-blue-400 shrink-0" />
              <div>
                <div className="text-xs text-[var(--text-muted)]">NOC & SOC Ops</div>
                <div className="text-sm font-bold text-[var(--text-main)] font-mono">24/7/365 L1 to L3</div>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-sm flex items-center gap-2.5">
              <Award className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="text-xs text-[var(--text-muted)]">Engineers</div>
                <div className="text-sm font-bold text-[var(--text-main)] font-mono">CCIE & OEM Pros</div>
              </div>
            </div>
          </div>

          {/* CTA Group */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenModal}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-black font-extrabold text-base shadow-glow-cyan hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3"
            >
              <Sparkles className="w-5 h-5 text-black fill-black" />
              Lend a Certified Resource Now
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href="#why-lend"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-cyan-400 text-[var(--text-main)] font-bold text-base transition-all duration-300 flex items-center justify-center gap-2"
            >
              Calculate Hiring vs Lending Savings
            </a>
          </div>

          {/* Supported Vendor Ticker Banner */}
          <div className="pt-12">
            <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-mono font-semibold mb-6">
              Supported Networking & Security Ecosystem • Full Implementation & Operations Management
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 opacity-90">
              {[
                { category: 'Networking', tools: ['Cisco Enterprise', 'Arista EOS', 'Juniper Networks'] },
                { category: 'SASE', tools: ['Netskope', 'Zscaler', 'Prisma Access'] },
                { category: 'Endpoint Security', tools: ['Trellix', 'Trend Micro', 'Crowdstrike'] },
                { category: 'Firewall', tools: ['Palo Alto Firewall', 'Checkpoint Firewall', 'Fortinet Firewall'] },
              ].map((cat, idx) => (
                <div key={idx} className="flex flex-wrap items-center gap-2">
                  {cat.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-xs font-semibold text-[var(--text-main)] shadow-sm hover:border-cyan-400 transition-colors cursor-pointer"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
