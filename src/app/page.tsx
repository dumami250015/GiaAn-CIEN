import React from "react";
import { ActionProvider } from "@/components/layout/ActionContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WebsiteQrShareModal } from "@/components/layout/WebsiteQrShareModal";
import { QrSurveyModal } from "@/components/layout/QrSurveyModal";
import { Chapter01Hero } from "@/components/chapters/Chapter01Hero";
import { Chapter02RealityAndMeaning } from "@/components/chapters/Chapter02RealityAndMeaning";
import { Chapter03SolutionAndDifference } from "@/components/chapters/Chapter03SolutionAndDifference";
import { Chapter04ProcessAndStandards } from "@/components/chapters/Chapter04ProcessAndStandards";
import { Chapter05CommunityAndSurvey } from "@/components/chapters/Chapter05CommunityAndSurvey";
import { Chapter06Faq } from "@/components/chapters/Chapter06Faq";
import { Chapter07TransparencyDossier } from "@/components/chapters/Chapter07TransparencyDossier";
import { Chapter08ManifestoAndAction } from "@/components/chapters/Chapter08ManifestoAndAction";

export default function HomePage() {
  return (
    <ActionProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Chapter01Hero />
          <Chapter02RealityAndMeaning />
          <Chapter03SolutionAndDifference />
          <Chapter04ProcessAndStandards />
          <Chapter05CommunityAndSurvey />
          <Chapter06Faq />
          <Chapter07TransparencyDossier />
          <Chapter08ManifestoAndAction />
        </main>
        <Footer />
        <WebsiteQrShareModal />
        <QrSurveyModal />
      </div>
    </ActionProvider>
  );
}
