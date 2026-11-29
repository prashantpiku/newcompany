'use client';

import React from 'react';
import { Shield, ArrowRight, CheckCircle2, Server, Award, Cpu } from 'lucide-react';

interface HeroProps {
  onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  const stats = [
    { value: '35+', label: 'Enterprise OEMs Supported' },
    { value: '24/7/365', label: 'L1–L3 Global NOC & SOC' },
    { value: '60%+', label: 'Lower OpEx vs Full-Time Hire' },
    { value: 'Zero', label: 'Downtime Transition SLA' },
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[var(--border-color)] overflow-hidden">
      {/* Background architectural grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] dark:bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Headline & Positioning */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full badge-safety text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse"></span>
              Enterprise Cybersecurity & Infrastructure Operations
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12]">
              Architecting, Deploying & Operating <br className="hidden sm:inline" />
              <span className="text-[#FF5A1F]">Mission-Critical</span> Cyber Defense.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              RYMA delivers turnkey security architecture, regulatory compliance, multi-vendor OEM deployments, 
              and 24×7 managed SOC & NOC operations. Eliminate engineering hiring bottlenecks by 
              <strong className="text-slate-900 dark:text-white font-semibold"> co-sourcing certified OEM specialists on demand</strong>.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenModal}
                className="px-6 py-3.5 rounded-lg text-sm font-bold bg-[#FF5A1F] text-white hover:bg-[#E04810] transition-colors shadow-sm flex items-center justify-center gap-2.5"
              >
                Request Specialist Co-Sourcing
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#services"
                className="px-6 py-3.5 rounded-lg text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex items-center justify-center gap-2"
              >
                Explore Services & Stack
              </a>
            </div>

            {/* Credibility highlights */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF5A1F]" />
                <span>OEM Certified (PCNSE, CCIE, CISSP)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF5A1F]" />
                <span>ISO 27001 & SOC 2 Aligned</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FF5A1F]" />
                <span>SLA-Backed L1–L3 Escalation</span>
              </div>
            </div>
          </div>

          {/* Right Architecture Blueprint Card */}
          <div className="lg:col-span-5">
            <div className="enterprise-card rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-sm">
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#FF5A1F]">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Unified Cyber Operations</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Advisory • Implementation • NOC/SOC</p>
                  </div>
                </div>
                <span className="badge-slate text-[11px] font-mono px-2 py-0.5 rounded">ACTIVE SLA</span>
              </div>

              {/* Stack preview cards */}
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-[var(--border-color)] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF5A1F]"></span>
                    <span className="font-sans font-medium text-slate-800 dark:text-slate-200">SASE & Zero Trust Perimeter</span>
                  </div>
                  <span className="text-slate-500">Netskope • Zscaler • Prisma</span>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-[var(--border-color)] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="font-sans font-medium text-slate-800 dark:text-slate-200">Next-Gen Firewalls & SD-WAN</span>
                  </div>
                  <span className="text-slate-500">Palo Alto • Fortinet • Check Point</span>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-[var(--border-color)] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span className="font-sans font-medium text-slate-800 dark:text-slate-200">Endpoint XDR & MDM</span>
                  </div>
                  <span className="text-slate-500">CrowdStrike • ScaleFusion • 42Gears</span>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-[var(--border-color)] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    <span className="font-sans font-medium text-slate-800 dark:text-slate-200">Enterprise SIEM & SOC Triage</span>
                  </div>
                  <span className="text-slate-500">Sentinel • Splunk • QRadar</span>
                </div>
              </div>

              {/* Bottom Note */}
              <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5 font-medium">
                  <Award className="w-4 h-4 text-[#FF5A1F]" />
                  Dedicated or Shared Pods
                </span>
                <span className="font-semibold text-[#FF5A1F]">Turnkey Deployment &gt;</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Key Metric Strip */}
        <div className="mt-16 pt-10 border-t border-[var(--border-color)] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
