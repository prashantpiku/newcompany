'use client';

import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface LendVsHireCalculatorProps {
  onOpenModal: () => void;
}

export default function LendVsHireCalculator({ onOpenModal }: LendVsHireCalculatorProps) {
  const [engineersCount, setEngineersCount] = useState(3);
  const [tier, setTier] = useState<'l2' | 'l3'>('l2');

  // Realistic enterprise cost comparison model in INR
  const inHouseBaseMonthly = tier === 'l2' ? 120000 : 220000;
  const inHouseRecruitmentOneTime = tier === 'l2' ? 180000 : 350000;
  const inHouseTrainingPerYear = tier === 'l2' ? 100000 : 200000;
  const inHouseBenefitsMonthly = inHouseBaseMonthly * 0.28;

  const annualInHouseTotal = (
    (inHouseBaseMonthly + inHouseBenefitsMonthly) * 12 * engineersCount +
    inHouseRecruitmentOneTime * engineersCount +
    inHouseTrainingPerYear * engineersCount
  );

  const rymaMonthlyPerEngineer = tier === 'l2' ? 78000 : 135000;
  const annualRymaTotal = rymaMonthlyPerEngineer * 12 * engineersCount;

  const annualSavings = annualInHouseTotal - annualRymaTotal;
  const savingsPercent = Math.round((annualSavings / annualInHouseTotal) * 100);

  const formatCurrency = (val: number) => {
    return '₹' + (val / 100000).toFixed(1) + ' Lakhs';
  };

  const comparisonRows = [
    {
      factor: 'Deployment Velocity',
      hire: '60–90 days (interview cycles, background checks, notice periods)',
      lend: '24–72 hours (pre-vetted, certified engineers on stand-by)'
    },
    {
      factor: 'Turnover & Attrition',
      hire: 'Enterprise absorbs 100% loss of tribal knowledge & repeat fees',
      lend: 'Zero attrition impact; immediate qualified shadow replacement'
    },
    {
      factor: 'OEM Training & Labs',
      hire: 'Enterprise-funded (PCNSE, CCIE vouchers, annual lab fees)',
      lend: 'Continuous OEM certification maintained by RYMA Academy'
    },
    {
      factor: 'Shift & 24×7 Coverage',
      hire: 'Requires min 5–8 FTEs to manage leaves & weekend rotation',
      lend: 'Sovereign 24×7 NOC/SOC coverage with contractually backed SLAs'
    }
  ];

  return (
    <section id="calculator" className="py-24 border-b border-[#183325] bg-[#050E09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-[11px] font-mono uppercase tracking-wider mb-4 font-semibold">
            Capital Efficiency & Co-Sourcing
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F4F7F5] tracking-tight">
            Why Hire When You Can Lend?
          </h2>
          <p className="mt-3 text-base text-[#8CA395] font-light">
            Building internal cybersecurity teams incurs steep recruitment commissions, continuous training costs, 
            and painful attrition. RYMA co-sourcing gives you instant access to enterprise master architects at a predictable monthly retainer.
          </p>
        </div>

        {/* Interactive Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls */}
          <div className="lg:col-span-6 royal-card rounded-2xl p-8 space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-[#F4F7F5]">Required Pod Size:</span>
                <span className="font-mono text-xl font-bold text-[#E6CA85]">{engineersCount} Specialists</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={engineersCount}
                onChange={(e) => setEngineersCount(parseInt(e.target.value))}
                className="w-full accent-[#C5A059] h-2 bg-[#08140E] border border-[#183325] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#8CA395] font-mono mt-2">
                <span>1 Specialist</span>
                <span>5 Specialists</span>
                <span>10 Specialists</span>
              </div>
            </div>

            {/* Seniority Tier */}
            <div>
              <span className="text-xs font-mono font-bold text-[#F4F7F5] block mb-3">Seniority Tier:</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTier('l2')}
                  className={`p-3.5 rounded-lg border text-left transition-all ${
                    tier === 'l2'
                      ? 'border-[#C5A059] bg-[#0E1F16] text-[#F4F7F5]'
                      : 'border-[#183325] bg-[#08140E] text-[#8CA395]'
                  }`}
                >
                  <div className="text-xs font-mono font-bold">L2 Operations Specialist</div>
                  <div className="text-[11px] text-[#8CA395] mt-1">Day-2 policies, troubleshooting & monitoring</div>
                </button>
                <button
                  onClick={() => setTier('l3')}
                  className={`p-3.5 rounded-lg border text-left transition-all ${
                    tier === 'l3'
                      ? 'border-[#C5A059] bg-[#0E1F16] text-[#F4F7F5]'
                      : 'border-[#183325] bg-[#08140E] text-[#8CA395]'
                  }`}
                >
                  <div className="text-xs font-mono font-bold">L3 Lead / Master Architect</div>
                  <div className="text-[11px] text-[#8CA395] mt-1">Turnkey rollouts, complex escalations, GRC</div>
                </button>
              </div>
            </div>

            {/* Financial Results */}
            <div className="p-6 rounded-xl bg-[#08140E] border border-[#183325] space-y-4">
              <div className="flex justify-between items-center text-xs pb-3 border-b border-[#183325]">
                <span className="text-[#8CA395]">In-House FTE Annual Cost:</span>
                <span className="font-mono font-bold text-[#F4F7F5]">{formatCurrency(annualInHouseTotal)}/yr</span>
              </div>
              <div className="flex justify-between items-center text-xs pb-3 border-b border-[#183325]">
                <span className="text-[#8CA395]">RYMA Specialist Retainer:</span>
                <span className="font-mono font-bold text-[#E6CA85]">{formatCurrency(annualRymaTotal)}/yr</span>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8CA395]">Estimated Annual OpEx Savings</div>
                  <div className="text-3xl font-serif font-extrabold text-[#34D399]">
                    {formatCurrency(annualSavings)}
                  </div>
                </div>
                <div className="px-3.5 py-1.5 rounded-full badge-emerald font-mono text-xs font-bold">
                  Save {savingsPercent}%
                </div>
              </div>
            </div>

            <button
              onClick={onOpenModal}
              className="w-full py-3.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-[#C5A059] via-[#E6CA85] to-[#C5A059] text-[#040A07] hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <span>Request Custom Pod Proposal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Qualitative Comparison Table */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-base font-serif font-bold text-[#F4F7F5] mb-2">
              Operational Realities: In-House FTE vs. RYMA Co-Sourcing
            </h3>
            
            <div className="space-y-3">
              {comparisonRows.map((row, idx) => (
                <div 
                  key={idx}
                  className="royal-card rounded-xl p-5"
                >
                  <div className="text-xs font-mono font-bold text-[#E6CA85] uppercase tracking-wider mb-2">
                    {row.factor}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded bg-[#08140E] border border-[#183325] text-[#8CA395]">
                      <span className="font-mono font-semibold text-rose-400 block mb-1">In-House FTE:</span>
                      {row.hire}
                    </div>
                    <div className="p-3 rounded bg-[#08140E] border border-[#183325] text-[#E2E8F0]">
                      <span className="font-mono font-semibold text-[#34D399] block mb-1">RYMA Lending:</span>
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
