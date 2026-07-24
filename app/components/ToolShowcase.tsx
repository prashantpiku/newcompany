'use client';

import React, { useState } from 'react';
import { Cpu, ShieldCheck, Search, Wrench, Activity, Layers, CheckCircle2, ArrowRight, ExternalLink, Sliders, Network } from 'lucide-react';

export interface ToolItem {
  id: string;
  name: string;
  category: 'SASE' | 'Endpoint Security' | 'Firewall' | 'Networking & NOC';
  tagline: string;
  description: string;
  certifications: string[];
  capabilities: string[];
  dayToDayScope: string[];
  troubleshootingSLA: string;
  socSupportTier: string;
  colorGrad: string;
}

export const TOOLS_DATA: ToolItem[] = [
  // SASE CATEGORY
  {
    id: 'netskope',
    name: 'Netskope',
    category: 'SASE',
    tagline: 'Next-Gen Cloud SWG, CASB, ZTNA & Data Loss Prevention',
    description: 'Comprehensive cloud security platform providing real-time data and threat protection across SaaS, IaaS, and web traffic.',
    certifications: ['Netskope Certified Cloud Security Admin (NSK200)', 'Netskope Certified Cloud Security Architect'],
    capabilities: [
      'Cloud Access Security Broker (CASB)',
      'Next-Gen Secure Web Gateway (SWG)',
      'Netskope Private Access (ZTNA)',
      'Advanced Cloud DLP & Inline Threat Protection'
    ],
    dayToDayScope: [
      'Policy fine-tuning & false-positive elimination',
      'Tenant steering & client package deployments',
      'Continuous DLP rule updating & shadow IT discovery'
    ],
    troubleshootingSLA: '15-Minute L3 Support SLA for steering & policy outages',
    socSupportTier: 'L1 to L3 Full SOC Alert Integration',
    colorGrad: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'zscaler',
    name: 'Zscaler',
    category: 'SASE',
    tagline: 'ZIA (Internet Access) & ZPA (Private Access) Zero Trust Ecosystem',
    description: 'Industry-leading cloud security platform delivering zero trust access for workforce users, branches, and multi-cloud applications.',
    certifications: ['Zscaler Certified Cloud Administrator (ZCCA)', 'Zscaler Certified Cloud Professional (ZCCP)'],
    capabilities: [
      'Zscaler Internet Access (ZIA) Inline Security',
      'Zscaler Private Access (ZPA) App Micro-segmentation',
      'Zscaler Digital Experience (ZDX) Monitoring',
      'SSL/TLS Deep Packet Inspection & Sandbox'
    ],
    dayToDayScope: [
      'App Connector & ZPA Segment policy updates',
      'ZCC Agent health monitoring & upgrade rollouts',
      'URL filtering & Cloud Firewall rule optimization'
    ],
    troubleshootingSLA: '15-Minute SLA for ZPA Connector & ZIA steering incidents',
    socSupportTier: 'L1 Alert Monitoring, L2/L3 Root Cause Investigation',
    colorGrad: 'from-cyan-400 to-emerald-400'
  },
  {
    id: 'prisma-access',
    name: 'Prisma Access (Palo Alto)',
    category: 'SASE',
    tagline: 'Cloud-Delivered Security & Autonomous DEM',
    description: 'Palo Alto Networks flagship SSE/SASE solution bringing enterprise firewall capabilities to every remote user and edge location.',
    certifications: ['Palo Alto PCNSE (Network Security Engineer)', 'Palo Alto PCSAE'],
    capabilities: [
      'Cloud-Delivered NGFW Security (FWaaS)',
      'Autonomous Digital Experience Management (ADEM)',
      'GlobalProtect & Explicit Proxy Steered Security',
      'Zero Trust Network Access (ZTNA 2.0)'
    ],
    dayToDayScope: [
      'Prisma Access Panorama policy management',
      'Service connection & Remote Network onboarding',
      'Security policy auditing & threat prevention updates'
    ],
    troubleshootingSLA: '15-Minute SLA for Panorama & GlobalProtect connectivity',
    socSupportTier: 'Full L1-L3 Incident Escalation',
    colorGrad: 'from-indigo-500 to-blue-400'
  },

  // ENDPOINT SECURITY CATEGORY
  {
    id: 'crowdstrike',
    name: 'CrowdStrike Falcon',
    category: 'Endpoint Security',
    tagline: 'AI-Powered EDR, XDR & Falcon Overwatch Threat Graph',
    description: 'Next-gen endpoint protection platform leveraging single-agent architecture for endpoint detection, threat hunting, and automated remediation.',
    certifications: ['CrowdStrike Certified Falcon Administrator (CCFA)', 'CrowdStrike Certified Falcon Hunter (CCFH)'],
    capabilities: [
      'Falcon Insight EDR & Next-Gen Antivirus (NGAV)',
      'Falcon Real-Time Response (RTR) Remote Remediation',
      'Identity Threat Protection & USB Control',
      'Vulnerability Management & Host Firewall'
    ],
    dayToDayScope: [
      'Sensor policy tuning & exclusion management',
      'Real-Time Response containment script deployment',
      'Preventative policy hardening & agent updates'
    ],
    troubleshootingSLA: '15-Minute Immediate Isolation SLA for Critical Detections',
    socSupportTier: '24/7 L1 Alert Triage, L2 Incident Analysis & L3 Forensics',
    colorGrad: 'from-red-500 to-amber-500'
  },
  {
    id: 'trellix',
    name: 'Trellix (McAfee + FireEye)',
    category: 'Endpoint Security',
    tagline: 'XDR Platform, Endpoint Security (ENS) & ePO Orchestration',
    description: 'Resilient adaptive threat detection ecosystem combining ePO cloud management, Endpoint Security (ENS), and automated XDR playbooks.',
    certifications: ['Trellix Certified System Administrator', 'ePO Platform Specialist'],
    capabilities: [
      'Trellix Endpoint Security (ENS) Policy Engine',
      'ePO Cloud & On-Prem Server Orchestration',
      'Endpoint Detection & Response (EDR)',
      'File Integrity Monitoring & Application Control'
    ],
    dayToDayScope: [
      'ePO Policy Assignment & Agent deployment',
      'AMCore definition update monitoring',
      'Exploit Prevention & Firewall policy tuning'
    ],
    troubleshootingSLA: '15-Minute SLA for ePO agent sync & policy failures',
    socSupportTier: 'L1 Triage, L2 Rule Tuning, L3 Threat Engineering',
    colorGrad: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'trend-micro',
    name: 'Trend Micro Vision One',
    category: 'Endpoint Security',
    tagline: 'Apex One, Cloud One & Vision One XDR Ecosystem',
    description: 'Comprehensive endpoint security and XDR solution built for virtual, cloud, and physical enterprise endpoints.',
    certifications: ['Trend Micro Certified Professional (TMCP)', 'Deep Security Specialist'],
    capabilities: [
      'Apex One Endpoint Protection & Sensor',
      'Vision One Cyber Risk Exposure Management',
      'Deep Security Virtual Appliance & Vulnerability Protection',
      'EDR/XDR Telemetry Correlation'
    ],
    dayToDayScope: [
      'Apex Central policy assignment & updates',
      'Virtual Patching rule deployment & verification',
      'Exclusion management & false positive resolution'
    ],
    troubleshootingSLA: '15-Minute SLA for agent isolation & engine errors',
    socSupportTier: '24/7 Managed SOC L1 to L3 Support',
    colorGrad: 'from-emerald-500 to-teal-400'
  },

  // FIREWALL CATEGORY
  {
    id: 'palo-alto',
    name: 'Palo Alto Networks Firewall',
    category: 'Firewall',
    tagline: 'PA-Series NGFW, PAN-OS, Panorama & App-ID Control',
    description: 'Gold standard Next-Generation Firewalls delivering App-ID, Content-ID, WildFire threat prevention, and high-availability clustering.',
    certifications: ['Palo Alto PCNSE (Network Security Engineer)', 'Palo Alto PCCET'],
    capabilities: [
      'App-ID & User-ID Security Policy Enforcement',
      'WildFire Cloud & Inline Malware Analysis',
      'Panorama Centralized Policy & Device Management',
      'GlobalProtect VPN & Active/Passive HA Failover'
    ],
    dayToDayScope: [
      'Rulebase cleaning, audit, and optimization',
      'PAN-OS dynamic updates & software upgrades',
      'SSL Decryption policy implementation & maintenance'
    ],
    troubleshootingSLA: '15-Minute SLA for High Availability & Routing Outages',
    socSupportTier: 'L1 Threat Log Monitoring, L2 Rule Tweaks, L3 HA Crisis',
    colorGrad: 'from-orange-500 to-red-500'
  },
  {
    id: 'checkpoint',
    name: 'CheckPoint Firewall',
    category: 'Firewall',
    tagline: 'Quantum Security Gateways & SmartConsole R81+ Orchestration',
    description: 'High-performance Quantum security gateways engineered for unified threat management, SandBlast zero-day protection, and SmartConsole.',
    certifications: ['CheckPoint Certified Security Administrator (CCSA)', 'CheckPoint Certified Security Expert (CCSE)'],
    capabilities: [
      'SmartConsole R81.x Unified Policy Engine',
      'Threat Emulation & Threat Extraction (SandBlast)',
      'Identity Awareness & VPN Remote Access',
      'ClusterXL High Availability & SecureXL Acceleration'
    ],
    dayToDayScope: [
      'SmartConsole policy compilation & installation',
      'Gateway hotfix updates & Jumbo Take updates',
      'Threat Prevention policy tuning & Anti-Bot monitoring'
    ],
    troubleshootingSLA: '15-Minute SLA for Gateway ClusterXL Failover Errors',
    socSupportTier: 'Full L1 to L3 SmartView Log Analysis & Remediation',
    colorGrad: 'from-pink-500 to-rose-500'
  },
  {
    id: 'fortinet',
    name: 'Fortinet FortiGate Firewall',
    category: 'Firewall',
    tagline: 'FortiGate NGFW, FortiOS & Security Fabric Integration',
    description: 'Ultra-fast ASIC-accelerated next-gen firewalls, secure SD-WAN, and Security Fabric orchestration managed via FortiManager.',
    certifications: ['Fortinet NSE 4 / NSE 7 Network Security Architect'],
    capabilities: [
      'FortiOS Next-Gen Security & IPS Rules',
      'Secure SD-WAN & Dynamic Path Selection',
      'FortiManager & FortiAnalyzer Central Analytics',
      'FortiClient ZTNA Telemetry Integration'
    ],
    dayToDayScope: [
      'FortiManager policy package installation',
      'IPS/AV signature updates & web filter overrides',
      'VPN tunnel troubleshooting & SD-WAN health check tuning'
    ],
    troubleshootingSLA: '15-Minute SLA for SD-WAN & BGP/OSPF Routing Issues',
    socSupportTier: '24/7 FortiAnalyzer L1 Triage & L2/L3 Engineering',
    colorGrad: 'from-amber-500 to-yellow-400'
  },

  // NETWORKING & NOC CATEGORY
  {
    id: 'cisco-networking',
    name: 'Cisco Enterprise Networking',
    category: 'Networking & NOC',
    tagline: 'Catalyst Switching, ISR/ASR Routing, Meraki SD-WAN & Cisco ISE',
    description: 'End-to-end enterprise network architecture, SD-WAN branch interconnectivity, datacenter switching, and Network Access Control (NAC).',
    certifications: ['Cisco Certified Network Associate (CCNA)', 'Cisco Certified Network Professional (CCNP Enterprise)', 'Cisco CCIE Infrastructure'],
    capabilities: [
      'Cisco Catalyst 9000 & Nexus Datacenter Switching',
      'Cisco SD-WAN (Viptela) & Meraki Cloud Management',
      'Cisco ISE (Identity Services Engine) NAC & 802.1X',
      'BGP, OSPF, EIGRP & VXLAN EVPN Fabric Design'
    ],
    dayToDayScope: [
      'VLAN creation, trunking & STP loop prevention tuning',
      'Cisco IOS-XE / NX-OS firmware patching & backups',
      'Bandwidth monitoring & QoS policy adjustment'
    ],
    troubleshootingSLA: '15-Minute SLA for Core Routing & BGP Flaps',
    socSupportTier: '24/7 NOC Monitoring L1-L3 & TAC Escalation',
    colorGrad: 'from-blue-600 to-teal-400'
  },
  {
    id: 'arista-networks',
    name: 'Arista Networks & CloudVision',
    category: 'Networking & NOC',
    tagline: 'High-Speed Cloud Networking, EOS & VXLAN Fabrics',
    description: 'Datacenter and cloud networking architecture leveraging Arista EOS software and CloudVision for automated telemetric management.',
    certifications: ['Arista Certified Network Associate (ACNA)', 'Arista Certified Engineering Expert (ACE)'],
    capabilities: [
      'Arista EOS High-Performance Datacenter Switching',
      'CloudVision Portal Automated Telemetry & Config Management',
      'EVPN VXLAN Datacenter Microsegmentation',
      'Multi-Chassis Link Aggregation (MLAG)'
    ],
    dayToDayScope: [
      'CloudVision change control & automated rollback',
      'Datacenter spine-leaf fabric telemetry health audits',
      'Optic transceiver & port error rate troubleshooting'
    ],
    troubleshootingSLA: '15-Minute SLA for Datacenter Leaf-Spine Outages',
    socSupportTier: '24/7 NOC Datacenter Operations L1-L3',
    colorGrad: 'from-sky-500 to-cyan-300'
  },
  {
    id: 'juniper-networks',
    name: 'Juniper Networks & Mist AI',
    category: 'Networking & NOC',
    tagline: 'Junos OS Routing, EX/MX Switches & Mist AI Infrastructure',
    description: 'Carrier-grade routing, enterprise campus switching, and AI-driven wireless and branch operations managed via Juniper Mist AI.',
    certifications: ['Juniper Networks Certified Specialist (JNCIS)', 'Juniper Certified Professional (JNCIP)', 'JNCIE Enterprise'],
    capabilities: [
      'Junos OS Core Routing & EX Series Switching',
      'Mist AI Automated Wireless & Wired Assurance',
      'Contrail Networking & Cloud Microsegmentation',
      'MPLS / SRv6 WAN Core Transport'
    ],
    dayToDayScope: [
      'Junos commit check & policy statement updates',
      'Mist AI SLA anomaly tracking & AP channel optimization',
      'WAN circuit latency & packet loss troubleshooting'
    ],
    troubleshootingSLA: '15-Minute SLA for WAN Circuit & Core Switch Drops',
    socSupportTier: '24/7 NOC Tier 1-3 Support & Carrier Escalation',
    colorGrad: 'from-emerald-600 to-teal-500'
  }
];

interface ToolShowcaseProps {
  onOpenModal: () => void;
}

export default function ToolShowcase({ onOpenModal }: ToolShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTool, setSelectedTool] = useState<ToolItem | null>(null);

  const filteredTools = TOOLS_DATA.filter((tool) => {
    const matchesCategory = activeCategory === 'ALL' || tool.category === activeCategory;
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.capabilities.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="tools" className="py-20 md:py-28 relative bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase tracking-wider font-semibold">
            <Cpu className="w-4 h-4" />
            Enterprise Cyber & Networking Ecosystem
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--text-main)]">
            Product & Vendor <span className="text-cyan-400">Expertise</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)]">
            We provide full-lifecycle implementation, day-to-day configuration tuning, 15-minute SLA troubleshooting, and 24/7 NOC & SOC operations across <strong className="text-[var(--text-main)]">SASE</strong>, <strong className="text-[var(--text-main)]">Endpoint Security</strong>, <strong className="text-[var(--text-main)]">Firewalls</strong>, and <strong className="text-[var(--text-main)]">Enterprise Networking</strong>.
          </p>
        </div>

        {/* Filters & Search Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 p-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {['ALL', 'SASE', 'Endpoint Security', 'Firewall', 'Networking & NOC'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-glow-cyan'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tools (e.g. Netskope, Cisco, Crowdstrike)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-xs sm:text-sm text-[var(--text-main)] focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => setSelectedTool(tool)}
              className="group p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--glass-bg)] backdrop-blur-md hover:border-cyan-400/60 hover:shadow-glow-cyan transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-cyan-400/10 text-cyan-400 border border-cyan-400/30">
                    {tool.category}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Managed L1-L3
                  </span>
                </div>

                {/* Tool Title & Tagline */}
                <h3 className="text-xl font-extrabold text-[var(--text-main)] group-hover:text-cyan-400 transition-colors mb-1">
                  {tool.name}
                </h3>
                <p className="text-xs text-[var(--text-muted)] font-medium mb-4 line-clamp-2">
                  {tool.tagline}
                </p>

                {/* Capabilities Chips */}
                <div className="space-y-2 mb-6">
                  {tool.capabilities.slice(0, 3).map((cap, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  15-Min L3 SLA
                </span>
                <span className="text-xs font-bold text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Details & Lending
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Tool Deep-Dive */}
        {selectedTool && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <div className="w-full max-w-2xl bg-[var(--bg-card)] border border-cyan-400/40 rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl relative">
              <button
                onClick={() => setSelectedTool(null)}
                className="absolute top-6 right-6 p-2 text-[var(--text-muted)] hover:text-white rounded-lg border border-[var(--border-color)]"
              >
                ✕
              </button>

              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 text-xs font-mono font-bold">
                  {selectedTool.category}
                </span>
                <span className="text-xs text-emerald-400 font-mono font-bold">
                  ● Certified Engineers Available
                </span>
              </div>

              <div>
                <h3 className="text-3xl font-black text-[var(--text-main)]">{selectedTool.name}</h3>
                <p className="text-sm text-[var(--text-muted)] mt-1">{selectedTool.tagline}</p>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-mono">
                  Key Capabilities & Architecture Scope
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedTool.capabilities.map((cap, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs text-[var(--text-main)] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      {cap}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400 font-mono">
                  Day-to-Day Operations & Management Scope
                </h4>
                <ul className="space-y-2">
                  {selectedTool.dayToDayScope.map((scope, idx) => (
                    <li key={idx} className="text-xs text-[var(--text-muted)] flex items-start gap-2">
                      <Wrench className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      {scope}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 space-y-2">
                <div className="text-xs font-bold text-cyan-400 font-mono uppercase">
                  SLA & NOC/SOC Coverage
                </div>
                <div className="text-xs text-[var(--text-main)] font-semibold">
                  • Troubleshooting SLA: <span className="text-emerald-400">{selectedTool.troubleshootingSLA}</span>
                </div>
                <div className="text-xs text-[var(--text-main)] font-semibold">
                  • NOC/SOC Integration: <span className="text-cyan-400">{selectedTool.socSupportTier}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[var(--border-color)]">
                <button
                  onClick={() => {
                    setSelectedTool(null);
                    onOpenModal();
                  }}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-extrabold text-sm text-center"
                >
                  Lend Resource for {selectedTool.name}
                </button>
                <button
                  onClick={() => setSelectedTool(null)}
                  className="px-6 py-3 rounded-xl border border-[var(--border-color)] text-[var(--text-muted)] text-sm font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
