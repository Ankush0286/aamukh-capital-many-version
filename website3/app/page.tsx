'use client'

import React from 'react';
import NavigationSection from '@/components/NavigationSection';
import HeroSection from '@/components/HeroSection';
import MarketOpportunitySection from '@/components/MarketOpportunitySection';
import CorePhilosophySection from '@/components/CorePhilosophySection';
import DualModelTabsSection from '@/components/DualModelTabsSection';
import BentoGrid from '@/components/BentoGrid';
import FlywheelEdgeSection from '@/components/FlywheelEdgeSection';
import FounderCommandCenterSection from '@/components/FounderCommandCenterSection';
import PipelineShowcaseSection from '@/components/PipelineShowcaseSection';
import TeamSection from '@/components/TeamSection';
import FundStructureSection from '@/components/FundStructureSection';
import CallToActionSection from '@/components/CallToActionSection';
import FooterSection from '@/components/FooterSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative flex flex-col text-text-primary selection:bg-primary/20 selection:text-primary">
      {/* 
        Aamukh Capital - Main Landing Page
        Structured to guide the user from highest-level vision (Hero) 
        down to the granular details of the fund structure, ending with a strong CTA.
      */}
      
      {/* 1. Navigation Header - Fixed to top */}
      <NavigationSection />

      {/* 2. Hero Section - The primary hook and high-end visual */}
      <HeroSection />

      {/* 3. Market Opportunity - Setting the macro context (India's scale) */}
      <MarketOpportunitySection />

      {/* 4. Core Philosophy - Fixing the broken model */}
      <CorePhilosophySection />

      {/* 5. Dual Model Tabs - Explaining Discovery vs Signal */}
      <DualModelTabsSection />

      {/* 5.5 Bento Grid */}
      <BentoGrid />

      {/* 6. Flywheel Edge - Why Aamukh wins deals */}
      <FlywheelEdgeSection />

      {/* 7. Founder Command Center - Operational support showcase (Dark Theme Contrast) */}
      <FounderCommandCenterSection />

      {/* 8. Pipeline Showcase - Portfolio examples */}
      <PipelineShowcaseSection />

      {/* 9. Team Section - The Partners */}
      <TeamSection />

      {/* 10. Fund Structure - Institutional Rigor & Alignment */}
      <FundStructureSection />

      {/* 11. Call To Action - Newsletter & Pitch */}
      <CallToActionSection />

      {/* 12. Global Footer */}
      <FooterSection />
      
    </main>
  );
}