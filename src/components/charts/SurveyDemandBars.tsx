"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { INITIAL_DEMAND_SURVEY } from "@/data/cien-project-data";
import { CALM_EASE } from "@/components/ui/MotionPrimitives";

const BAR_COLORS = [
  "bg-[#0F6E66]",
  "bg-[#18795B]",
  "bg-[#C85A32]",
  "bg-[#B76E12]",
  "bg-[#435060]",
];

export function SurveyDemandBars() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-5">
      {INITIAL_DEMAND_SURVEY.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-2xl border border-border-warm bg-bg-canvas/70 p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h4 className="text-sm sm:text-base font-semibold text-ink-primary">
                {item.label}
              </h4>
              <span className="text-xs font-medium text-ink-muted">
                ({item.ratioNote})
              </span>
            </div>
            <span className="tabular-nums font-serif-editorial text-xl sm:text-2xl font-bold text-brand-primary">
              {item.percentFormatted}
            </span>
          </div>

          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#E6DFD5]">
            <motion.div
              className={`h-full rounded-full ${BAR_COLORS[idx % BAR_COLORS.length]}`}
              initial={{ width: prefersReduced ? `${item.percent}%` : "0%" }}
              whileInView={{ width: `${item.percent}%` }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.9,
                delay: idx * 0.08,
                ease: CALM_EASE,
              }}
            />
          </div>

          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink-secondary">
            {item.expandedInsight}
          </p>
        </div>
      ))}
    </div>
  );
}
