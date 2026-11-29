import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#020704] text-[#8CA395] text-xs border-t border-[#183325]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#08140E] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059]">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l8 4.5v6.5c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V6.5L12 2z"/>
                  <path d="M12 6v14"/>
                  <path d="M8 10h8"/>
                </svg>
              </div>
              <span className="text-xl font-royal tracking-widest font-bold text-[#F4F7F5] flex items-center gap-1.5">
                RYMA
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
              </span>
            </div>

            <p className="text-[#8CA395] leading-relaxed max-w-sm font-light">
              Sovereign cybersecurity infrastructure engineering, turnkey OEM implementation, 
              regulatory compliance advisory, and 24×7 NOC/SOC managed operations.
            </p>

            <div className="space-y-2 pt-2 text-[#E2E8F0] font-mono text-[11px]">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                <a href="mailto:info@ryma.co.in" className="hover:text-[#E6CA85] transition-colors">info@ryma.co.in</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>+91 (0) 11 4050 9000</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Cyber Defense Operations Center, New Delhi & Bangalore, India</span>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div className="space-y-3 font-mono">
            <h4 className="text-[#F4F7F5] font-serif font-bold text-sm tracking-wide">Technology Pillars</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#technologies" className="hover:text-[#E6CA85] transition-colors">SASE & SSE (Netskope, Zscaler)</a></li>
              <li><a href="#technologies" className="hover:text-[#E6CA85] transition-colors">Next-Gen Firewalls (Palo Alto, Fortinet)</a></li>
              <li><a href="#technologies" className="hover:text-[#E6CA85] transition-colors">Endpoint & XDR (CrowdStrike, Trellix)</a></li>
              <li><a href="#technologies" className="hover:text-[#E6CA85] transition-colors">Network Fabrics (Cisco, Arista, Juniper)</a></li>
              <li><a href="#technologies" className="hover:text-[#E6CA85] transition-colors">SIEM & SOC (Sentinel, Splunk)</a></li>
              <li><a href="#technologies" className="hover:text-[#E6CA85] transition-colors">MDM & IAM (Scalefusion, CyberArk)</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3 font-mono">
            <h4 className="text-[#F4F7F5] font-serif font-bold text-sm tracking-wide">Delivery Models</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#services" className="hover:text-[#E6CA85] transition-colors">Turnkey Implementation & Cutover</a></li>
              <li><a href="#services" className="hover:text-[#E6CA85] transition-colors">Day-to-Day Operations & Tuning</a></li>
              <li><a href="#soc" className="hover:text-[#E6CA85] transition-colors">24×7 Managed SOC (Tier 1 to 3)</a></li>
              <li><a href="#lending" className="hover:text-[#E6CA85] transition-colors">Certified Engineer Co-Sourcing</a></li>
              <li><a href="#calculator" className="hover:text-[#E6CA85] transition-colors">OpEx Savings Calculator</a></li>
              <li><a href="#services" className="hover:text-[#E6CA85] transition-colors">P1 Incident War-Rooms</a></li>
            </ul>
          </div>

          {/* Governance & Compliance */}
          <div className="space-y-3 font-mono">
            <h4 className="text-[#F4F7F5] font-serif font-bold text-sm tracking-wide">Compliance & Audits</h4>
            <ul className="space-y-2 text-[11px]">
              <li><a href="#compliance" className="hover:text-[#E6CA85] transition-colors">ISO 27001:2022 Certification</a></li>
              <li><a href="#compliance" className="hover:text-[#E6CA85] transition-colors">SOC 2 Type I / Type II Audits</a></li>
              <li><a href="#compliance" className="hover:text-[#E6CA85] transition-colors">India DPDP Act & EU GDPR</a></li>
              <li><a href="#compliance" className="hover:text-[#E6CA85] transition-colors">RBI & SEBI Cyber Directives</a></li>
              <li><a href="#compliance" className="hover:text-[#E6CA85] transition-colors">NIST CSF & CIS Controls</a></li>
              <li><a href="#compliance" className="hover:text-[#E6CA85] transition-colors">PCI DSS 4.0 Assessment</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#183325] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#8CA395]">
          <div>
            &copy; {new Date().getFullYear()} RYMA Cyber Defense Technologies. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#E6CA85]">Privacy Policy</a>
            <a href="#" className="hover:text-[#E6CA85]">Security Disclosures</a>
            <a href="#" className="hover:text-[#E6CA85]">Terms of Engagement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
