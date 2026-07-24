'use client';

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LendVsHireCalculator from './components/LendVsHireCalculator';
import ToolShowcase from './components/ToolShowcase';
import ServicesOverview from './components/ServicesOverview';
import SocTiers from './components/SocTiers';
import TroubleshootingSection from './components/TroubleshootingSection';
import ResourceLending from './components/ResourceLending';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  return (
    <main className="min-h-screen flex flex-col relative selection:bg-cyan-400 selection:text-black">
      {/* Navigation Bar */}
      <Navbar onOpenModal={handleOpenModal} />

      {/* Hero Section */}
      <Hero onOpenModal={handleOpenModal} />

      {/* Lend vs Hire Core Value Hook & ROI Calculator */}
      <LendVsHireCalculator onOpenModal={handleOpenModal} />

      {/* Supported Products & Tool Ecosystem Matrix */}
      <ToolShowcase onOpenModal={handleOpenModal} />

      {/* Services Overview: Implementation, Management & Troubleshooting */}
      <ServicesOverview onOpenModal={handleOpenModal} />

      {/* Managed SOC Level 1 to Level 3 Matrix */}
      <SocTiers onOpenModal={handleOpenModal} />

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
