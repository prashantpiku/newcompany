'use client';

import React, { useState } from 'react';
import { DollarSign, TrendingDown, Users, Check, X, ShieldAlert, Award, ArrowUpRight, Sparkles, HelpCircle } from 'lucide-react';

interface CalculatorProps {
  onOpenModal: () => void;
}

export default function LendVsHireCalculator({ onOpenModal }: CalculatorProps) {
  const [toolCount, setToolCount] = useState(3);
  const [coverageType, setCoverageType] = useState<'8x5' | '24x7'>('24x7');
  const [engineersNeeded, setEngineersNeeded] = useState(3);

  // Financial Calculations
  const baseSalaryPerEng = 135000;
  const benefitsOverheadPct = 0.28;
  const hiringFeePerHead = 18000;
  const trainingCertFeePerHead = 12000;

  const totalInhouseHireCost = Math.round(
    engineersNeeded * (baseSalaryPerEng * (1 + benefitsOverheadPct) + trainingCertFeePerHead) +
      engineersNeeded * hiringFeePerHead
  );

  const multiplier = coverageType === '24x7' ? 1.2 : 0.8;
  const rymaLendingCost = Math.round((toolCount * 18000 + engineersNeeded * 24000) * multiplier);
  const annualSavings = totalInhouseHireCost - rymaLendingCost;
  const savingsPct = Math.round((annualSavings / totalInhouseHireCost) * 100);

  return (
    <section id="why-lend" className="py-20 md:py-28 relative bg-[var(--bg-secondary)] border-y border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono uppercase tracking-wider font-semibold">
            <TrendingDown className="w-4 h-4" />
            The Resource Lending Paradigm Shift
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--text-main)]">
            Why Hire a Full-Time Engineer <br />
            When You Can <span className="text-cyan-400">Lend an Expert Team?</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            Hiring dedicated full-time engineers for Netskope, Palo Alto, or CrowdStrike creates massive payroll bloat, high turnover risks, and training expenses. RYMA lets you <strong className="text-[var(--text-main)]">lend certified resources on-demand</strong> with zero HR friction.
          </p>
        </div>

        {/* Side-by-Side Card Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Traditional In-House Full-Time Hire */}
          <div className="p-8 rounded-2xl border border-red-500/30 bg-red-500/[0.02] backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-red-500/20 text-red-400 text-xs font-mono font-bold uppercase rounded-bl-xl border-l border-b border-red-500/30">
              Traditional Hiring Model
            </div>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                <Users className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--text-main)]">Full-Time In-House Resource</h3>
                <p className="text-xs text-red-400 font-mono">High Overhead • High Turnover Risk</p>
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-main)] block">Extensive Payroll Overhead</strong>
                  Base salary ($130k-$160k) + 28% health insurance, bonuses, 401(k), and taxes.
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-main)] block">Heavy Recruitment & Ramp-Up Delay</strong>
                  Average 60–90 days to source OEM-certified engineers (PCNSE, ZCCA, CCFA) + 3 months ramp-up.
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-main)] block">Single Point of Failure & Attrition</strong>
                  If your sole firewall or SASE admin quits, your security posture collapses overnight.
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-main)] block">Continuous Re-Certification Costs</strong>
                  Paying thousands annually for vendor training workshops, lab licenses, and exam vouchers.
                </div>
              </li>
            </ul>

            <div className="pt-6 border-t border-red-500/20 flex justify-between items-center">
              <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-mono font-semibold">Est. Annual Cost per Team:</span>
              <span className="text-2xl font-black text-red-400 font-mono">${totalInhouseHireCost.toLocaleString()}/yr</span>
            </div>
          </div>

          {/* RYMA Resource Lending Model */}
          <div className="p-8 rounded-2xl border-2 border-emerald-500/50 bg-emerald-500/[0.04] backdrop-blur-md relative overflow-hidden shadow-glow-green">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-emerald-500 text-black text-xs font-mono font-black uppercase rounded-bl-xl shadow-md">
              RECOMMENDED • RYMA LENDING MODEL
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--text-main)]">RYMA Resource Lending & Managed SOC</h3>
                <p className="text-xs text-emerald-400 font-mono">Zero Payroll Risk • 100% Certified Talent</p>
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-main)] block">60%+ Net Financial Cost Reduction</strong>
                  Pay only for the managed tools and lent resource tier you actually use. Zero benefits or taxes.
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-main)] block">Instant Turnkey Deployment</strong>
                  Pre-vetted, certified L1–L3 engineers for Netskope, Zscaler, Crowdstrike, Palo Alto assigned in under 48h.
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-main)] block">Zero Attrition Risk & Instant Backup</strong>
                  Full institutional redundancy—if a resource is unavailable, an equally certified engineer steps in seamlessly.
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--text-muted)]">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[var(--text-main)] block">Includes 24/7 Managed SOC & SLA</strong>
                  Continuous day-to-day management, policy optimization, and 15-minute emergency L3 troubleshooting.
                </div>
              </li>
            </ul>

            <div className="pt-6 border-t border-emerald-500/30 flex justify-between items-center">
              <span className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-mono font-semibold">RYMA Lend Price:</span>
              <span className="text-3xl font-black text-emerald-400 font-mono">${rymaLendingCost.toLocaleString()}/yr</span>
            </div>
          </div>

        </div>

        {/* Interactive Savings Calculator */}
        <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-xl">
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-between border-b border-[var(--border-color)] pb-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-[var(--text-main)] flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-cyan-400" />
                Interactive Manpower & Cost Efficiency Calculator
              </h3>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                Adjust parameters to see how much your enterprise saves by lending resources instead of hiring.
              </p>
            </div>
            
            <div className="px-6 py-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-blue-500/10 border border-emerald-500/30 text-center">
              <div className="text-xs text-[var(--text-muted)] font-mono uppercase">Calculated Annual Savings</div>
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono">
                ${annualSavings.toLocaleString()} <span className="text-lg font-bold">({savingsPct}% Saved)</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Slider 1: Tools Managed */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-[var(--text-main)]">Security Tools Managed:</label>
                <span className="text-sm font-bold text-cyan-400 font-mono px-2.5 py-0.5 rounded bg-cyan-400/10 border border-cyan-400/30">
                  {toolCount} Platforms
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={toolCount}
                onChange={(e) => setToolCount(parseInt(e.target.value))}
                className="w-full h-2 bg-[var(--bg-secondary)] rounded-lg appearance-none cursor-pointer accent-cyan-400 border border-[var(--border-color)]"
              />
              <p className="text-xs text-[var(--text-muted)]">
                (e.g., Netskope + Crowdstrike + Palo Alto)
              </p>
            </div>

            {/* Slider 2: Engineers Needed */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-[var(--text-main)]">In-House Engineers Needed:</label>
                <span className="text-sm font-bold text-cyan-400 font-mono px-2.5 py-0.5 rounded bg-cyan-400/10 border border-cyan-400/30">
                  {engineersNeeded} FTEs
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                value={engineersNeeded}
                onChange={(e) => setEngineersNeeded(parseInt(e.target.value))}
                className="w-full h-2 bg-[var(--bg-secondary)] rounded-lg appearance-none cursor-pointer accent-cyan-400 border border-[var(--border-color)]"
              />
              <p className="text-xs text-[var(--text-muted)]">
                Equivalent full-time staff required for coverage
              </p>
            </div>

            {/* Selector 3: Shift Coverage */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-[var(--text-main)] block">Required Support Window:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setCoverageType('8x5')}
                  className={`py-2.5 px-4 rounded-xl border text-sm font-bold transition-all ${
                    coverageType === '8x5'
                      ? 'border-cyan-400 bg-cyan-400/20 text-cyan-400 shadow-glow-cyan'
                      : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                  }`}
                >
                  8x5 Business Hours
                </button>
                <button
                  onClick={() => setCoverageType('24x7')}
                  className={`py-2.5 px-4 rounded-xl border text-sm font-bold transition-all ${
                    coverageType === '24x7'
                      ? 'border-emerald-400 bg-emerald-400/20 text-emerald-400 shadow-glow-green'
                      : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                  }`}
                >
                  24/7/365 Managed SOC
                </button>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Includes L1-L3 triage & incident commanders
              </p>
            </div>

          </div>

          {/* Action CTA Banner */}
          <div className="mt-8 pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-amber-400 shrink-0" />
              <span className="text-xs sm:text-sm text-[var(--text-muted)]">
                Lend resources per month, quarter, or year. Cancel or adjust capacity anytime with 0 exit friction.
              </span>
            </div>

            <button
              onClick={onOpenModal}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-extrabold text-sm shrink-0 hover:scale-105 transition-transform"
            >
              Get Custom Resource Lending Quote
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
