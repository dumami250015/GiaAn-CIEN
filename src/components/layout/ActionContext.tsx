"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface ActionContextValue {
  isWebsiteQrOpen: boolean;
  setWebsiteQrOpen: (open: boolean) => void;
  isSurveyQrOpen: boolean;
  setSurveyQrOpen: (open: boolean) => void;
  preselectedConcern: string | null;
  scrollToPilotForm: (concernSlug?: string) => void;
}

const ActionContext = createContext<ActionContextValue | null>(null);

export function ActionProvider({ children }: { children: React.ReactNode }) {
  const [isWebsiteQrOpen, setWebsiteQrOpen] = useState(false);
  const [isSurveyQrOpen, setSurveyQrOpen] = useState(false);
  const [preselectedConcern, setPreselectedConcern] = useState<string | null>(
    null
  );

  const scrollToPilotForm = useCallback((concernSlug?: string) => {
    if (concernSlug) {
      setPreselectedConcern(concernSlug);
    }
    const el = document.getElementById("dang-ky-thi-diem");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    window.location.href = "/#dang-ky-thi-diem";
  }, []);

  return (
    <ActionContext.Provider
      value={{
        isWebsiteQrOpen,
        setWebsiteQrOpen,
        isSurveyQrOpen,
        setSurveyQrOpen,
        preselectedConcern,
        scrollToPilotForm,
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
