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
  yOffset = 18,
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
      transition={{ duration: skipSlide ? 0.2 : 0.42, delay, ease: CALM_EASE }}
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
  eyebrow: string;
  chapterBadge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  chapterBadge,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        "mb-12 lg:mb-14"
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-2.5 mb-3.5",
          align === "center" && "justify-center"
        )}
      >
        {chapterBadge && (
          <span
            className={cn(
              "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase",
              dark
                ? "bg-white/15 text-[#A4DFCE]"
                : "bg-brand-accent-soft text-brand-accent border border-brand-accent/20"
            )}
          >
            {chapterBadge}
          </span>
        )}
        <span
          className={cn(
            "inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide uppercase",
            dark
              ? "bg-[#0F6E66]/40 text-white border border-white/15"
              : "bg-brand-primary-soft text-brand-primary border border-brand-primary/20"
          )}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={cn(
          "font-serif-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.22] tracking-tight",
          dark ? "text-white" : "text-ink-primary"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed",
            dark ? "text-white/80" : "text-ink-secondary"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
