'use client';

import React from 'react';
import { LifeBuoy, ArrowRight } from 'lucide-react';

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
    <section className="py-24 border-b border-[#183325] bg-[#050E09]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-emerald text-[11px] font-mono uppercase tracking-wider mb-4 font-semibold">
              Critical Engineering Escalations
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F4F7F5] tracking-tight">
              Post-Implementation Troubleshooting & P1 War-Rooms
            </h2>
            <p className="mt-3 text-base text-[#8CA395] font-light">
              When vendor documentation falls short during live enterprise outages, our seasoned Level 3 engineers 
              isolate, debug, and remediate the root cause alongside OEM TAC channels.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <span className="p-2.5 rounded-lg bg-[#08140E] text-[#C5A059] border border-[#183325]">
              <LifeBuoy className="w-5 h-5" />
            </span>
            <div className="text-xs font-mono">
              <div className="font-bold text-[#F4F7F5]">Emergency TAC Escalation</div>
              <div className="text-[#8CA395]">24×7 War-Room Desk</div>
            </div>
          </div>
        </div>

        {/* Escalation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {commonEscalations.map((item, idx) => (
            <div
              key={idx}
              className="royal-card rounded-xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-semibold text-[#E6CA85] uppercase tracking-wider">
                    {item.oem}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#08140E] border border-[#183325] text-[#8CA395]">
                    SLA ESCALATION
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-[#F4F7F5] mb-3">
                  {item.title}
                </h3>

                <div className="space-y-3 text-xs mb-6">
                  <div className="p-3.5 rounded bg-[#08140E] border border-[#183325] text-[#8CA395]">
                    <span className="font-mono font-bold text-rose-400 block mb-1">Issue Symptom:</span>
                    {item.problem}
                  </div>
                  <div className="p-3.5 rounded bg-[#08140E] border border-[#183325] text-[#E2E8F0]">
                    <span className="font-mono font-bold text-[#34D399] block mb-1">RYMA Engineering Resolution:</span>
                    {item.resolution}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#183325] flex items-center justify-between">
                <span className="text-xs font-mono text-[#8CA395]">Root-Cause Analysis (RCA) delivered</span>
                <button
                  onClick={onOpenModal}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-[#E6CA85] hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>Engage L3 Support</span>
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
