'use client';

import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, Clock, Headphones, Zap, ArrowRight, Activity, Wrench } from 'lucide-react';

interface TroubleshootingProps {
  onOpenModal: () => void;
}

export default function TroubleshootingSection({ onOpenModal }: TroubleshootingProps) {
  const [selectedIssueCategory, setSelectedIssueCategory] = useState<string>('SASE');

  const troubleshootingCases = [
    {
      category: 'SASE',
      tool: 'Netskope & Zscaler',
      issue: 'User Traffic Steering Drops & ZPA Connector Failure',
      solution: 'Immediate L3 diagnostic of client steering tunnel, GRE/IPSec dead peer detection, and App Connector microsegmentation repair.',
      sla: '15 Mins'
    },
    {
      category: 'SASE',
      tool: 'Prisma Access',
      issue: 'GlobalProtect VPN Authentication & Panorama Sync Break',
      solution: 'Panorama config push repair, SAML identity token re-binding, and Gateway cluster health recovery.',
      sla: '15 Mins'
    },
    {
      category: 'Endpoint Security',
      tool: 'CrowdStrike Falcon',
      issue: 'Sensor False-Positive App Block & Real-Time Isolation Trigger',
      solution: 'Emergency Real-Time Response (RTR) intervention, hash whitelisting, and prevention policy override.',
      sla: '10 Mins'
    },
    {
      category: 'Endpoint Security',
      tool: 'Trellix & Trend Micro',
      issue: 'ePO Server Agent Desync & Apex Central Update Lock',
      solution: 'Agent GUID re-generation, repository mirror fix, and driver conflict resolution.',
      sla: '20 Mins'
    },
    {
      category: 'Firewall',
      tool: 'Palo Alto & CheckPoint',
      issue: 'High Availability (HA) Cluster Split-Brain & Session Drop',
      solution: 'HA heartbeat cable verification, sync link state repair, and session table force-resync.',
      sla: '15 Mins'
    },
    {
      category: 'Firewall',
      tool: 'Fortinet FortiGate',
      issue: 'SD-WAN SLA Link Flapping & BGP Route Flap',
      solution: 'Performance SLA threshold recalibration, BGP hold timer adjustment, and ASIC offload check.',
      sla: '15 Mins'
    }
  ];

  return (
    <section id="troubleshooting" className="py-20 md:py-28 relative bg-[var(--bg-secondary)] border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-mono uppercase tracking-wider font-semibold">
            <ShieldAlert className="w-4 h-4" />
            Post-Implementation Support
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--text-main)]">
            Any Level Troubleshooting <br />
            <span className="text-red-400">Post-Implementation</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            When security tools break down or cause production outages, internal teams often spend days stuck in vendor support queues. RYMA's certified engineers resolve incidents in minutes.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-3 mb-10">
          {['SASE', 'Endpoint Security', 'Firewall'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedIssueCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                selectedIssueCategory === cat
                  ? 'bg-red-500 text-white shadow-lg shadow-red-500/20'
                  : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {cat} Incidents
            </button>
          ))}
        </div>

        {/* Issue Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {troubleshootingCases
            .filter((item) => item.category === selectedIssueCategory)
            .map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-red-500/20 bg-[var(--glass-bg)] backdrop-blur-md space-y-4 hover:border-red-500/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded border border-red-500/20">
                    {item.tool}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    SLA: {item.sla}
                  </span>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                    {item.issue}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                    <strong className="text-[var(--text-main)] font-semibold">RYMA Resolution: </strong>
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
        </div>

        {/* Emergency Callout Box */}
        <div className="p-8 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-emerald-500/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-main)]">
              Facing an Active Security Tool Outage Right Now?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Dispatch an L3 certified Palo Alto, Netskope, Crowdstrike, or Zscaler engineer to your war room in under 15 minutes.
            </p>
          </div>

          <button
            onClick={onOpenModal}
            className="px-8 py-4 rounded-xl bg-red-500 text-white font-extrabold text-sm shrink-0 hover:bg-red-600 shadow-lg shadow-red-500/30 hover:scale-105 transition-all flex items-center gap-2"
          >
            <Zap className="w-4 h-4" />
            Dispatch Emergency L3 Engineer
          </button>
        </div>

      </div>
    </section>
  );
}
