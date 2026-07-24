import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RYMA | Next-Gen Cybersecurity Managed Services & Resource Lending Platform',
  description: 'Enterprise Cybersecurity Solutions: SASE (Netskope, Zscaler, Prisma Access), Endpoint Security (Trellix, Trend Micro, CrowdStrike), Next-Gen Firewalls (Palo Alto, CheckPoint, Fortinet). Managed SOC Level 1 to Level 3, Turnkey Tool Implementation, Day-to-Day Management & On-Demand Expert Resource Lending.',
  keywords: [
    'RYMA Cybersecurity',
    'SASE Managed Services',
    'Netskope Implementation',
    'Zscaler Management',
    'Prisma Access Engineers',
    'CrowdStrike EDR SOC',
    'Trellix XDR Management',
    'Trend Micro Endpoint Security',
    'Palo Alto Firewall Engineers',
    'CheckPoint Firewall Managed Services',
    'Fortinet Support',
    'Level 1 to Level 3 SOC Services',
    'Cybersecurity Resource Lending',
    'Lend Cyber Engineers',
    'Outsourced Security Operations'
  ],
  authors: [{ name: 'RYMA Cyber Systems' }],
  creator: 'RYMA Cyber Systems',
  publisher: 'RYMA Cybersecurity Solutions',
  openGraph: {
    title: 'RYMA | Stop Hiring, Start Lending - Modern Enterprise Cyber Services & SOC',
    description: 'Why hire full-time cyber resources when you can lend certified engineers on-demand? Manage Netskope, Zscaler, Crowdstrike, Palo Alto, and 24x7 SOC L1-L3 with 60% cost efficiency.',
    url: 'https://ryma-cyber.com',
    siteName: 'RYMA Cybersecurity',
    images: [
      {
        url: 'https://ryma-cyber.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'RYMA Cybersecurity Platform & SOC',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RYMA | Cybersecurity Tools & Managed Resource Lending',
    description: 'L1 to L3 SOC, Day-to-day tool management for Netskope, Zscaler, Palo Alto, Crowdstrike & more.',
    images: ['https://ryma-cyber.com/og-image.jpg'],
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
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CybersecurityOrganization',
    name: 'RYMA Cybersecurity Solutions',
    url: 'https://ryma-cyber.com',
    logo: 'https://ryma-cyber.com/logo.png',
    description: 'Premier cybersecurity managed service provider, offering implementation, 24/7 SOC (L1-L3), and resource lending for SASE, Endpoint Security, and Firewalls.',
    offers: {
      '@type': 'Offer',
      itemOffered: [
        { '@type': 'Service', name: 'SASE Tool Management (Netskope, Zscaler, Prisma Access)' },
        { '@type': 'Service', name: 'Endpoint Security Management (CrowdStrike, Trellix, Trend Micro)' },
        { '@type': 'Service', name: 'Next-Gen Firewall Services (Palo Alto, CheckPoint, Fortinet)' },
        { '@type': 'Service', name: '24/7 Managed SOC Services (Level 1 to Level 3)' },
        { '@type': 'Service', name: 'Cybersecurity Resource Lending & Staff Augmentation' }
      ]
    }
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-main)] transition-colors duration-300 selection:bg-[var(--accent-cyan)] selection:text-black">
        {children}
      </body>
    </html>
  );
}
