import React from 'react';
import { Shield, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-white">
                <Shield className="w-4 h-4 text-[#FF5A1F]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                RYMA
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]"></span>
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              Pure-play cybersecurity infrastructure engineering, turnkey OEM implementation, 
              regulatory compliance advisory, and 24×7 NOC/SOC managed operations.
            </p>

            <div className="space-y-2 pt-2 text-slate-300">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>architects@ryma-defense.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>+91 (0) 11 4050 9000</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>Cyber Defense Operations Center, New Delhi & Bangalore, India</span>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide">Technology Pillars</h4>
            <ul className="space-y-2">
              <li><a href="#technologies" className="hover:text-white transition-colors">SASE & SSE (Netskope, Zscaler)</a></li>
              <li><a href="#technologies" className="hover:text-white transition-colors">Next-Gen Firewalls (Palo Alto, Fortinet)</a></li>
              <li><a href="#technologies" className="hover:text-white transition-colors">Endpoint & XDR (CrowdStrike, Trellix)</a></li>
              <li><a href="#technologies" className="hover:text-white transition-colors">Network Fabrics (Cisco, Arista, Juniper)</a></li>
              <li><a href="#technologies" className="hover:text-white transition-colors">SIEM & SOC (Sentinel, Splunk)</a></li>
              <li><a href="#technologies" className="hover:text-white transition-colors">MDM & IAM (Scalefusion, CyberArk)</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide">Delivery Models</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-white transition-colors">Turnkey Implementation & Cutover</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Day-to-Day Operations & Tuning</a></li>
              <li><a href="#soc" className="hover:text-white transition-colors">24×7 Managed SOC (Tier 1 to 3)</a></li>
              <li><a href="#lending" className="hover:text-white transition-colors">Certified Engineer Co-Sourcing</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">OpEx Savings Calculator</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">P1 Incident War-Rooms</a></li>
            </ul>
          </div>

          {/* Governance & Compliance */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide">Compliance & Audits</h4>
            <ul className="space-y-2">
              <li><a href="#compliance" className="hover:text-white transition-colors">ISO 27001:2022 Certification</a></li>
              <li><a href="#compliance" className="hover:text-white transition-colors">SOC 2 Type I / Type II Audits</a></li>
              <li><a href="#compliance" className="hover:text-white transition-colors">India DPDP Act & EU GDPR</a></li>
              <li><a href="#compliance" className="hover:text-white transition-colors">RBI & SEBI Cyber Directives</a></li>
              <li><a href="#compliance" className="hover:text-white transition-colors">NIST CSF & CIS Controls</a></li>
              <li><a href="#compliance" className="hover:text-white transition-colors">PCI DSS 4.0 Assessment</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} RYMA Cyber Defense Technologies. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Security Disclosures</a>
            <a href="#" className="hover:text-slate-400">Responsible Vulnerability Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Engagement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
