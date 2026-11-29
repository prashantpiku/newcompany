'use client';

import React from 'react';
import { 
  FileCheck, 
  Scale, 
  ShieldAlert, 
  Lock, 
  Landmark, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface ComplianceSectionProps {
  onOpenModal: () => void;
}

export default function ComplianceSection({ onOpenModal }: ComplianceSectionProps) {
  const frameworks = [
    {
      icon: ShieldCheck,
      name: 'ISO/IEC 27001:2022',
      badge: 'Information Security Mgmt',
      scope: 'Global ISMS Standard',
      description: 'Comprehensive design, gap assessment, Annex A control implementation, and stage 1 & 2 audit certification readiness.',
      coverage: ['Risk Assessment Methodology', 'Security Policy Architecture', 'Access Control & Cryptography', 'Internal Audit & Surveillance Readiness']
    },
    {
      icon: Lock,
      name: 'SOC 2 (Type I & Type II)',
      badge: 'Trust Services Criteria',
      scope: 'SaaS & Cloud Providers',
      description: 'Preparation for AICPA SOC 2 examinations across Security, Availability, Processing Integrity, Confidentiality, and Privacy.',
      coverage: ['Continuous Control Monitoring', 'Vendor & Third-Party Risk (TPRM)', 'Change Management Audits', 'Evidence Collection Automation']
    },
    {
      icon: FileCheck,
      name: 'NIST CSF 2.0 & SP 800-53',
      badge: 'Federal & Enterprise Standard',
      scope: 'Enterprise Risk Framework',
      description: 'Aligning enterprise controls across Identify, Protect, Detect, Respond, Recover, and the newly added Govern function.',
      coverage: ['Maturity Model Scoring', 'Zero Trust Architecture Alignment', 'Supply Chain Risk Management', 'Incident Response Playbooks']
    },
    {
      icon: Scale,
      name: 'DPDP Act (India) & GDPR (EU)',
      badge: 'Statutory Privacy Law',
      scope: 'Data Protection & Sovereignty',
      description: 'Data mapping, consent governance, Data Protection Officer (DPO) advisory, cross-border transfer rules, and statutory rights handling.',
      coverage: ['Data Discovery & Classification', 'Data Principal Notice Management', 'Breach Notification Protocols (6-Hour)', 'Privacy Impact Assessments (DPIA)']
    },
    {
      icon: Landmark,
      name: 'RBI Cyber Security & SEBI CS',
      badge: 'Banking & Financial Regulations',
      scope: 'BFSI & Fintech Compliance',
      description: 'Mandatory control validation for scheduled commercial banks, NBFCs, payment system operators, and stock brokers.',
      coverage: ['Board Cybersecurity Reporting', 'Continuous SOC Baselining', 'Air-Gapped Backup Validation', 'Third-Party Forensic Audits']
    },
    {
      icon: ShieldAlert,
      name: 'PCI DSS 4.0 & HIPAA',
      badge: 'Cardholder & Healthcare Security',
      scope: 'Regulated Data Environments',
      description: 'Securing Cardholder Data Environments (CDE) and Electronic Protected Health Information (ePHI) with strict technical controls.',
      coverage: ['Network Segmentation Testing', 'MFA for all Console Access', 'Web Application Firewall Enforcement', 'Continuous Vulnerability Scans']
    }
  ];

  return (
    <section id="compliance" className="py-24 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-safety text-xs font-semibold uppercase tracking-wider mb-4">
              Governance, Risk & Compliance (GRC)
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Regulatory Compliance & Audit Readiness
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Cybersecurity is inseparable from governance. RYMA translates complex statutory mandates and 
              international frameworks into actionable, audit-proof technical architectures.
            </p>
          </div>

          <button
            onClick={onOpenModal}
            className="self-start md:self-auto px-5 py-2.5 rounded-lg text-xs font-bold bg-[#FF5A1F] text-white hover:bg-[#E04810] transition-colors shrink-0"
          >
            Schedule Compliance Gap Assessment
          </button>
        </div>

        {/* Frameworks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {frameworks.map((fw, idx) => {
            const Icon = fw.icon;
            return (
              <div
                key={idx}
                className="enterprise-card rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#FF5A1F]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                      {fw.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    {fw.name}
                  </h3>
                  <div className="text-xs font-medium text-[#FF5A1F] mb-3">
                    {fw.scope}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                    {fw.description}
                  </p>

                  <div className="pt-4 border-t border-[var(--border-color)] space-y-2">
                    {fw.coverage.map((cItem, cIdx) => (
                      <div key={cIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0 mt-0.5" />
                        <span>{cItem}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-[var(--border-color)]">
                  <button
                    onClick={onOpenModal}
                    className="text-xs font-bold text-slate-900 dark:text-white hover:text-[#FF5A1F] dark:hover:text-[#FF5A1F] flex items-center gap-1.5 transition-colors"
                  >
                    <span>Request Audit Checklist</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Advisory Strip */}
        <div className="mt-12 p-6 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#FF5A1F]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Need an Emergency CERT-In or RBI Compliance Audit?</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Our certified auditors provide rapid gap analysis and remediation roadmaps within 48 hours.</p>
            </div>
          </div>
          <button
            onClick={onOpenModal}
            className="px-5 py-2.5 rounded-lg text-xs font-bold border border-slate-300 dark:border-slate-700 hover:border-[#FF5A1F] dark:hover:border-[#FF5A1F] transition-colors whitespace-nowrap"
          >
            Contact GRC Advisory Team
          </button>
        </div>

      </div>
    </section>
  );
}
