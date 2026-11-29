'use client';

import React from 'react';
import { Award, ArrowRight } from 'lucide-react';

interface ResourceLendingProps {
  onOpenModal: () => void;
}

export default function ResourceLending({ onOpenModal }: ResourceLendingProps) {
  const engineerRoles = [
    {
      title: 'Senior SASE & SSE Architect',
      experience: '7+ Years Exp',
      certs: ['Netskope Certified Cloud Security Admin', 'ZCCA-IA', 'Palo Alto PCNSE'],
      stack: 'Netskope, Zscaler (ZIA/ZPA), Prisma Access, Cisco Umbrella',
      model: 'Full-Time Dedicated or 20 hrs/week Co-Source',
      duties: 'Architects cloud security boundaries, inspects encrypted flows, tunes CASB policies, and handles high-touch executive escalations.'
    },
    {
      title: 'Principal Firewall & Perimeter Engineer',
      experience: '8+ Years Exp',
      certs: ['PCNSE', 'Fortinet NSE 7/8', 'Check Point CCSE'],
      stack: 'Palo Alto PA/Panorama, Fortinet FortiGate, Check Point Quantum',
      model: 'Full-Time Dedicated or Sprint-Based Cutover',
      duties: 'Manages HA firewalls, complex NAT transformations, IPS/IDS signatures, multi-VRF routing, and zero-downtime OS upgrades.'
    },
    {
      title: 'Senior Endpoint Detection & IR Specialist',
      experience: '6+ Years Exp',
      certs: ['CrowdStrike CCFA/CCFR', 'GIAC GCIH', 'Trend Micro Certified'],
      stack: 'CrowdStrike Falcon, Trellix ENS/ePO, Trend Micro Vision One, SentinelOne',
      model: 'Dedicated POD or Shift Escalation',
      duties: 'Deploys sensor fleets at scale, isolates active ransomware outbreaks, writes custom IOA prevention patterns, and triage incident telemetry.'
    },
    {
      title: 'Enterprise Network & SD-WAN Specialist',
      experience: '8+ Years Exp',
      certs: ['CCNP Enterprise', 'CCIE Routing & Switching', 'Arista ACE'],
      stack: 'Cisco Catalyst/Nexus, Meraki, Arista CloudVision, Juniper Mist',
      model: '24×7 NOC Rotation or Dedicated Architect',
      duties: 'Designs spine-leaf fabrics, configures dynamic BGP peering, balances SD-WAN mesh links, and eliminates packet loss anomalies.'
    },
    {
      title: 'Senior SIEM & SOC Detection Engineer',
      experience: '6+ Years Exp',
      certs: ['Microsoft Certified: Cybersecurity Architect (SC-100)', 'Splunk Core Certified Power User'],
      stack: 'Microsoft Sentinel, Splunk ES, IBM QRadar, Palo Alto XSIAM',
      model: 'Continuous SOC Pod or Dedicated Rule Engineer',
      duties: 'Develops custom KQL/SPL correlation rules, builds automated SOAR playbooks, cuts false-positive alert volume, and leads incident triage.'
    },
    {
      title: 'Enterprise MDM & Identity Administrator',
      experience: '5+ Years Exp',
      certs: ['Microsoft Certified: Identity & Access (SC-300)', 'CyberArk Defender'],
      stack: 'Scalefusion, 42Gears, ManageEngine Endpoint Central, CyberArk, SailPoint',
      model: 'Turnkey Rollout or Monthly Administration',
      duties: 'Enforces mobile device zero-touch provisioning, kiosk lockdowns, privileged access vaulting, and automated endpoint OS patching.'
    }
  ];

  return (
    <section id="lending" className="py-24 border-b border-[#183325] bg-[#040A07]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-[11px] font-mono uppercase tracking-wider mb-4 font-semibold">
              On-Demand Master Architects
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F4F7F5] tracking-tight">
              Pre-Vetted OEM Specialists on Demand
            </h2>
            <p className="mt-3 text-base text-[#8CA395] font-light">
              Skip 3-month recruiting bottlenecks. Onboard proven, certified cybersecurity and network engineering 
              pods ready to contribute from day one, backed by RYMA&apos;s internal senior architect network.
            </p>
          </div>

          <div className="flex items-center gap-4 self-start md:self-auto font-mono">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-[#F4F7F5]">Rapid Deployment</div>
              <div className="text-[11px] text-[#8CA395]">Onboards within 48 to 72 hours</div>
            </div>
            <button
              onClick={onOpenModal}
              className="px-5 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-gradient-to-r from-[#C5A059] to-[#E6CA85] text-[#040A07] hover:brightness-110 transition-colors"
            >
              Request Engineer Resumes
            </button>
          </div>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {engineerRoles.map((role, idx) => (
            <div
              key={idx}
              className="royal-card rounded-xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 font-mono">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#08140E] text-[#8CA395] border border-[#183325] font-semibold">
                    {role.experience}
                  </span>
                  <span className="text-[11px] font-medium text-[#34D399] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                    Available Now
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-[#F4F7F5] mb-2">
                  {role.title}
                </h3>

                <p className="text-xs text-[#8CA395] leading-relaxed mb-4">
                  {role.duties}
                </p>

                {/* Certifications */}
                <div className="mb-4">
                  <div className="text-[10px] font-mono uppercase font-bold text-[#8CA395] mb-1.5 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Key Certifications:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {role.certs.map((c, cIdx) => (
                      <span key={cIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#08140E] text-[#E2E8F0] border border-[#183325]">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stack */}
                <div className="mb-4 pt-3 border-t border-[#183325] font-mono">
                  <div className="text-[10px] uppercase font-bold text-[#8CA395] mb-1">Ecosystem:</div>
                  <div className="text-xs font-medium text-[#E6CA85]">{role.stack}</div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#183325] flex items-center justify-between">
                <div className="text-[11px] font-mono text-[#8CA395]">{role.model}</div>
                <button
                  onClick={onOpenModal}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-[#E6CA85] hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>Interview</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
