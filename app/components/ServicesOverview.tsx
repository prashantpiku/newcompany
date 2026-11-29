'use client';

import React from 'react';
import { 
  ShieldCheck, 
  Settings2, 
  Headphones, 
  Network, 
  FileCheck2, 
  TerminalSquare, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

interface ServicesOverviewProps {
  onOpenModal: () => void;
}

export default function ServicesOverview({ onOpenModal }: ServicesOverviewProps) {
  const servicePillars = [
    {
      icon: Settings2,
      category: 'Design & Deployment',
      title: 'Turnkey Implementation & Migration',
      description: 'End-to-end architecture design, zero-impact cutovers, high-availability cluster deployments, and cloud security integrations.',
      deliverables: [
        'Greenfield SASE, Firewall & SD-WAN rollout',
        'Legacy-to-Cloud migration & rule-base sanitization',
        'Gold standard hardening and automated health tests',
        'OEM best-practice configuration reviews'
      ]
    },
    {
      icon: Headphones,
      category: 'Managed Operations',
      title: 'Day-to-Day Administration & Lifecycle',
      description: 'Proactive management of security infrastructure without burdening internal teams with routine operational overhead.',
      deliverables: [
        'Policy updates, NAT rules, URL & App-ID filtering',
        'Signature updates, OS patch management & hotfixes',
        'SSL certificate rotations and license lifecycle tracking',
        'Automated configuration backup and drift detection'
      ]
    },
    {
      icon: TerminalSquare,
      category: 'Incident & Escalation',
      title: 'Post-Implementation Troubleshooting',
      description: 'Rapid resolution for complex Layer 3 to Layer 7 issues, latency anomalies, VPN tunnel drops, and false-positive blocks.',
      deliverables: [
        'P1/P2 critical incident war-room coordination',
        'Deep packet inspection & TCP dump triage',
        'Direct OEM TAC escalation (Priority 1 handling)',
        'Root Cause Analysis (RCA) and preventive action plans'
      ]
    },
    {
      icon: Network,
      category: 'Network Operations',
      title: 'Enterprise NOC & Network Implementation',
      description: 'Full-lifecycle routing, switching, data center fabrics, and wireless management across multi-vendor networks.',
      deliverables: [
        'Cisco, Arista & Juniper campus/DC implementation',
        'BGP/OSPF tuning, SD-WAN mesh and QoS policies',
        '24×7 link monitoring, packet loss & jitter tracking',
        'Firmware compliance and configuration rollback'
      ]
    },
    {
      icon: ShieldCheck,
      category: 'Cyber Defense',
      title: 'Managed SOC & Incident Response',
      description: 'Round-the-clock threat monitoring, SIEM correlation, triage, and threat containment with SLA-backed response times.',
      deliverables: [
        '24×7 L1 event monitoring & alarm validation',
        'L2 deep-dive investigation & threat correlation',
        'L3 advanced threat hunting, malware forensics & IR',
        'Continuous SIEM/EDR detection rule fine-tuning'
      ]
    },
    {
      icon: FileCheck2,
      category: 'GRC & Governance',
      title: 'Compliance, Audits & Zero Trust Advisory',
      description: 'Strategic advisory, risk gap analysis, audit readiness, and compliance posture validation against global frameworks.',
      deliverables: [
        'ISO 27001, SOC 2 Type II, NIST 800-53 gap analysis',
        'DPDP (India), GDPR (EU), HIPAA, PCI DSS 4.0 audits',
        'RBI Cyber Security Framework & CERT-In compliance',
        'Vulnerability Assessment & Penetration Testing (VAPT)'
      ]
    }
  ];

  return (
    <section id="services" className="py-24 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-safety text-xs font-semibold uppercase tracking-wider mb-4">
            Service Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            End-to-End Cyber Infrastructure Lifecycle Management
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            From architecture validation to post-implementation operations and round-the-clock SOC monitoring, 
            RYMA provides structured delivery models tailored to your security posture.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicePillars.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="enterprise-card rounded-xl p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#FF5A1F] border border-slate-200 dark:border-slate-700">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="border-t border-[var(--border-color)] pt-5 space-y-2.5">
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[var(--border-color)]">
                  <button
                    onClick={onOpenModal}
                    className="text-xs font-bold text-[#FF5A1F] hover:text-[#E04810] flex items-center gap-1.5 transition-colors group"
                  >
                    <span>Engage for this capability</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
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
