'use client';

import React, { useState } from 'react';
import { Shield, Eye, AlertTriangle, Flame, Clock, Check, ArrowRight, UserCheck, ShieldAlert, Terminal } from 'lucide-react';

interface SocTiersProps {
  onOpenModal: () => void;
}

export default function SocTiers({ onOpenModal }: SocTiersProps) {
  const [activeTab, setActiveTab] = useState<'L1' | 'L2' | 'L3'>('L1');

  const socTiersData = {
    L1: {
      level: 'Level 1',
      title: '24/7 Real-Time Alert Triage & Signal Noise Filtering',
      targetAudience: 'First responder monitoring for all security tools',
      responseSLA: '5-Minute Initial Alert Triage SLA',
      responsibilities: [
        '24/7/365 continuous queue monitoring across EDR, SASE & Firewalls',
        'Noise suppression and false-positive filtering to prevent alert fatigue',
        'Initial alert severity tagging and threat validation',
        'Standard Operating Procedure (SOP) notification dispatch'
      ],
      deliverables: [
        'Validated alert tickets with context',
        'Initial user & IP enrichment details',
        'Daily SOC alert summary digest'
      ],
      analystProfile: 'Certified Junior SOC Analyst (CompTIA Security+, CEH)',
      badgeColor: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400'
    },
    L2: {
      level: 'Level 2',
      title: 'Deep Incident Investigation & Host/Network Containment',
      targetAudience: 'Intermediate threat investigation & active incident response',
      responseSLA: '15-Minute Containment & Remediation SLA',
      responsibilities: [
        'Root-cause analysis correlating logs across Netskope, Crowdstrike, Palo Alto, etc.',
        'Network isolation of compromised endpoints & user session termination',
        'Custom policy tuning to permanently block attack vectors',
        'Playbook execution for ransomware, phishing, and account takeover'
      ],
      deliverables: [
        'Comprehensive Incident Investigation Reports',
        'Endpoint containment & process kill confirmation',
        'IOC (Indicators of Compromise) extraction & blocklisting'
      ],
      analystProfile: 'Senior Incident Responder (CySA+, GCIH, CrowdStrike CCFA)',
      badgeColor: 'border-blue-500/30 bg-blue-500/10 text-blue-400'
    },
    L3: {
      level: 'Level 3',
      title: 'Advanced Threat Hunting, Forensics & Crisis Incident Command',
      targetAudience: 'Complex zero-day escalation & advanced threat hunting',
      responseSLA: 'Immediate Incident Commander War Room Bridge',
      responsibilities: [
        'Hypothesis-driven pro-active threat hunting across raw telemetry',
        'Reverse engineering of suspicious binaries & custom malware payloads',
        'Custom detection engineering (SIEM rules, YARA, Sigma rules)',
        'Direct CISO crisis communication & C-level briefing representation'
      ],
      deliverables: [
        'Executive Forensics & Root-Cause Post-Mortem',
        'Custom Detection Rules added to security tools',
        'Zero-day mitigation strategy & hardening roadmap'
      ],
      analystProfile: 'Principal Cyber Engineer / Lead Threat Hunter (CISSP, GREM, PCNSE)',
      badgeColor: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
    }
  };

  const currentTier = socTiersData[activeTab];

  return (
    <section id="soc-matrix" className="py-20 md:py-28 relative bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono uppercase tracking-wider font-semibold">
            <Shield className="w-4 h-4" />
            24/7 Managed SOC Operations
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--text-main)]">
            Multi-Tier Managed SOC <br />
            <span className="text-emerald-400">From Level 1 to Level 3</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            Whether you need round-the-clock Level 1 triage, Level 2 active containment, or Level 3 threat hunting, RYMA delivers tiered SOC coverage customized for your security tools.
          </p>
        </div>

        {/* Level Tabs (L1, L2, L3) */}
        <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto mb-10 p-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
          {(['L1', 'L2', 'L3'] as const).map((tierKey) => (
            <button
              key={tierKey}
              onClick={() => setActiveTab(tierKey)}
              className={`py-3.5 px-4 rounded-xl font-mono text-sm font-bold transition-all flex flex-col sm:flex-row items-center justify-center gap-2 ${
                activeTab === tierKey
                  ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-black shadow-glow-cyan'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <span className="text-xs uppercase font-extrabold font-sans">{tierKey === 'L1' ? 'Level 1' : tierKey === 'L2' ? 'Level 2' : 'Level 3'}</span>
              <span className="text-[10px] opacity-80 hidden sm:inline">
                {tierKey === 'L1' ? 'Triage' : tierKey === 'L2' ? 'Investigation' : 'Threat Hunting'}
              </span>
            </button>
          ))}
        </div>

        {/* Active Tier Detailed Display Box */}
        <div className="p-8 sm:p-10 rounded-3xl border border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-xl relative overflow-hidden">
          
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6 border-b border-[var(--border-color)] pb-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${currentTier.badgeColor}`}>
                  SOC {currentTier.level}
                </span>
                <span className="text-xs text-[var(--text-muted)] font-mono flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  SLA: {currentTier.responseSLA}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">{currentTier.title}</h3>
              <p className="text-xs text-[var(--text-muted)] mt-1 font-mono">{currentTier.targetAudience}</p>
            </div>

            <button
              onClick={onOpenModal}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-extrabold text-xs sm:text-sm shrink-0 hover:scale-105 transition-transform"
            >
              Deploy {currentTier.level} SOC Analysts
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Responsibilities */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                Core Operations & Responsibilities
              </h4>
              <ul className="space-y-3">
                {currentTier.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--text-main)]">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables & Staff Profile */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Key SOC Deliverables
                </h4>
                <ul className="space-y-2">
                  {currentTier.deliverables.map((del, i) => (
                    <li key={i} className="p-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs text-[var(--text-main)] font-semibold flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                      {del}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10">
                <div className="text-[11px] font-mono text-emerald-400 font-bold uppercase mb-1 flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" />
                  Lent Resource Profile
                </div>
                <div className="text-xs font-bold text-[var(--text-main)]">
                  {currentTier.analystProfile}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
