"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Replace this text wordmark with the approved GIA AN logo asset when one is supplied.
 */
export const BRAND_LOGO_SRC: string | null = null;

interface BrandWordmarkProps {
  variant?: "dark-ink" | "light-ink";
  className?: string;
}

export function BrandWordmark({
  variant = "dark-ink",
  className,
}: BrandWordmarkProps) {
  if (BRAND_LOGO_SRC) {
    return (
      <span className={cn("inline-flex min-h-11 items-center", className)}>
        <img
          src={BRAND_LOGO_SRC}
          alt="GIA AN — Mái Ấm Bình Yên"
          width={148}
          height={42}
          className="h-9 w-auto object-contain"
        />
      </span>
    );
  }

  const isLight = variant === "light-ink";

  return (
    <span
      className={cn(
        "inline-flex min-h-11 flex-col justify-center leading-none select-none",
        className
      )}
    >
      <span
        className={cn(
          "font-serif-editorial text-[1.375rem] sm:text-[1.625rem] tracking-[-0.015em]",
          isLight ? "text-bg-canvas" : "text-ink-primary"
        )}
      >
        GIA AN
      </span>
      <span
        className={cn(
          "mt-1 text-[0.625rem] sm:text-[0.6875rem] font-medium uppercase tracking-[0.14em] sm:tracking-[0.22em]",
          isLight ? "text-bg-canvas/72" : "text-ink-muted"
        )}
      >
        MÁI ẤM BÌNH YÊN
      </span>
    </span>
  );
}
