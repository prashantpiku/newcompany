'use client';

import React from 'react';
import { 
  Wrench, 
  AlertTriangle, 
  Network, 
  ShieldX, 
  Workflow, 
  Clock, 
  ArrowRight,
  LifeBuoy
} from 'lucide-react';

interface TroubleshootingSectionProps {
  onOpenModal: () => void;
}

export default function TroubleshootingSection({ onOpenModal }: TroubleshootingSectionProps) {
  const commonEscalations = [
    {
      title: 'SASE & ZTNA Traffic Anomalies',
      problem: 'Intermittent application disconnects, PAC file routing conflicts, and user latency via cloud security brokers.',
      resolution: 'Deep packet triage, SSL inspection bypass tuning, and MTU/MSS clamping adjustments across global POPs.',
      oem: 'Netskope • Zscaler • Prisma Access'
    },
    {
      title: 'Next-Gen Firewall Cluster Failover Drops',
      problem: 'State table desynchronization during HA active/passive cutover, dropped VoIP sessions, and asymmetric routing.',
      resolution: 'Heartbeat link tuning, session synchronization verification, and Gratuitous ARP parameter optimization.',
      oem: 'Palo Alto Panorama • FortiGate • Check Point'
    },
    {
      title: 'Endpoint Sensor Fleet Blindspots',
      problem: 'Sensor version conflicts with OS patches, kernel panics on legacy servers, and uncontrolled bandwidth ingestion.',
      resolution: 'Canary rollout automation, memory dump analysis, and IOA/IOC exclusion baselining without lowering security posture.',
      oem: 'CrowdStrike Falcon • Trellix ENS • Trend Micro'
    },
    {
      title: 'BGP Route Flapping & SD-WAN Brownouts',
      problem: 'Flapping IPSec tunnels over dual ISP uplinks, degraded QoS for real-time video, and route loops.',
      resolution: 'BGP timer tuning (Hold Time / Keepalive), SLA jitter path-selection re-weighting, and prefix-list cleanup.',
      oem: 'Cisco Viptela • Arista CloudVision • Juniper Mist'
    }
  ];

  return (
    <section className="py-24 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-safety text-xs font-semibold uppercase tracking-wider mb-4">
              Critical Engineering Support
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Post-Implementation Troubleshooting & P1 War-Rooms
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              When standard vendor documentation falls short during live enterprise outages, our seasoned Level 3 engineers 
              step in to isolate, debug, and remediate the issue alongside your OEM support contracts.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="p-2 rounded-lg bg-orange-50 text-[#FF5A1F] dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800">
              <LifeBuoy className="w-5 h-5" />
            </span>
            <div className="text-xs">
              <div className="font-bold text-slate-900 dark:text-white">Emergency TAC Escalation</div>
              <div className="text-slate-500">24×7 Escalation Desk</div>
            </div>
          </div>
        </div>

        {/* Escalation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {commonEscalations.map((item, idx) => (
            <div
              key={idx}
              className="enterprise-card rounded-xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-semibold text-[#FF5A1F] uppercase tracking-wider">
                    {item.oem}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    SLA ESCALATION
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  {item.title}
                </h3>

                <div className="space-y-3 text-xs mb-6">
                  <div className="p-3 rounded bg-red-50/70 dark:bg-red-950/20 border border-red-200/50 dark:border-red-900/30 text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-red-600 dark:text-red-400 block mb-1">Issue Symptom:</span>
                    {item.problem}
                  </div>
                  <div className="p-3 rounded bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 block mb-1">RYMA Engineering Resolution:</span>
                    {item.resolution}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between">
                <span className="text-xs text-slate-500">Root-Cause Analysis (RCA) delivered with every fix</span>
                <button
                  onClick={onOpenModal}
                  className="text-xs font-bold text-[#FF5A1F] hover:text-[#E04810] flex items-center gap-1 transition-colors"
                >
                  <span>Engage Level 3 Support</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
