"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "gia-an-senior-text-scale";

export function useSeniorTextScale() {
  const [isSeniorScale, setIsSeniorScale] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) === "senior";
      setIsSeniorScale(saved);
      document.documentElement.setAttribute(
        "data-text-scale",
        saved ? "senior" : "normal"
      );
    } catch {
      // Ignore storage access errors in private webviews
    }
  }, []);

  const toggleSeniorScale = useCallback(() => {
    setIsSeniorScale((prev) => {
      const next = !prev;
      const mode = next ? "senior" : "normal";
      document.documentElement.setAttribute("data-text-scale", mode);
      try {
        window.localStorage.setItem(STORAGE_KEY, mode);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return { isSeniorScale, toggleSeniorScale };
}
