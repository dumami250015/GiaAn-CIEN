"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  PILOT_BUDGET_ITEMS,
  PILOT_BUDGET_TOTAL_VND,
} from "@/data/cien-project-data";
import { CALM_EASE } from "@/components/ui/MotionPrimitives";

export function PilotBudgetChart() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-warm pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
            DỰ TOÁN THÍ ĐIỂM 15 HỘ TẠI TP.HCM
          </span>
          <h4 className="mt-1 font-serif-editorial text-xl font-semibold text-ink-primary">
            Tổng ngân sách khởi tạo tinh gọn
          </h4>
        </div>
        <span className="tabular-nums font-serif-editorial text-2xl sm:text-3xl font-bold text-brand-primary">
          {PILOT_BUDGET_TOTAL_VND}
        </span>
      </div>

      {/* Stacked visual bar */}
      <div className="flex h-4 w-full overflow-hidden rounded-full bg-bg-subtle">
        {PILOT_BUDGET_ITEMS.map((item) => (
          <div
            key={item.id}
            style={{
              width: `${item.sharePercent}%`,
              backgroundColor: item.color,
            }}
            title={`${item.category}: ${item.amountFormatted} (${item.sharePercent.toString().replace(".", ",")}%)`}
          />
        ))}
      </div>

      {/* Detailed rows */}
      <div className="space-y-3">
        {PILOT_BUDGET_ITEMS.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-2xl border border-border-warm bg-bg-canvas p-3.5 sm:p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm font-semibold text-ink-primary">
                  {item.category}{" "}
                  <span className="text-xs font-medium text-ink-muted">
                    ({item.sharePercent.toFixed(1).replace(".", ",")}%)
                  </span>
                </span>
              </div>
              <span className="tabular-nums text-sm sm:text-base font-bold text-ink-primary">
                {item.amountFormatted}
              </span>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E6DFD5]">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
                initial={{
                  width: prefersReduced ? `${item.sharePercent}%` : "0%",
                }}
                whileInView={{ width: `${item.sharePercent}%` }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.08,
                  ease: CALM_EASE,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
