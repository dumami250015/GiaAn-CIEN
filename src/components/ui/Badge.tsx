import React from "react";
import type { PriorityCode } from "@/types/project";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | PriorityCode
  | "recommended"
  | "status"
  | "todo";

interface BadgeProps {
  tone: BadgeTone;
  children: React.ReactNode;
  className?: string;
}

const TONE_STYLES: Record<BadgeTone, string> = {
  P1: "bg-transparent text-p1-ink border-l-2 border-p1",
  P2: "bg-transparent text-p2-ink border-l-2 border-p2",
  P3: "bg-transparent text-p3-ink border-l-2 border-p3",
  recommended: "bg-brand-primary text-bg-canvas border border-brand-primary",
  status: "bg-transparent text-ink-secondary border-l-2 border-line-strong",
  todo: "bg-transparent text-brand-cta border-l-2 border-brand-accent",
};

/**
 * Strictly reserved for real semantic risk priorities (P1-P3) and genuine status/TODO markers.
 * Never used as decorative section-top pills.
 */
export function Badge({ tone, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 type-label font-semibold leading-none tracking-[0.04em]",
        TONE_STYLES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
