import React from "react";
import { Reveal } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  dark?: boolean;
  className?: string;
}

/**
 * Enforces editorial discipline:
 * - Subtle plain-text eyebrow (never a decorative pill badge)
 * - Benefit/conclusion-driven Lora heading (weight 400, never bold)
 * - Single concise lead sentence (60-72ch max)
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <Reveal className={cn("max-w-3xl text-left", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 type-label font-medium tracking-[0.04em]",
            dark ? "text-bg-canvas/68" : "text-ink-muted"
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2
        className={cn(
          "font-serif-editorial type-h2",
          dark ? "text-bg-canvas" : "text-ink-primary"
        )}
      >
        {title}
      </h2>

      <p
        className={cn(
          "mt-4 max-w-[65ch] type-body",
          dark ? "text-bg-canvas/82" : "text-ink-secondary"
        )}
      >
        {description}
      </p>
    </Reveal>
  );
}
