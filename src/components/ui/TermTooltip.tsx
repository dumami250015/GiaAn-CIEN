"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { HelpCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TermTooltipProps {
  term: string;
  explanation: string;
  className?: string;
}

/**
 * Portal-based Tap & Keyboard Accessible Clinical Glossary Popover.
 * Renders at document.body (z-50) with viewport clamping so it never collides with
 * stacking contexts or gets clipped on 375px mobile screens.
 */
export function TermTooltip({
  term,
  explanation,
  className,
}: TermTooltipProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number }>({
    top: 0,
    left: 16,
  });
  const popoverId = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePosition = useCallback(() => {
    const btn = triggerRef.current;
    if (!btn || typeof window === "undefined") return;
    const rect = btn.getBoundingClientRect();
    const popWidth = Math.min(336, window.innerWidth - 28);
    const clampedLeft = Math.max(
      14,
      Math.min(rect.left, window.innerWidth - popWidth - 14)
    );
    // Place above trigger if too close to bottom of viewport
    const placeAbove = rect.bottom + 210 > window.innerHeight && rect.top > 220;
    const top = placeAbove ? Math.max(14, rect.top - 188) : rect.bottom + 8;
    setCoords({ top, left: clampedLeft });
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePosition();

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition, { passive: true });
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, {
      passive: true,
    });
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, updatePosition]);

  return (
    <span className={cn("inline-block align-baseline", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? popoverId : undefined}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-11 items-center gap-1 px-1.5 -my-2 rounded-[var(--radius-sm)] font-medium text-brand-primary underline decoration-dotted decoration-brand-primary/70 underline-offset-4 transition-colors hover:bg-bg-subtle/70 cursor-pointer"
      >
        <span>{term}</span>
        <HelpCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
      </button>

      {mounted && open
        ? createPortal(
            <div
              ref={popoverRef}
              id={popoverId}
              role="dialog"
              aria-label={`Giải thích thuật ngữ ${term}`}
              style={{ top: `${coords.top}px`, left: `${coords.left}px` }}
              className="fixed z-50 w-[min(21rem,calc(100vw-1.75rem))] rounded-[var(--radius-md)] border border-line-strong bg-bg-paper p-4 text-left shadow-[0_18px_40px_-14px_rgba(30,36,33,0.28)]"
            >
              <div className="flex items-start justify-between gap-3">
                <strong className="type-label font-semibold uppercase tracking-[0.06em] text-brand-primary">
                  {term}
                </strong>
                <button
                  type="button"
                  aria-label="Đóng chú giải"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 min-w-11 -mr-2.5 -mt-2.5 items-center justify-center rounded text-ink-muted hover:text-ink-primary cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
              <p className="mt-1.5 type-label leading-relaxed text-ink-secondary">
                {explanation}
              </p>
            </div>,
            document.body
          )
        : null}
    </span>
  );
}
