'use client';

import React from 'react';
import { 
  ShieldAlert, 
  Search, 
  Terminal, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  Activity
} from 'lucide-react';

interface SocTiersProps {
  onOpenModal: () => void;
}

export default function SocTiers({ onOpenModal }: SocTiersProps) {
  const tiers = [
    {
      level: 'Tier 1',
      title: 'Triage & Alert Verification',
      role: '24×7 Eyes-on-Glass Monitoring',
      sla: '< 15 Min SLA',
      icon: ShieldAlert,
      description: 'Continuous ingest and first-pass triage of alerts streaming from your EDR, SIEM, Firewalls, and Cloud Workloads.',
      tasks: [
        'Real-time alert queue filtering & noise elimination',
        'Verification of true-positives vs false-alarms',
        'Initial host and user context enrichment',
        'Immediate ticketing and escalation to Tier 2'
      ],
      deliverable: 'Clean, verified incident tickets with preliminary impact scoring.'
    },
    {
      level: 'Tier 2',
      title: 'Deep Investigation & Scoping',
      role: 'Incident Response & Containment',
      sla: '< 30 Min SLA',
      icon: Search,
      highlight: true,
      description: 'Senior incident handlers correlating multi-stage attack vectors across network logs, endpoint telemetry, and identity trails.',
      tasks: [
        'Endpoint isolation & compromised account disablement',
        'Process tree execution & command-line decoding',
        'Lateral movement detection and scope mapping',
        'Mitigation guidance and active firewall IP blocking'
      ],
      deliverable: 'Contained threat perimeter, detailed attack timeline, and actionable remediation.'
    },
    {
      level: 'Tier 3',
      title: 'Threat Hunting & Forensics',
      role: 'Advanced Cyber Defense & Engineering',
      sla: '< 1 Hr SLA',
      icon: Terminal,
      description: 'Principal forensic analysts and detection engineers handling advanced persistent threats (APT), malware reverse engineering, and custom detection.',
      tasks: [
        'Proactive threat hunting aligned with MITRE ATT&CK',
        'Memory dump analysis and malware payload unpacking',
        'Root-cause forensic reporting for regulatory reporting',
        'Custom SIEM/EDR detection rule engineering'
      ],
      deliverable: 'Comprehensive forensic RCA report, IOC feeds, and customized defense rules.'
    }
  ];

  return (
    <section id="soc" className="py-24 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-safety text-xs font-semibold uppercase tracking-wider mb-4">
              Managed Cyber Defense
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              24×7 Managed SOC: Level 1 to Level 3 Tiers
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Building an internal round-the-clock SOC requires a minimum of 8–10 dedicated analysts plus tooling. 
              RYMA provides turnkey, SLA-backed SOC operations integrated directly into your existing telemetry stack.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              GLOBAL SOC ACTIVE
            </span>
          </div>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => {
            const Icon = tier.icon;
            return (
              <div
                key={idx}
                className={`enterprise-card rounded-xl p-8 flex flex-col justify-between relative ${
                  tier.highlight ? 'border-[#FF5A1F] shadow-md ring-1 ring-[#FF5A1F]/20' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#FF5A1F]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-500 uppercase">{tier.level}</span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#FF5A1F]/10 text-[#FF5A1F] font-semibold border border-[#FF5A1F]/20">
                        {tier.sla}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                    {tier.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#FF5A1F] mb-4">
                    {tier.role}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {tier.description}
                  </p>

                  <div className="pt-4 border-t border-[var(--border-color)] space-y-2.5 mb-6">
                    <div className="text-[11px] font-mono uppercase font-bold text-slate-500">Key Operational Duties:</div>
                    {tier.tasks.map((task, tIdx) => (
                      <div key={tIdx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0 mt-0.5" />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[var(--border-color)]">
                  <div className="text-[11px] text-slate-500 mb-4 bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded border border-[var(--border-color)]">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Output: </span>
                    {tier.deliverable}
                  </div>
                  <button
                    onClick={onOpenModal}
                    className="w-full py-2.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-[#FF5A1F] text-slate-800 hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-[#FF5A1F] dark:hover:text-white transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Deploy {tier.level} Pod</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
