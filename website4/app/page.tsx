'use client';

import NavigationSection from '@/components/NavigationSection';
import HeroSection from '@/components/HeroSection';
import MarqueeSection from '@/components/MarqueeSection';
import ValuePropositionSection from '@/components/ValuePropositionSection';
import CorePhilosophySection from '@/components/CorePhilosophySection';
import BentoGrid from '@/components/BentoGrid';
import FlywheelModelSection from '@/components/FlywheelModelSection';
import InteractiveDualModel from '@/components/InteractiveDualModel';
import FundStructureSection from '@/components/FundStructureSection';
import InvestmentProgramsSection from '@/components/InvestmentProgramsSection';
import PipelineShowcaseSection from '@/components/PipelineShowcaseSection';
import TeamExpertiseSection from '@/components/TeamExpertiseSection';
import CallToActionSection from '@/components/CallToActionSection';
import FooterSection from '@/components/FooterSection';
import MarketVisionSection from '@/components/MarketVisionSection';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-snow selection:bg-brand selection:text-white">
      <NavigationSection />
      
      {/* 1. The Hook */}
      <HeroSection />
      <MarqueeSection baseVelocity={-30} scrollSensitivity={0.5} />
      
      {/* 2. The Macro Market Context */}
      <ValuePropositionSection />
      <MarketVisionSection/>
      
      {/* 3. The Core Thesis & Philosophy */}
      <CorePhilosophySection />
      
      {/* 4. Visual Executive Summary */}
      <BentoGrid />
      
      {/* 5. The Methodology & Programs */}
      <FlywheelModelSection />
      <InteractiveDualModel />
      
      {/* 6. Architecture & Network Value */}
      <FundStructureSection />
      {/* <InvestmentProgramsSection /> */}
      
      {/* 7. Proof of Work & People */}
      <PipelineShowcaseSection />
      <TeamExpertiseSection />
      
      {/* 8. The Ask */}
      <CallToActionSection />
      
      <FooterSection />
    </main>
  );
}