'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Shield, Lock, Award } from 'lucide-react';

interface HeroProps {
  onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  const institutionalMetrics = [
    { value: '35+', label: 'Enterprise OEMs Operated' },
    { value: '24/7/365', label: 'Sovereign L1–L3 Global SOC' },
    { value: '62%', label: 'Average OpEx Reduction' },
    { value: '< 15m', label: 'Guaranteed P1 Triage SLA' },
  ];

  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 border-b border-[#183325] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Narrative */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full badge-emerald text-[11px] font-mono uppercase tracking-widest font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              Sovereign Cyber Infrastructure & Co-Sourcing
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#F4F7F5] tracking-tight leading-[1.12]">
              The Sovereign Standard for <br className="hidden sm:inline" />
              <span className="gold-leaf-text italic font-serif">Mission-Critical</span> Cyber Defense.
            </h1>

            <p className="text-base sm:text-lg text-[#8CA395] leading-relaxed max-w-2xl font-light">
              RYMA engineers turnkey cloud perimeters, strict statutory compliance, and continuous 24×7 
              NOC/SOC operations for enterprises demanding zero operational compromise. Eliminate hiring cycles 
              by <strong className="text-[#F4F7F5] font-medium">co-sourcing certified OEM master architects on demand</strong>.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 font-mono">
              <button
                onClick={onOpenModal}
                className="px-7 py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#C5A059] via-[#E6CA85] to-[#C5A059] text-[#040A07] hover:brightness-110 transition-all shadow-xl flex items-center justify-center gap-2.5"
              >
                <span>Request Specialist Co-Sourcing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href="#technologies"
                className="px-6 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider border border-[#183325] bg-[#08140E] text-[#F4F7F5] hover:border-[#C5A059]/50 transition-colors text-center"
              >
                Explore 35+ OEMs
              </a>
            </div>

            {/* Trust markers */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#8CA395] font-mono">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>PCNSE, CCIE, CISSP Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>ISO 27001 & SOC 2 Aligned</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Zero-Downtime Transition SLA</span>
              </div>
            </div>
          </div>

          {/* Right Architectural Card */}
          <div className="lg:col-span-5">
            <div className="royal-card royal-card-highlight rounded-2xl p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-[#183325] pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#08140E] border border-[#183325] text-[#C5A059]">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-royal font-bold text-[#F4F7F5] tracking-wider">
                      UNIFIED SECURITY FABRIC
                    </h3>
                    <p className="text-xs text-[#8CA395]">Advisory • Implementation • NOC/SOC</p>
                  </div>
                </div>
                <span className="badge-gold text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase">
                  ACTIVE SLA
                </span>
              </div>

              {/* Stack items */}
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3.5 rounded-lg bg-[#08140E] border border-[#183325] flex items-center justify-between">
                  <span className="font-sans font-medium text-[#F4F7F5]">SASE & Zero Trust Perimeter</span>
                  <span className="text-[#8CA395] text-[11px]">Netskope • Zscaler • Prisma</span>
                </div>
                <div className="p-3.5 rounded-lg bg-[#08140E] border border-[#183325] flex items-center justify-between">
                  <span className="font-sans font-medium text-[#F4F7F5]">Next-Gen Firewalls & SD-WAN</span>
                  <span className="text-[#8CA395] text-[11px]">Palo Alto • Fortinet • Check Point</span>
                </div>
                <div className="p-3.5 rounded-lg bg-[#08140E] border border-[#183325] flex items-center justify-between">
                  <span className="font-sans font-medium text-[#F4F7F5]">Endpoint XDR & MDM Fleet</span>
                  <span className="text-[#8CA395] text-[11px]">CrowdStrike • Scalefusion • 42Gears</span>
                </div>
                <div className="p-3.5 rounded-lg bg-[#08140E] border border-[#183325] flex items-center justify-between">
                  <span className="font-sans font-medium text-[#F4F7F5]">Enterprise SIEM & SOC Triage</span>
                  <span className="text-[#8CA395] text-[11px]">Sentinel • Splunk • QRadar</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#183325] flex items-center justify-between text-xs text-[#8CA395]">
                <span className="font-mono">Dedicated Pods</span>
                <span className="font-semibold text-[#E6CA85] font-mono">Turnkey Deployment &gt;</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Institutional Metrics */}
        <div className="mt-16 pt-10 border-t border-[#183325] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {institutionalMetrics.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-3xl font-extrabold text-[#F4F7F5] font-mono tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-[#8CA395] font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
