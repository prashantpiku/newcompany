'use client';

import React, { useState } from 'react';
import { 
  Calculator, 
  Check, 
  X, 
  HelpCircle, 
  TrendingDown, 
  Users, 
  Clock, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

interface LendVsHireCalculatorProps {
  onOpenModal: () => void;
}

export default function LendVsHireCalculator({ onOpenModal }: LendVsHireCalculatorProps) {
  const [engineersCount, setEngineersCount] = useState(3);
  const [tier, setTier] = useState<'l2' | 'l3'>('l2');

  // Realistic enterprise cost comparison model
  const inHouseBaseMonthly = tier === 'l2' ? 120000 : 220000; // in INR
  const inHouseRecruitmentOneTime = tier === 'l2' ? 180000 : 350000;
  const inHouseTrainingPerYear = tier === 'l2' ? 100000 : 200000;
  const inHouseBenefitsMonthly = inHouseBaseMonthly * 0.28; // PF, medical, seat, workstation

  // Annual in-house total for N engineers
  const annualInHouseTotal = (
    (inHouseBaseMonthly + inHouseBenefitsMonthly) * 12 * engineersCount +
    inHouseRecruitmentOneTime * engineersCount +
    inHouseTrainingPerYear * engineersCount
  );

  // RYMA Lend model (turnkey predictable monthly retainer, zero overhead)
  const rymaMonthlyPerEngineer = tier === 'l2' ? 78000 : 135000;
  const annualRymaTotal = rymaMonthlyPerEngineer * 12 * engineersCount;

  const annualSavings = annualInHouseTotal - annualRymaTotal;
  const savingsPercent = Math.round((annualSavings / annualInHouseTotal) * 100);

  const formatCurrency = (val: number) => {
    return '₹' + (val / 100000).toFixed(1) + ' Lakhs';
  };

  const comparisonRows = [
    {
      factor: 'Deployment Speed',
      hire: '60–90 days (sourcing, interview rounds, notice periods)',
      lend: '24–72 hours (pre-vetted, certified engineers on stand-by)'
    },
    {
      factor: 'Turnover & Attrition Risk',
      hire: 'Enterprise absorbs 100% loss of knowledge & replacement cycle',
      lend: 'Zero attrition impact; RYMA provides immediate qualified shadow replacement'
    },
    {
      factor: 'OEM Certifications & Training',
      hire: 'Paid by enterprise (PCNSE, CCIE exams, annual lab subscriptions)',
      lend: 'Continuous OEM training and vendor certs maintained by RYMA'
    },
    {
      factor: 'Shift & 24×7 Coverage',
      hire: 'Requires min 5–8 FTEs to manage continuous rotation and leaves',
      lend: 'Shared or dedicated 24×7 NOC/SOC coverage with backed SLAs'
    },
    {
      factor: 'Tool Familiarity & Multi-Vendor',
      hire: 'Often single-vendor experienced; lacks breadth',
      lend: 'Cross-functional engineering pods (SASE + Firewalls + EDR + SIEM)'
    }
  ];

  return (
    <section id="calculator" className="py-24 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-safety text-xs font-semibold uppercase tracking-wider mb-4">
            Economic Efficiency & Co-Sourcing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Why Hire When You Can Lend?
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Hiring full-time cybersecurity engineers involves skyrocketing payrolls, high recruitment commissions, 
            rapid turnover, and expensive training. RYMA co-sourcing gives you instant access to enterprise talent at a fraction of the cost.
          </p>
        </div>

        {/* Interactive Calculator & Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls & Financial ROI card */}
          <div className="lg:col-span-6 enterprise-card rounded-2xl p-8 space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-900 dark:text-white">Required Engineering Pod Size:</span>
                <span className="font-mono text-xl font-bold text-[#FF5A1F]">{engineersCount} Specialists</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={engineersCount}
                onChange={(e) => setEngineersCount(parseInt(e.target.value))}
                className="w-full accent-[#FF5A1F] h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                <span>1 Specialist</span>
                <span>5 Specialists</span>
                <span>10 Specialists</span>
              </div>
            </div>

            {/* Seniority Tier Selection */}
            <div>
              <span className="text-sm font-bold text-slate-900 dark:text-white block mb-3">Seniority & Focus:</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTier('l2')}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    tier === 'l2'
                      ? 'border-[#FF5A1F] bg-[#FF5A1F]/5 text-slate-900 dark:text-white'
                      : 'border-[var(--border-color)] bg-[var(--bg-primary)] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold">L2 Operations Engineer</div>
                  <div className="text-[11px] text-slate-500">Day-2 policies, troubleshooting & monitoring</div>
                </button>
                <button
                  onClick={() => setTier('l3')}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    tier === 'l3'
                      ? 'border-[#FF5A1F] bg-[#FF5A1F]/5 text-slate-900 dark:text-white'
                      : 'border-[var(--border-color)] bg-[var(--bg-primary)] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold">L3 Lead / Architect</div>
                  <div className="text-[11px] text-slate-500">Turnkey rollouts, complex escalations, GRC</div>
                </button>
              </div>
            </div>

            {/* Results breakdown */}
            <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-[var(--border-color)] space-y-4">
              <div className="flex justify-between items-center text-xs pb-3 border-b border-[var(--border-color)]">
                <span className="text-slate-600 dark:text-slate-400">Traditional In-House FTE Annual Cost:</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{formatCurrency(annualInHouseTotal)}/yr</span>
              </div>
              <div className="flex justify-between items-center text-xs pb-3 border-b border-[var(--border-color)]">
                <span className="text-slate-600 dark:text-slate-400">RYMA Specialist Lending Annual Cost:</span>
                <span className="font-mono font-bold text-[#FF5A1F]">{formatCurrency(annualRymaTotal)}/yr</span>
              </div>

              {/* Annual Savings Headline */}
              <div className="pt-2 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Estimated Annual OpEx Savings</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                    {formatCurrency(annualSavings)}
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-mono text-sm font-bold border border-emerald-300 dark:border-emerald-700">
                  Save {savingsPercent}%
                </div>
              </div>
            </div>

            <button
              onClick={onOpenModal}
              className="w-full py-3.5 rounded-lg text-sm font-bold bg-[#FF5A1F] text-white hover:bg-[#E04810] transition-colors flex items-center justify-center gap-2"
            >
              Request Custom Talent Pod Proposal
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Qualitative Comparison Table */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Operational Realities: Full-Time Hiring vs. RYMA Co-Sourcing
            </h3>
            
            <div className="space-y-3">
              {comparisonRows.map((row, idx) => (
                <div 
                  key={idx}
                  className="enterprise-card rounded-xl p-5"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]"></span>
                    {row.factor}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 rounded bg-red-50/60 dark:bg-red-950/20 border border-red-200/50 dark:border-red-900/30 text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-red-600 dark:text-red-400 block mb-1">In-House FTE:</span>
                      {row.hire}
                    </div>
                    <div className="p-2.5 rounded bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400 block mb-1">RYMA Lending:</span>
                      {row.lend}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
