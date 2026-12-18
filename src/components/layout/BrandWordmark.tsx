"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Khi có file logo chính thức (ví dụ: "/images/logo-gia-an.png"),
 * chỉ cần gán đường dẫn vào hằng số BRAND_LOGO_SRC bên dưới.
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
      <span className={cn("inline-flex items-center", className)}>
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
    <span className={cn("inline-flex flex-col leading-none select-none", className)}>
      <span
        className={cn(
          "font-serif-editorial text-[1.5rem] sm:text-[1.65rem] font-normal tracking-[-0.02em]",
          isLight ? "text-bg-canvas" : "text-ink-primary"
        )}
      >
        GIA AN
      </span>
      <span
        className={cn(
          "mt-1 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.26em]",
          isLight ? "text-bg-canvas/65" : "text-ink-muted"
        )}
      >
        MÁI ẤM BÌNH YÊN
      </span>
    </span>
  );
}
