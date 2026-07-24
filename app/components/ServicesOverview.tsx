'use client';

import React from 'react';
import { Wrench, ShieldAlert, Cpu, Settings, CheckCircle2, RefreshCw, Zap, Headphones, Network, Activity } from 'lucide-react';

interface ServicesProps {
  onOpenModal: () => void;
}

export default function ServicesOverview({ onOpenModal }: ServicesProps) {
  const services = [
    {
      icon: Network,
      title: 'Networking Implementations & Architecture',
      subtitle: 'Enterprise SD-WAN, Datacenter Fabrics & ZTNA',
      description: 'Turnkey network engineering: greenfield deployment, SD-WAN branch interconnectivity, BGP/OSPF core routing, 802.1X NAC (Cisco ISE), and Zero Trust Network Architecture (ZTNA).',
      bullets: [
        'Enterprise Switching, Router & SD-WAN deployment (Cisco, Arista, Juniper)',
        'Datacenter spine-leaf fabrics (VXLAN EVPN) & Cloud VPC interconnectivity',
        '802.1X NAC, Microsegmentation & VPN replacement cutovers'
      ],
      color: 'border-blue-500/30 bg-blue-500/[0.03]',
      iconColor: 'text-blue-400'
    },
    {
      icon: Activity,
      title: 'Day-to-Day Operations Management',
      subtitle: 'Continuous Network & Security Infrastructure Hygiene',
      description: 'Full operational stewardship of your network switches, firewalls, and cloud security tools. We take care of daily VLAN adjustments, routing optimization, firmware patching, and bandwidth tuning.',
      bullets: [
        'Daily network configuration changes, VLAN provisioning & ACL updates',
        'Automated firmware updates, backups & config rollback verification',
        'Bandwidth utilization, QoS prioritization & SLA performance monitoring'
      ],
      color: 'border-emerald-500/30 bg-emerald-500/[0.03]',
      iconColor: 'text-emerald-400'
    },
    {
      icon: Headphones,
      title: 'Multi-Tiered Troubleshooting (L1–L3)',
      subtitle: '15-Minute Guaranteed NOC & SOC SLA',
      description: 'When BGP routes flap, WAN circuits drop, or SASE steering breaks, our certified network & security engineers diagnose and fix the root cause immediately with zero escalation delays.',
      bullets: [
        'Level 1: 24/7 Link monitoring, port diagnostics & initial triage',
        'Level 2: Packet trace analysis, SD-WAN failover & routing fixes',
        'Level 3: Core BGP/OSPF crisis repair & carrier/vendor ticket escalation'
      ],
      color: 'border-purple-500/30 bg-purple-500/[0.03]',
      iconColor: 'text-purple-400'
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 relative bg-[var(--bg-secondary)] border-y border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-mono uppercase tracking-wider font-semibold">
            <Wrench className="w-4 h-4" />
            Networking & Cybersecurity Services
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--text-main)]">
            Networking Implementation & <span className="text-blue-400">Operations Management</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            We don't just secure tools—we design, implement, operate, and troubleshoot your underlying enterprise network infrastructure and cloud connectivity 24/7/365.
          </p>
        </div>

        {/* 3 Main Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComp = service.icon;
            return (
              <div
                key={index}
                className={`p-8 rounded-3xl border ${service.color} backdrop-blur-md flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300 shadow-lg`}
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] flex items-center justify-center mb-6 shadow-inner">
                    <IconComp className={`w-7 h-7 ${service.iconColor}`} />
                  </div>

                  <h3 className="text-2xl font-extrabold text-[var(--text-main)] mb-1">{service.title}</h3>
                  <p className="text-xs font-mono font-bold text-cyan-400 mb-4">{service.subtitle}</p>

                  <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {service.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-xs text-[var(--text-main)] font-medium">
                        <CheckCircle2 className={`w-4 h-4 ${service.iconColor} shrink-0 mt-0.5`} />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={onOpenModal}
                  className="w-full py-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-cyan-400 text-xs font-bold text-[var(--text-main)] transition-colors"
                >
                  Request {service.title}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
