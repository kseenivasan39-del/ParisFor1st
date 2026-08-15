import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroContent } from './components/HeroContent';
import { InfoCards } from './components/InfoCards';
import { TrustedBrandsSection } from './components/TrustedBrandsSection';
import { AboutStudioSection } from './components/AboutStudioSection';
import { CaseStudySection } from './components/CaseStudySection';
import { SplitFeaturesSection } from './components/SplitFeaturesSection';
import { ContactModal } from './components/ContactModal';
import { MobileMenu } from './components/MobileMenu';
import { TabDetailsModal } from './components/TabDetailsModal';
import { ScrollAnimation } from './components/ScrollAnimation';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('Home');
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [selectedModalTab, setSelectedModalTab] = useState<string | null>(null);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab !== 'Home' && tab !== 'Contact') {
      setSelectedModalTab(tab);
    }
  };

  const handleOpenContact = () => {
    setIsContactModalOpen(true);
  };

  return (
    <div className="w-full min-h-screen bg-transparent text-white selection:bg-white selection:text-black font-['DM_Sans',sans-serif]">
      <ScrollAnimation />
      {/* 1st Fold: Hero Banner Section */}
      <main
        id="sunrock-hero-banner"
        className="relative w-full h-screen min-h-[640px] bg-transparent text-white flex flex-col justify-between overflow-hidden"
      >
        {/* Top Navigation */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          onOpenContact={handleOpenContact}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          isMobileMenuOpen={isMobileMenuOpen}
        />

        {/* Center Hero Section */}
        <HeroContent
          onCtaClick={handleOpenContact}
        />

        {/* Bottom Info Cards Section */}
        <InfoCards
          onLearnMoreEnergy={() => setSelectedModalTab('About us')}
          onLearnMoreImpact={() => setSelectedModalTab('About us')}
        />
      </main>

      {/* 2nd Fold: Trusted Brands & Architectural Solutions Section */}
      <TrustedBrandsSection />

      {/* 3rd Fold: About Studio & Core Pillars Section */}
      <AboutStudioSection />

      {/* 4th Fold: Client Success Story & Case Study Section */}
      <CaseStudySection />

      {/* 5th Fold: Split 4-Card Capabilities Section with Center Visual Space */}
      <SplitFeaturesSection />

      {/* Interactive Contact & Inquiry Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      {/* Mobile Slide-out Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenContact={handleOpenContact}
      />

      {/* Tab Details Modal (Solutions / Projects / About us) */}
      <TabDetailsModal
        tab={selectedModalTab}
        onClose={() => {
          setSelectedModalTab(null);
          setActiveTab('Home');
        }}
        onOpenContact={handleOpenContact}
      />
    </div>
  );
}

