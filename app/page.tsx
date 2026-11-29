'use client';

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesOverview from './components/ServicesOverview';
import ToolShowcase from './components/ToolShowcase';
import ComplianceSection from './components/ComplianceSection';
import SocTiers from './components/SocTiers';
import LendVsHireCalculator from './components/LendVsHireCalculator';
import TroubleshootingSection from './components/TroubleshootingSection';
import ResourceLending from './components/ResourceLending';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  return (
    <main className="min-h-screen flex flex-col relative selection:bg-[#FF5A1F] selection:text-white">
      {/* Navigation Bar */}
      <Navbar onOpenModal={handleOpenModal} />

      {/* Hero Section */}
      <Hero onOpenModal={handleOpenModal} />

      {/* Services Overview: Implementation, Management & Troubleshooting */}
      <ServicesOverview onOpenModal={handleOpenModal} />

      {/* Supported Products & Tool Ecosystem Matrix */}
      <ToolShowcase onOpenModal={handleOpenModal} />

      {/* Regulatory Compliance & Audits (ISO 27001, SOC 2, DPDP, RBI) */}
      <ComplianceSection onOpenModal={handleOpenModal} />

      {/* Managed SOC Level 1 to Level 3 Matrix */}
      <SocTiers onOpenModal={handleOpenModal} />

      {/* Lend vs Hire Core Value Hook & ROI Calculator */}
      <LendVsHireCalculator onOpenModal={handleOpenModal} />

      {/* Post-Implementation Troubleshooting Section */}
      <TroubleshootingSection onOpenModal={handleOpenModal} />

      {/* Resource Lending Profiles & On-Demand Talent */}
      <ResourceLending onOpenModal={handleOpenModal} />

      {/* Footer */}
      <Footer />

      {/* Contact & Resource Request Modal */}
      <ContactModal isOpen={modalOpen} onClose={handleCloseModal} />
    </main>
  );
}
