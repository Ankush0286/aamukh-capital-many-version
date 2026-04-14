'use client';

import PreloaderSection from '@/components/PreloaderSection';
import NavigationSection from '@/components/NavigationSection';
import CinematicHeroSection from '@/components/CinematicHeroSection';

import EcosystemMetricsSection from '@/components/EcosystemMetricsSection';
import InvestmentFlywheelSection from '@/components/InvestmentFlywheelSection';
import FounderSupportBentoSection from '@/components/FounderSupportBentoSection';
import BentoGrid from '@/components/BentoGrid/BentoGrid';
import FinancialInsightsSection from '@/components/FinancialInsightsSection';
import PortfolioMarqueeSection from '@/components/PortfolioMarqueeSection';
import TeamExpertiseSection from '@/components/TeamExpertiseSection';
import TerminalFooterSection from '@/components/TerminalFooterSection';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#030305] selection:bg-[#483D8B] selection:text-white flex flex-col w-full overflow-hidden">
      <PreloaderSection />
      <NavigationSection />
      
      <CinematicHeroSection />
     
      <EcosystemMetricsSection />
      <InvestmentFlywheelSection />
      <FounderSupportBentoSection />
      <BentoGrid />
      <FinancialInsightsSection />
      <PortfolioMarqueeSection />
      <TeamExpertiseSection />
      
      <TerminalFooterSection />
    </main>
  );
}