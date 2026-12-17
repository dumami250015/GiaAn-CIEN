"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

export type ActionFormTab = "family" | "partner";

interface ActionContextValue {
  isWebsiteQrOpen: boolean;
  setWebsiteQrOpen: (open: boolean) => void;
  isSurveyQrOpen: boolean;
  setSurveyQrOpen: (open: boolean) => void;
  activeFormTab: ActionFormTab;
  selectedInterest: string;
  navigateToForm: (tab: ActionFormTab, interest?: string) => void;
}

const ActionContext = createContext<ActionContextValue | null>(null);

export function ActionProvider({ children }: { children: React.ReactNode }) {
  const [isWebsiteQrOpen, setWebsiteQrOpen] = useState(false);
  const [isSurveyQrOpen, setSurveyQrOpen] = useState(false);
  const [activeFormTab, setActiveFormTab] = useState<ActionFormTab>("family");
  const [selectedInterest, setSelectedInterest] = useState<string>(
    "Thí điểm miễn phí 15 hộ TP.HCM"
  );

  const navigateToForm = useCallback(
    (tab: ActionFormTab, interest?: string) => {
      setActiveFormTab(tab);
      if (interest) {
        setSelectedInterest(interest);
      }
      const el = document.getElementById("dang-ky-dong-hanh");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    []
  );

  return (
    <ActionContext.Provider
      value={{
        isWebsiteQrOpen,
        setWebsiteQrOpen,
        isSurveyQrOpen,
        setSurveyQrOpen,
        activeFormTab,
        selectedInterest,
        navigateToForm,
      }}
    >
      {children}
    </ActionContext.Provider>
  );
}

export function useProjectActions() {
  const ctx = useContext(ActionContext);
  if (!ctx) {
    throw new Error("useProjectActions must be used inside ActionProvider");
  }
  return ctx;
}
