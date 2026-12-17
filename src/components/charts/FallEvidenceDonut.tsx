"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedCounter, CALM_EASE } from "@/components/ui/MotionPrimitives";

export function FallEvidenceDonut() {
  const prefersReduced = useReducedMotion();
  const radius = 76;
  const circumference = 2 * Math.PI * radius;
  const percentage = 69.6;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg
        width="196"
        height="196"
        viewBox="0 0 196 196"
        className="-rotate-90 transform"
        aria-label="Biểu đồ tròn: 69,6% các trường hợp té ngã ở người cao tuổi xảy ra trong chính ngôi nhà"
      >
        <circle
          cx="98"
          cy="98"
          r={radius}
          fill="transparent"
          stroke="#F4DCE0"
          strokeWidth="18"
        />
        <motion.circle
          cx="98"
          cy="98"
          r={radius}
          fill="transparent"
          stroke="#C53030"
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{
            strokeDashoffset: prefersReduced ? strokeDashoffset : circumference,
          }}
          whileInView={{ strokeDashoffset }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: CALM_EASE }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#C53030]">
          <AnimatedCounter target={69.6} decimals={1} suffix="%" />
        </span>
        <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
          Tại chính ngôi nhà
        </span>
      </div>
    </div>
  );
}
