'use client';

import React, { useState } from 'react';
import { X, Send, Shield, CheckCircle, Clock } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    company: '',
    phone: '',
    serviceArea: 'Resource Lending (Co-Sourcing)',
    oemFocus: 'SASE (Netskope / Zscaler / Prisma)',
    timeline: 'Immediate (Within 7 Days)',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl enterprise-card rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-300 dark:border-emerald-700">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Consultation Request Received
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-slate-900 dark:text-white">{formData.fullName}</strong>. A Principal Security Architect from RYMA will review your requirements and reach out within 2 business hours.
            </p>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-lg text-xs font-bold bg-[#FF5A1F] text-white hover:bg-[#E04810] transition-colors"
              >
                Close & Return to Site
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Modal Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded badge-safety text-[11px] font-semibold uppercase tracking-wider mb-2">
                <Shield className="w-3.5 h-3.5 text-[#FF5A1F]" />
                Direct Architect Consultation
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Engage RYMA Enterprise Services
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Share your infrastructure priorities, OEM toolset, or engineering resource requirements.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Vikram Sharma"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.workEmail}
                    onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                    placeholder="vikram@enterprise.com"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Financial"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Engagement Model
                  </label>
                  <select
                    value={formData.serviceArea}
                    onChange={(e) => setFormData({ ...formData, serviceArea: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5A1F]"
                  >
                    <option>Resource Lending (Co-Sourcing Specialists)</option>
                    <option>Turnkey OEM Implementation & Migration</option>
                    <option>24×7 Managed SOC (Level 1 to Level 3)</option>
                    <option>Network NOC & Infrastructure Operations</option>
                    <option>Regulatory Compliance & Audit (DPDP/ISO/SOC2)</option>
                    <option>Emergency P1 Troubleshooting Escalation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Primary OEM / Stack Focus
                  </label>
                  <select
                    value={formData.oemFocus}
                    onChange={(e) => setFormData({ ...formData, oemFocus: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5A1F]"
                  >
                    <option>SASE (Netskope / Zscaler / Prisma Access)</option>
                    <option>Firewalls (Palo Alto / Fortinet / Check Point)</option>
                    <option>Endpoint & XDR (CrowdStrike / Trellix / SentinelOne)</option>
                    <option>Networking (Cisco / Arista / Juniper)</option>
                    <option>SIEM & SOC (Microsoft Sentinel / Splunk / QRadar)</option>
                    <option>IAM / PAM / MDM (CyberArk / Scalefusion / 42Gears)</option>
                    <option>Comprehensive Multi-Vendor Stack</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Scope Brief or Specific Challenges
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline the number of resources, ongoing outage, or upcoming migration schedule..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5A1F]"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg text-xs font-bold bg-[#FF5A1F] text-white hover:bg-[#E04810] transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Engagement Request</span>
                </button>
                <p className="text-[11px] text-slate-400 text-center mt-2">
                  NDA-protected inquiry. We never share enterprise contact data.
                </p>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
