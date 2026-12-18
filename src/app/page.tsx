import React from "react";
import { ActionProvider } from "@/components/layout/ActionContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WebsiteQrShareModal } from "@/components/layout/WebsiteQrShareModal";
import { QrSurveyModal } from "@/components/layout/QrSurveyModal";
import { Stage01Hero } from "@/components/stages/Stage01Hero";
import { Stage02RealityStats } from "@/components/stages/Stage02RealityStats";
import { Stage03RiskZonesExplorer } from "@/components/stages/Stage03RiskZonesExplorer";
import { Stage04WorkflowStepper } from "@/components/stages/Stage04WorkflowStepper";
import { Stage05DeliverablesPreview } from "@/components/stages/Stage05DeliverablesPreview";
import { Stage06PricingAndComparison } from "@/components/stages/Stage06PricingAndComparison";
import { Stage07TrustLegalTeam } from "@/components/stages/Stage07TrustLegalTeam";
import { Stage08FaqAndPartnerBridge } from "@/components/stages/Stage08FaqAndPartnerBridge";
import { Stage09PilotRegistration } from "@/components/stages/Stage09PilotRegistration";

export default function HomePage() {
  return (
    <ActionProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Stage01Hero />
          <Stage02RealityStats />
          <Stage03RiskZonesExplorer />
          <Stage04WorkflowStepper />
          <Stage05DeliverablesPreview />
          <Stage06PricingAndComparison />
          <Stage07TrustLegalTeam />
          <Stage08FaqAndPartnerBridge />
          <Stage09PilotRegistration />
        </main>
        <Footer />
        <WebsiteQrShareModal />
        <QrSurveyModal />
      </div>
    </ActionProvider>
  );
}
