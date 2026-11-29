import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RYMA | Sovereign Cybersecurity Services, Multi-Vendor Architecture & 24×7 SOC',
  description: 'Pure-play cybersecurity services & consulting: Turnkey Implementation, Day-2 Operations, Regulatory Compliance (ISO 27001, SOC 2, DPDP, RBI), SASE, Firewalls, EDR/XDR, Networking, and SLA-backed 24×7 L1–L3 SOC with Specialist Co-Sourcing.',
  keywords: [
    'RYMA Cybersecurity',
    'Sovereign Cyber Defense',
    'Pure-Play Cybersecurity Services',
    'SASE Implementation Netskope Zscaler Prisma',
    'Next-Gen Firewall Palo Alto Fortinet CheckPoint',
    'CrowdStrike Falcon Trellix SentinelOne MDR',
    'Enterprise Network Operations Cisco Arista Juniper',
    'Managed SOC L1 L2 L3',
    'DPDP Act Compliance Audit',
    'ISO 27001 Certification Readiness',
    'SOC 2 Type II Preparation',
    'Cybersecurity Resource Lending Co-Sourcing'
  ],
  authors: [{ name: 'RYMA Cyber Defense Technologies' }],
  creator: 'RYMA Cyber Defense Technologies',
  publisher: 'RYMA Cyber Defense Technologies',
  openGraph: {
    title: 'RYMA | Sovereign Cybersecurity Services & Co-Sourcing',
    description: 'Turnkey OEM deployment, regulatory compliance advisory, multi-vendor NOC/SOC operations, and on-demand specialist lending.',
    url: 'https://prashantpiku.github.io/newcompany/',
    siteName: 'RYMA Cyber Defense',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800;900&family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;1,500;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
