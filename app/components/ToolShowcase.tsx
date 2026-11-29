'use client';

import React, { useState } from 'react';
import { 
  Cloud, 
  ShieldAlert, 
  Laptop, 
  Network, 
  Database, 
  Key, 
  Smartphone,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

interface ToolShowcaseProps {
  onOpenModal: () => void;
}

export default function ToolShowcase({ onOpenModal }: ToolShowcaseProps) {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', name: 'All Technologies' },
    { id: 'sase', name: 'SASE & Cloud Perimeter' },
    { id: 'firewall', name: 'NGFW & Perimeter' },
    { id: 'endpoint', name: 'Endpoint & XDR' },
    { id: 'network', name: 'Networking & SD-WAN' },
    { id: 'siem', name: 'SIEM & SOC' },
    { id: 'iam', name: 'IAM, PAM & MDM' },
  ];

  const tools = [
    // SASE
    {
      category: 'sase',
      name: 'Netskope',
      role: 'Cloud Security / SASE',
      specialty: 'CASB, Next-Gen SWG, Private Access (ZTNA), DLP & Cloud Threat Protection',
      services: ['Full Greenfield Rollout', 'ZTNA Micro-Segmentation', 'Inline DLP Fine-Tuning', '24x7 Policy Admin'],
      badge: 'Certified Partner Specialist'
    },
    {
      category: 'sase',
      name: 'Zscaler',
      role: 'Internet & Private Access',
      specialty: 'Zscaler Internet Access (ZIA), ZPA, ZDX digital experience & SSL Inspection at scale',
      services: ['Client Connector Deployment', 'Bypass & PAC File Optimization', 'SSL Interception Tuning', 'TAC L3 Escalations'],
      badge: 'Certified Zscaler Engineers'
    },
    {
      category: 'sase',
      name: 'Palo Alto Prisma Access',
      role: 'Unified Cloud Security',
      specialty: 'GlobalProtect, Cloud SWG, Autonomous Digital Experience Management (ADEM)',
      services: ['Prisma SD-WAN Integration', 'Multi-tenant Onboarding', 'Active Directory Sync', 'Day-2 Operations'],
      badge: 'Palo Alto Certified'
    },
    {
      category: 'sase',
      name: 'Cisco Umbrella & Duo',
      role: 'Secure Internet Gateway & MFA',
      specialty: 'DNS layer security, Cloud Delivery Firewall (CDFW), Zero Trust Identity verification',
      services: ['DNS Protection Rollout', 'Duo SSO/MFA Architecture', 'Roaming Client Fleet Mgmt', 'Branch Site Linking'],
      badge: 'Cisco Premier Support'
    },

    // Firewalls
    {
      category: 'firewall',
      name: 'Palo Alto Networks',
      role: 'Next-Gen Firewall & Panorama',
      specialty: 'PA-Series Hardware, VM-Series, App-ID, Threat Prevention, WildFire, Panorama CMS',
      services: ['Rule-Base Hygiene & Optimizing', 'HA Active/Passive Clustering', 'Decryption Sizing & Tuning', 'OS Upgrade Automation'],
      badge: 'PCNSE / PCNSA Certified'
    },
    {
      category: 'firewall',
      name: 'Fortinet FortiGate',
      role: 'Security Fabric & NGFW',
      specialty: 'FortiOS, FortiManager, FortiAnalyzer, SD-WAN Orchestration, IPSec VPN Meshing',
      services: ['Secure SD-WAN Cutover', 'FortiManager Template Design', 'UTM Inspection Profiles', 'ASIC Performance Tuning'],
      badge: 'Fortinet NSE 4 - 8 Certified'
    },
    {
      category: 'firewall',
      name: 'Check Point Quantum',
      role: 'Enterprise Network Security',
      specialty: 'Maestro Hyperscale, SmartConsole, ThreatCloud AI, SandBlast zero-day prevention',
      services: ['ClusterXL Architecture', 'SmartCenter Policy Push', 'SecureXL Hardware Tuning', 'Disaster Recovery Warm-Standby'],
      badge: 'CCSA / CCSE Certified'
    },

    // Endpoint
    {
      category: 'endpoint',
      name: 'CrowdStrike Falcon',
      role: 'Cloud Native Endpoint & XDR',
      specialty: 'Falcon Insight EDR, Falcon Prevent NGAV, OverWatch Threat Hunting, Falcon Identity',
      services: ['Sensor Fleet Automation', 'Host Isolation Playbooks', 'Custom IOA & IOC Rules', 'Ransomware Containment'],
      badge: 'CrowdStrike Certified'
    },
    {
      category: 'endpoint',
      name: 'Trellix (McAfee + FireEye)',
      role: 'Endpoint & Extended Detection',
      specialty: 'ePO (ePolicy Orchestrator), Trellix Endpoint Security (ENS), EDR & Network Forensics',
      services: ['ePO Server Administration', 'Exploit Prevention Rules', 'Migration to SaaS ePO', 'Incident Triage'],
      badge: 'Trellix Specialist Pod'
    },
    {
      category: 'endpoint',
      name: 'Trend Micro Vision One',
      role: 'XDR & Hybrid Cloud Security',
      specialty: 'Apex One, Deep Security for Workloads, Cloud One, Email Security',
      services: ['Multi-Vector Threat Triage', 'Agentless AWS/Azure Protection', 'Server Vulnerability Shielding', 'EDR Response'],
      badge: 'Certified Trend Engineers'
    },
    {
      category: 'endpoint',
      name: 'SentinelOne Singularity',
      role: 'Autonomous Endpoint Security',
      specialty: 'Complete EDR/XDR, ActiveEDR, Automated Rollback for Ransomware, Binary Vault',
      services: ['Enterprise Policy Baselining', 'Ransomware Reversal Automation', 'Rogue Device Discovery', 'SOC Alert Tuning'],
      badge: 'SentinelOne Specialist'
    },

    // Networking
    {
      category: 'network',
      name: 'Cisco Enterprise & Meraki',
      role: 'Core Routing, Switching & Cloud Mgmt',
      specialty: 'Catalyst 9000, Nexus Data Center, Meraki MX/MS/MR, DNA Center, Cisco SD-WAN (Viptela)',
      services: ['Core/Spine-Leaf Architecture', 'BGP & MPLS Routing Tuning', 'Zero-Touch Provisioning', 'Firmware Compliance'],
      badge: 'CCNA / CCNP / CCIE'
    },
    {
      category: 'network',
      name: 'Arista Networks',
      role: 'Cloud Data Center Networking',
      specialty: 'EOS, CloudVision (CVP), 7000-series switches, VXLAN EVPN fabrics, Zero-Touch Provisioning',
      services: ['EVPN-VXLAN Spine-Leaf Fabric', 'Telemetry & Flow Monitoring', 'Automated Change Control', 'Leaf Switch Expansion'],
      badge: 'Arista Certified Engineers'
    },
    {
      category: 'network',
      name: 'Juniper Networks',
      role: 'Enterprise Routing & AI-Driven Mist',
      specialty: 'Junos OS, MX Edge Routers, EX/QFX Switches, Mist AI Wireless & SD-WAN',
      services: ['Junos Route Engine Tuning', 'Mist AI Wireless Optimization', 'Branch Virtual Chassis Setup', 'NOC 24x7 Monitoring'],
      badge: 'JNCIP / JNCIA Certified'
    },

    // SIEM & SOC
    {
      category: 'siem',
      name: 'Microsoft Sentinel',
      role: 'Cloud-Native SIEM & SOAR',
      specialty: 'KQL Analytics Rules, Data Connectors (M365, Azure, AWS), Automation Playbooks',
      services: ['Log Ingestion Optimization', 'Custom KQL Detection Rules', 'Logic Apps SOAR Response', 'Incident Investigation'],
      badge: 'Microsoft Security Certified'
    },
    {
      category: 'siem',
      name: 'Splunk Enterprise Security',
      role: 'SIEM & Security Analytics',
      specialty: 'Splunk ES, Correlation Searches, Heavy Forwarders, Data Models, Notable Events',
      services: ['Data Onboarding & Parsing', 'CIM Compliance Mapping', 'SOC Dashboard Customization', 'Index Lifecycle Mgmt'],
      badge: 'Splunk Certified Architect'
    },
    {
      category: 'siem',
      name: 'IBM QRadar & Cortex XSIAM',
      role: 'AI-Driven SOC & SIEM',
      specialty: 'QRadar SIEM/QFlow, Palo Alto Cortex XSIAM autonomous SOC platform',
      services: ['Log Source Integration', 'Offense Tuning & False-Positive Cut', 'Custom DSM Development', 'SLA Response Tracking'],
      badge: 'Enterprise SIEM Specialist'
    },

    // IAM, PAM & MDM
    {
      category: 'iam',
      name: 'CyberArk & SailPoint',
      role: 'Privileged Access & Identity Governance',
      specialty: 'CyberArk EPV, CPM, PVWA, PSM, Conjur, SailPoint IdentityIQ & Identity Security Cloud',
      services: ['Privileged Account Discovery', 'Password Vaulting & Safe RBAC', 'Session Recording & Audit', 'Access Certifications'],
      badge: 'Certified Identity Architects'
    },
    {
      category: 'iam',
      name: 'Scalefusion & 42Gears',
      role: 'Unified Endpoint Management (UEM/MDM)',
      specialty: 'Mobile Device Management for iOS, Android, Windows & Rugged Devices, Kiosk Lockdowns',
      services: ['Zero-Touch Enrollment', 'Application Whitelisting', 'Remote Wipe & Geofencing', 'OS Patch Compliance'],
      badge: 'MDM Deployment Specialist'
    },
    {
      category: 'iam',
      name: 'ManageEngine & Entra ID',
      role: 'Directory Services & Endpoint Central',
      specialty: 'Microsoft Entra ID (Azure AD), Conditional Access, ManageEngine Endpoint Central & PAM360',
      services: ['Conditional Access Policies', 'Automated Patch Management', 'Asset Discovery & Compliance', 'Least-Privilege Audits'],
      badge: 'Enterprise IAM Specialist'
    }
  ];

  const filteredTools = activeTab === 'all' 
    ? tools 
    : tools.filter(t => t.category === activeTab);

  return (
    <section id="technologies" className="py-24 border-b border-[var(--border-color)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-safety text-xs font-semibold uppercase tracking-wider mb-4">
              Technology Stack & OEMs
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Enterprise Technology Ecosystem
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              We do not resell products as a passive broker. We architect, implement, configure, and operate them 
              with certified in-house subject matter experts.
            </p>
          </div>

          <button
            onClick={onOpenModal}
            className="self-start md:self-auto px-5 py-2.5 rounded-lg text-xs font-bold bg-[#FF5A1F] text-white hover:bg-[#E04810] transition-colors shrink-0"
          >
            Request OEM Specialist
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent shadow-sm'
                  : 'bg-[var(--bg-secondary)] text-slate-600 dark:text-slate-300 border-[var(--border-color)] hover:border-slate-400'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool, index) => (
            <div
              key={index}
              className="enterprise-card rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      {tool.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#FF5A1F]">
                      {tool.role}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-[var(--border-color)] text-slate-600 dark:text-slate-400">
                    {tool.badge}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {tool.specialty}
                </p>

                <div className="space-y-1.5 pt-4 border-t border-[var(--border-color)]">
                  <div className="text-[11px] font-mono font-semibold uppercase text-slate-500 mb-2">
                    Delivered Capabilities:
                  </div>
                  {tool.services.map((srv, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-[#FF5A1F] shrink-0" />
                      <span>{srv}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-[var(--border-color)] flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-medium">Ready for deployment</span>
                <button
                  onClick={onOpenModal}
                  className="text-xs font-semibold text-slate-900 dark:text-white hover:text-[#FF5A1F] dark:hover:text-[#FF5A1F] flex items-center gap-1 transition-colors"
                >
                  <span>Lend Engineer</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
