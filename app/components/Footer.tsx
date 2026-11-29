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
              <div className="w-10 h-10 rounded-lg bg-[#08140E] border border-[#C5A059]/40 flex items-center justify-center p-1.5 shadow-md">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <linearGradient id="footerRymaGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D4AF37" />
                      <stop offset="35%" stopColor="#F5DE98" />
                      <stop offset="70%" stopColor="#C5A059" />
                      <stop offset="100%" stopColor="#9A7732" />
                    </linearGradient>
                  </defs>
                  <path d="M 50,6 L 86,22 C 86,54 72,80 50,94 C 28,80 14,54 14,22 Z" fill="#08140E" stroke="url(#footerRymaGold)" strokeWidth="4" />
                  <path d="M 36,30 L 36,70" stroke="url(#footerRymaGold)" strokeWidth="6" strokeLinecap="round" />
                  <path d="M 36,30 L 52,30 C 60,30 65,35 65,42 C 65,49 59,53 51,53 L 36,53" fill="none" stroke="url(#footerRymaGold)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 50,53 L 64,70" stroke="url(#footerRymaGold)" strokeWidth="6" strokeLinecap="round" />
                  <circle cx="50" cy="18" r="3.5" fill="#10B981" />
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
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div><strong>Jaipur Office:</strong> Cyber Operations Hub, Malviya Nagar, Jaipur, Rajasthan 302017</div>
                  <div><strong>Gurugram Office:</strong> Enterprise Defense Center, Cyber City, DLF Phase 2, Gurugram, Haryana 122002</div>
                </div>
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
