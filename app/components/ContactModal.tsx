'use client';

import React, { useState } from 'react';
import { X, Send, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    serviceInterest: 'Networking Implementation & NOC',
    tools: [] as string[],
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleToolToggle = (toolName: string) => {
    setFormData((prev) => {
      const exists = prev.tools.includes(toolName);
      return {
        ...prev,
        tools: exists ? prev.tools.filter((t) => t !== toolName) : [...prev.tools, toolName]
      };
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-xl bg-[var(--bg-card)] border border-cyan-500/40 rounded-3xl p-6 sm:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-[var(--text-muted)] hover:text-white rounded-lg border border-[var(--border-color)]"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-black text-[var(--text-main)]">Request Received!</h3>
            <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
              A RYMA Senior Network & Security Architect will contact you within <strong className="text-cyan-400">15 minutes</strong> to confirm your resource lending capacity or NOC/SOC requirements.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-bold text-xs"
            >
              Back to Website
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 px-2.5 py-1 rounded bg-cyan-400/10 border border-cyan-400/30">
                Direct Engineering Intake
              </span>
              <h3 className="text-2xl font-black text-[var(--text-main)] mt-2">
                Lend a Certified Resource / Get NOC & SOC Quote
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Tell us which network platforms or cybersecurity tools you need managed or implemented.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[var(--text-main)] block mb-1">Full Name *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs text-[var(--text-main)] focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[var(--text-main)] block mb-1">Corporate Email *</label>
                <input
                  required
                  type="email"
                  placeholder="sarah@enterprise.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs text-[var(--text-main)] focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[var(--text-main)] block mb-1">Company / Org Name</label>
                <input
                  type="text"
                  placeholder="Global Acme Corp"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs text-[var(--text-main)] focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[var(--text-main)] block mb-1">Service Interest</label>
                <select
                  value={formData.serviceInterest}
                  onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs text-[var(--text-main)] focus:outline-none focus:border-cyan-400"
                >
                  <option value="Networking Implementation & NOC">Networking Implementation & Operations</option>
                  <option value="Resource Lending">Resource Lending (On-Demand Engineer)</option>
                  <option value="Day-to-Day Management">Day-to-Day Tool & Network Management</option>
                  <option value="SOC L1 to L3">24/7 Managed NOC & SOC (Level 1-3)</option>
                  <option value="Emergency Troubleshooting">Emergency L3 Network & Incident SLA</option>
                </select>
              </div>
            </div>

            {/* Tool Multi-Select Checkboxes */}
            <div>
              <label className="text-xs font-semibold text-[var(--text-main)] block mb-2">
                Select Network & Security Tools Needed:
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  'Cisco Networking',
                  'Arista EOS',
                  'Juniper Networks',
                  'Netskope',
                  'Zscaler',
                  'Prisma Access',
                  'CrowdStrike',
                  'Trellix',
                  'Trend Micro',
                  'Palo Alto NGFW',
                  'CheckPoint Firewall',
                  'Fortinet Firewall'
                ].map((tool) => {
                  const isSelected = formData.tools.includes(tool);
                  return (
                    <button
                      type="button"
                      key={tool}
                      onClick={() => handleToolToggle(tool)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                        isSelected
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-400'
                          : 'bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-muted)]'
                      }`}
                    >
                      {tool}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[var(--text-main)] block mb-1">Requirements / Message</label>
              <textarea
                rows={3}
                placeholder="Describe your networking implementation, switch/router ops, or specific SLA requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs text-[var(--text-main)] focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)] font-mono">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              Strict NDA & Enterprise Security SLA Guaranteed
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 text-black font-extrabold text-sm shadow-glow-cyan hover:scale-[1.01] transition-transform flex items-center justify-center gap-2"
            >
              Submit Request for Networking & Resource Lending
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
