"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  yOffset = 14,
}: RevealProps) {
  const prefersReduced = useReducedMotion();
  const [isSenior, setIsSenior] = useState(false);

  useEffect(() => {
    const check = () =>
      setIsSenior(
        document.documentElement.getAttribute("data-text-scale") === "senior"
      );
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-text-scale"],
    });
    return () => observer.disconnect();
  }, []);

  const skipSlide = prefersReduced || isSenior;

  return (
    <motion.div
      initial={{ opacity: 0, y: skipSlide ? 0 : yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: skipSlide ? 0.2 : 0.5, delay, ease: CALM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  target,
  decimals = 1,
  prefix = "",
  suffix = "",
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();
  const [displayVal, setDisplayVal] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplayVal(target);
      return;
    }

    let startTimestamp: number | null = null;
    const durationMs = 1100;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayVal(target * eased);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayVal(target);
      }
    };

    const frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, target, prefersReduced]);

  const formatted = displayVal.toFixed(decimals).replace(".", ",");

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl text-left", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-3.5 text-xs font-medium uppercase tracking-[0.18em]",
            dark ? "text-bg-canvas/60" : "text-ink-muted"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.16] tracking-[-0.015em]",
          dark ? "text-bg-canvas" : "text-ink-primary"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-[60ch] text-base sm:text-[17px] leading-[1.75]",
            dark ? "text-bg-canvas/78" : "text-ink-secondary"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
