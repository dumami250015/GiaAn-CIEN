"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, CheckCircle2, Sparkles } from "lucide-react";
import { HOME_RISK_ZONES } from "@/data/cien-project-data";
import {
  CALM_EASE,
  Reveal,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const PRIORITY_BADGE_STYLE = {
  P1: "bg-[#FFF0F0] text-[#C53030] border-[#F8B4B4]",
  P2: "bg-[#FEF7EC] text-[#B76E12] border-[#F6D59E]",
  P3: "bg-[#ECF8F4] text-[#18795B] border-[#A4DFCE]",
};

export function InteractiveHomeRiskZones() {
  const [activeSlug, setActiveSlug] = useState(HOME_RISK_ZONES[0].slug);
  const activeZone =
    HOME_RISK_ZONES.find((z) => z.slug === activeSlug) || HOME_RISK_ZONES[0];

  return (
    <section
      id="nguy-co"
      className="border-b border-border-warm bg-bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="NHẬN DIỆN NGUY CƠ THỰC TẾ TRONG NGÔI NHÀ VIỆT"
          title="Mô hình tương tác: 4 khu vực nguy cơ cao nhất trong ngôi nhà"
          description="Chạm vào từng điểm nóng (01 – 04) trên mặt cắt ngôi nhà phố 2 tầng để khám phá tỷ lệ gia đình lo ngại, cơ chế gây té ngã dưới góc nhìn Điều dưỡng lão khoa và hướng khắc phục chuẩn GIA AN."
        />

        {/* Quick 4-Zone Selector Tabs */}
        <Reveal className="mb-8">
          <div
            role="tablist"
            aria-label="Chọn khu vực trong ngôi nhà"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {HOME_RISK_ZONES.map((zone) => {
              const isSelected = zone.slug === activeZone.slug;
              return (
                <button
                  key={zone.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlug(zone.slug)}
                  className={cn(
                    "relative rounded-2xl border p-3.5 sm:p-4 text-left transition-all cursor-pointer",
                    isSelected
                      ? "border-brand-primary bg-white shadow-warm-sm"
                      : "border-border-warm bg-bg-subtle/60 hover:bg-white"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-zone-indicator"
                      transition={{ duration: 0.28, ease: CALM_EASE }}
                      className="absolute inset-x-4 bottom-0 h-1 rounded-t-full bg-brand-primary"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-brand-primary">
                      {zone.order}. {zone.name}
                    </span>
                    <span className="tabular-nums rounded-full bg-brand-accent-soft px-2 py-0.5 text-[11px] font-bold text-brand-accent">
                      {zone.concernLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-muted line-clamp-1">
                    {zone.slideSummary}
                  </p>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Main Interactive Split View: Left 2.5D Cutaway House + Right Clinical Breakdown */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: 2.5D Isometric Vietnamese House Cutaway with Pulsing Pins */}
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-border-warm bg-white p-3 sm:p-5 shadow-warm-md">
              <div className="relative">
                <img
                  src="/images/editorial/vietnamese-house-4zones-cutaway.webp"
                  alt="Mặt cắt 2.5D ngôi nhà phố Việt Nam minh họa 4 khu vực nguy cơ: Nhà tắm & WC, Cầu thang, Bếp & Lối đi, Phòng ngủ"
                  width={1344}
                  height={756}
                  className="w-full rounded-2xl object-cover"
                />

                {/* 4 Interactive Hotspot Pins */}
                {HOME_RISK_ZONES.map((zone) => {
                  const isSelected = zone.slug === activeZone.slug;
                  return (
                    <button
                      key={zone.slug}
                      type="button"
                      onClick={() => setActiveSlug(zone.slug)}
                      style={{
                        left: `${zone.hotspotCoords.xPercent}%`,
                        top: `${zone.hotspotCoords.yPercent}%`,
                      }}
                      aria-label={`Xem khu vực ${zone.order}: ${zone.name} (${zone.concernLabel})`}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -inset-2 rounded-full transition-opacity",
                          isSelected
                            ? "animate-ping bg-brand-accent/40 opacity-75"
                            : "bg-brand-primary/20 opacity-0 group-hover:opacity-100"
                        )}
                      />
                      <span
                        className={cn(
                          "relative flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold shadow-md transition-transform",
                          isSelected
                            ? "scale-110 border-white bg-brand-accent text-white"
                            : "border-white bg-brand-primary text-white hover:scale-105"
                        )}
                      >
                        <span>{zone.order}</span>
                        <span className="hidden sm:inline">{zone.name}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-ink-muted">
                <span>
                  💡 Bấm trực tiếp vào số <strong>01 – 04</strong> trên ngôi nhà
                  để chuyển phòng
                </span>
                <span className="font-medium text-brand-primary">
                  Đang xem: {activeZone.order}. {activeZone.name}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Active Zone Deep Clinical & Safety Detail Card */}
          <div className="lg:col-span-5">
            <motion.div
              key={activeZone.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: CALM_EASE }}
              className="rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-7 shadow-warm-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                  {activeZone.rankLabel}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-bold",
                    PRIORITY_BADGE_STYLE[activeZone.recommendedPriority]
                  )}
                >
                  Khuyến nghị trọng tâm: {activeZone.recommendedPriority}
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-ink-primary">
                  {activeZone.order}. {activeZone.name}
                </h3>
                <span className="tabular-nums font-serif-editorial text-2xl font-bold text-brand-accent">
                  {activeZone.concernLabel}
                </span>
              </div>

              {/* Concern Rate Bar */}
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-bg-subtle">
                <motion.div
                  key={`bar-${activeZone.slug}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${activeZone.concernRatePercent}%` }}
                  transition={{ duration: 0.55, ease: CALM_EASE }}
                  className="h-full rounded-full bg-brand-accent"
                />
              </div>

              {/* Interior Safe Upgrade Photo */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-border-warm">
                <img
                  src={activeZone.imageSrc}
                  alt={`Không gian ${activeZone.name} sau khi cải thiện an toàn chuẩn GIA AN`}
                  width={1000}
                  height={750}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              {/* Risk vs Nursing Clinical Analysis */}
              <div className="mt-5 rounded-2xl border border-[#F8B4B4]/70 bg-[#FFF0F0]/60 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#C53030]">
                  <AlertTriangle className="h-4 w-4" />
                  Nguy cơ ghi nhận: {activeZone.slideSummary}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {activeZone.clinicalExplanation}
                </p>
              </div>

              {/* Sample GIA AN Interventions */}
              <div className="mt-4 space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  Giải pháp cải thiện mẫu từ GIA AN:
                </p>
                <ul className="space-y-2">
                  {activeZone.sampleInterventions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-ink-primary"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-primary mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
