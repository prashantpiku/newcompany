'use client';

import React from 'react';
import { Users, Award, ShieldCheck, CheckCircle2, Clock, Zap, ArrowRight, Network } from 'lucide-react';

interface ResourceLendingProps {
  onOpenModal: () => void;
}

export default function ResourceLending({ onOpenModal }: ResourceLendingProps) {
  const resourceRoles = [
    {
      title: 'Enterprise Network Implementation Architect',
      tools: 'Cisco Catalyst/Nexus, Arista EOS, Juniper Junos, Meraki',
      certs: ['CCIE Infrastructure', 'CCNP Enterprise', 'ACNA / JNCIP'],
      experience: '10+ Years Network Architecture',
      lendingModel: 'Dedicated or Project Basis',
      desc: 'Expert SD-WAN branch interconnectivity, BGP/OSPF core routing, 802.1X NAC (Cisco ISE), and VXLAN EVPN datacenter fabrics.'
    },
    {
      title: 'SASE Solutions Architect & Engineer',
      tools: 'Netskope, Zscaler, Prisma Access',
      certs: ['NSK200', 'ZCCA/ZCCP', 'PCNSE'],
      experience: '7+ Years Enterprise SASE',
      lendingModel: 'Dedicated or Fractional (20h/wk)',
      desc: 'Expert steering policy design, CASB DLP rule creation, ZTNA app connector deployment, and DEM optimization.'
    },
    {
      title: 'Endpoint Security & EDR Threat Hunter',
      tools: 'CrowdStrike Falcon, Trellix ENS, Trend Micro',
      certs: ['CCFA', 'CCFH', 'CySA+'],
      experience: '6+ Years EDR/XDR Response',
      lendingModel: 'Dedicated or On-Call 24/7',
      desc: 'Real-Time Response (RTR) host containment, custom IOA/IOC rule writing, ePO orchestration, and malware analysis.'
    },
    {
      title: 'Next-Gen Firewall & Security Specialist',
      tools: 'Palo Alto Panorama, CheckPoint, Fortinet',
      certs: ['PCNSE', 'CCSE', 'NSE 7'],
      experience: '8+ Years Firewall Engineering',
      lendingModel: 'Dedicated Full-Time Resource',
      desc: 'Complex HA cluster maintenance, SSL decryption rollout, rulebase audit & optimization, and SD-WAN path routing.'
    },
    {
      title: 'NOC & SOC Managed Operations Team (L1–L3)',
      tools: 'All Managed Network & Security Platforms',
      certs: ['CCNA', 'CCNP', 'CISSP', 'GCIH', 'Security+'],
      experience: '24/7 Shift Rotas Covered',
      lendingModel: 'Managed Operations Service',
      desc: 'Round-the-clock link/alert monitoring (L1), deep investigation & containment (L2), and emergency core escalation (L3).'
    }
  ];

  return (
    <section id="lend-resource" className="py-20 md:py-28 relative bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase tracking-wider font-semibold">
            <Users className="w-4 h-4" />
            On-Demand Certified Cyber & Network Talent Pool
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--text-main)]">
            Lend Certified Engineers <br />
            <span className="text-cyan-400">On-Demand, Exactly When Needed</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            Avoid 6-month recruitment cycles and $180k+ annual salaries per engineer. Lend pre-vetted, certified network architects and security specialists with flexible monthly or project commitments.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {resourceRoles.map((role, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-md hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    {role.lendingModel}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] font-mono">
                    Exp: {role.experience}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[var(--text-main)] mb-2">{role.title}</h3>
                <p className="text-xs font-mono font-bold text-cyan-400 mb-4">{role.tools}</p>
                <p className="text-sm text-[var(--text-muted)] mb-6 leading-relaxed">{role.desc}</p>

                {/* Certifications Badges */}
                <div className="space-y-2 mb-6">
                  <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider block font-semibold">
                    Certifications Held:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {role.certs.map((cert, cIdx) => (
                      <span
                        key={cIdx}
                        className="px-2.5 py-1 rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-400 text-xs font-mono font-bold flex items-center gap-1"
                      >
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={onOpenModal}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-extrabold text-xs sm:text-sm hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                Lend This Resource Profile
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
