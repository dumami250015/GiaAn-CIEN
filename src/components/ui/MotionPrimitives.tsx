"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setPending(false);
      return;
    }

    const rect = el.getBoundingClientRect();
    // Already visible or scrolled past (e.g. jump-scroll via navbar hash) -> reveal immediately
    if (rect.top < window.innerHeight * 0.94) {
      setPending(false);
      return;
    }

    setPending(true);

    const revealNow = () => setPending(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight
          ) {
            revealNow();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    window.addEventListener("hashchange", revealNow, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", revealNow);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal-pending={pending ? "true" : "false"}
      style={
        delay > 0 && !pending
          ? { transitionDelay: `${Math.round(delay * 1000)}ms` }
          : undefined
      }
      className={cn("reveal-item", className)}
    >
      {children}
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/**
 * Always renders the real target figure in initial DOM / SSR HTML (zero "0,0%" bug).
 * Smoothly counts up when entering the viewport on client unless reduced-motion is enabled.
 */
export function AnimatedCounter({
  target,
  decimals = 1,
  prefix = "",
  suffix = "",
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);
  const [displayVal, setDisplayVal] = useState<number>(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || hasAnimatedRef.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDisplayVal(target);
      return;
    }

    let frameId = 0;

    const runCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startVal = target * 0.35;
      const durationMs = 780;
      let startTs: number | null = null;

      const tick = (ts: number) => {
        if (startTs === null) startTs = ts;
        const progress = Math.min((ts - startTs) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = startVal + (target - startVal) * eased;
        setDisplayVal(progress < 1 ? current : target);
        if (progress < 1) {
          frameId = window.requestAnimationFrame(tick);
        }
      };

      frameId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          runCount();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
      setDisplayVal(target);
    };
  }, [target]);

  const formatted = displayVal.toFixed(decimals).replace(".", ",");

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
