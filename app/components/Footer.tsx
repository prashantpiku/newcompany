'use client';

import React from 'react';
import { Shield, Lock, CheckCircle2, Award, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)] text-[var(--text-muted)] text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-[2px]">
                <div className="w-full h-full bg-[#070B12] rounded-[10px] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="text-2xl font-black text-[var(--text-main)] font-mono tracking-wider">
                RYMA<span className="text-cyan-400 text-xs">CYBER</span>
              </span>
            </div>

            <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-sm">
              RYMA is the leading enterprise cybersecurity platform for <strong className="text-[var(--text-main)]">On-Demand Resource Lending</strong>, turnkey implementation, day-to-day management, 15-minute troubleshooting, and 24/7 Managed SOC (Level 1 to Level 3) across SASE, Endpoint, and Firewalls.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-mono font-bold">
                ISO 27001 Certified
              </span>
              <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                SOC 2 Type II
              </span>
              <span className="px-2.5 py-1 rounded bg-purple-500/10 text-purple-400 border border-purple-500/30 text-[10px] font-mono font-bold">
                HIPAA Compliant
              </span>
            </div>
          </div>

          {/* SASE Ecosystem */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--text-main)]">
              SASE Platforms
            </h4>
            <ul className="space-y-2">
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">Netskope Management</a></li>
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">Zscaler ZIA & ZPA</a></li>
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">Prisma Access SASE</a></li>
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">CASB & Cloud DLP</a></li>
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">ZTNA 2.0 Deployment</a></li>
            </ul>
          </div>

          {/* Endpoint & Firewall */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--text-main)]">
              Endpoint & Firewalls
            </h4>
            <ul className="space-y-2">
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">CrowdStrike Falcon XDR</a></li>
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">Trellix ENS & ePO</a></li>
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">Trend Micro Apex One</a></li>
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">Palo Alto Networks NGFW</a></li>
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">CheckPoint Quantum</a></li>
              <li><a href="#tools" className="hover:text-cyan-400 transition-colors">Fortinet FortiGate</a></li>
            </ul>
          </div>

          {/* Services & SOC Tiers */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--text-main)]">
              Services & SOC
            </h4>
            <ul className="space-y-2">
              <li><a href="#why-lend" className="hover:text-cyan-400 transition-colors">Resource Lending vs Hire</a></li>
              <li><a href="#soc-matrix" className="hover:text-cyan-400 transition-colors">Level 1 SOC Alert Triage</a></li>
              <li><a href="#soc-matrix" className="hover:text-cyan-400 transition-colors">Level 2 Incident Response</a></li>
              <li><a href="#soc-matrix" className="hover:text-cyan-400 transition-colors">Level 3 Threat Hunting</a></li>
              <li><a href="#troubleshooting" className="hover:text-cyan-400 transition-colors">15-Min SLA Troubleshooting</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} RYMA Cybersecurity Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6 font-mono text-[11px]">
            <a href="#" className="hover:text-cyan-400">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400">Terms of Service</a>
            <a href="#" className="hover:text-cyan-400">SLA Agreement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
