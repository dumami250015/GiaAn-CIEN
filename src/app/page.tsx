import React from "react";
import { ActionProvider } from "@/components/layout/ActionContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WebsiteQrShareModal } from "@/components/layout/WebsiteQrShareModal";
import { QrSurveyModal } from "@/components/layout/QrSurveyModal";
import { HeroSection } from "@/components/sections/01-HeroSection";
import { EvidenceAndUrbanReality } from "@/components/sections/02-EvidenceAndUrbanReality";
import { InteractiveHomeRiskZones } from "@/components/sections/03-InteractiveHomeRiskZones";
import { CustomerInsightsSection } from "@/components/sections/04-CustomerInsightsSection";
import { SolutionWorkflowAndQR } from "@/components/sections/05-SolutionWorkflowAndQR";
import { DeliverablePreviewSection } from "@/components/sections/06-DeliverablePreviewSection";
import { CompetitiveBlueOceanSection } from "@/components/sections/07-CompetitiveBlueOceanSection";
import { ClinicalAndLegalGovernance } from "@/components/sections/08-ClinicalAndLegalGovernance";
import { PricingAndWtpSection } from "@/components/sections/09-PricingAndWtpSection";
import { PilotAndRoadmapSection } from "@/components/sections/10-PilotAndRoadmapSection";
import { FinancialsAndInvestorSection } from "@/components/sections/11-FinancialsAndInvestorSection";
import { TeamAndManifestoSection } from "@/components/sections/12-TeamAndManifestoSection";

export default function HomePage() {
  return (
    <ActionProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <EvidenceAndUrbanReality />
          <InteractiveHomeRiskZones />
          <CustomerInsightsSection />
          <SolutionWorkflowAndQR />
          <DeliverablePreviewSection />
          <CompetitiveBlueOceanSection />
          <ClinicalAndLegalGovernance />
          <PricingAndWtpSection />
          <PilotAndRoadmapSection />
          <FinancialsAndInvestorSection />
          <TeamAndManifestoSection />
        </main>
        <Footer />
        <WebsiteQrShareModal />
        <QrSurveyModal />
      </div>
    </ActionProvider>
  );
}
