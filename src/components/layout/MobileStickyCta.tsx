"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useProjectActions } from "./ActionContext";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * Mobile Sticky Bottom CTA Bar:
 * - Only appears AFTER scrolling past Stage 1 (Hero)
 * - Automatically hides when Stage 9 (#dang-ky-thi-diem) enters the viewport so it never covers the submit button
 */
export function MobileStickyCta() {
  const { scrollToPilotForm } = useProjectActions();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let pastHero = false;
    let inForm = false;

    const syncVisibility = () => {
      setVisible(pastHero && !inForm);
    };

    const heroEl = document.getElementById("top");
    const formEl = document.getElementById("dang-ky-thi-diem");

    const heroObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          pastHero =
            !entry.isIntersecting && entry.boundingClientRect.top < 0;
          syncVisibility();
        }
      },
      { threshold: 0.05 }
    );

    const formObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Hide sticky bar when user reaches the Registration Form OR scrolls below it into Footer
          inForm =
            entry.isIntersecting || entry.boundingClientRect.top < 0;
          syncVisibility();
        }
      },
      { threshold: 0.05, rootMargin: "80px 0px 0px 0px" }
    );

    if (heroEl) heroObserver.observe(heroEl);
    if (formEl) formObserver.observe(formEl);

    return () => {
      heroObserver.disconnect();
      formObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 md:hidden border-t border-line-strong bg-bg-canvas/96 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md shadow-[0_-8px_24px_-12px_rgba(30,36,33,0.18)] transition-transform duration-300",
        visible ? "translate-y-0" : "translate-y-full pointer-events-none"
      )}
    >
      <Button
        variant="primary"
        tabIndex={visible ? 0 : -1}
        onClick={() => scrollToPilotForm()}
        className="w-full px-5 py-3"
      >
        <span>Đăng ký thí điểm miễn phí</span>
        <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
      </Button>
    </div>
  );
}
