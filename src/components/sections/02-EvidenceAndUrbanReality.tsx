"use client";

import React from "react";
import { BookOpenCheck, Building2, Users } from "lucide-react";
import {
  SCIENTIFIC_CITATION,
  SCIENTIFIC_METRICS,
  URBAN_REALITY_STATS,
  URBAN_SURVEY_AGE_NOTE,
} from "@/data/cien-project-data";
import {
  AnimatedCounter,
  Reveal,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { FallEvidenceDonut } from "@/components/charts/FallEvidenceDonut";
import { cn } from "@/lib/utils";

const TONE_CLASSES = {
  crimson: "text-[#C53030] bg-[#FFF0F0] border-[#F8B4B4]",
  teal: "text-[#18795B] bg-[#ECF8F4] border-[#A4DFCE]",
  amber: "text-[#B76E12] bg-[#FEF7EC] border-[#F6D59E]",
  slate: "text-[#0F6E66] bg-[#E6F4F2] border-[#0F6E66]/25",
};

export function EvidenceAndUrbanReality() {
  const mainMetric = SCIENTIFIC_METRICS[0];
  const secondaryMetrics = SCIENTIFIC_METRICS.slice(1);

  return (
    <section
      id="thuc-trang"
      className="border-b border-border-warm bg-bg-subtle py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          chapterBadge="PHẦN 01"
          eyebrow="BỐI CẢNH THỊ TRƯỜNG & BẰNG CHỨNG KHOA HỌC TẠI VIỆT NAM"
          title="Phần lớn ca té ngã ở người cao tuổi xảy ra ngay tại chính ngôi nhà"
          description="Bằng chứng y khoa tại Bệnh viện Lão khoa Trung ương kết hợp cùng khảo sát thực tế tại đô thị cho thấy một nhu cầu phòng ngừa cấp thiết ngay trong không gian sinh hoạt hàng ngày nhưng chưa được đáp ứng bài bản."
        />

        {/* Tier 1: Scientific Evidence Bento Grid (Slide 05) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured 69.6% Donut Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 shadow-warm-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#FFF0F0] px-3 py-1 text-xs font-semibold text-[#C53030] border border-[#F8B4B4]">
                  {mainMetric.subNote}
                </span>
                <span className="text-xs font-medium text-ink-muted">
                  n = 539 (IJERPH 2021)
                </span>
              </div>

              <div className="my-6 flex justify-center">
                <FallEvidenceDonut />
              </div>

              <div>
                <h3 className="font-serif-editorial text-xl font-semibold text-ink-primary">
                  {mainMetric.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {mainMetric.expandedExplanation}
                </p>
              </div>
            </div>
          </Reveal>

          {/* 3 Supporting Scientific Metric Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-1">
            {secondaryMetrics.map((metric, idx) => (
              <Reveal key={metric.id} delay={idx * 0.08}>
                <div className="flex h-full flex-col sm:flex-row lg:items-center gap-4 sm:gap-6 rounded-3xl border border-border-warm bg-bg-card p-6 shadow-warm-sm">
                  <div
                    className={cn(
                      "flex h-20 w-28 shrink-0 flex-col items-center justify-center rounded-2xl border px-3",
                      TONE_CLASSES[metric.accentTone]
                    )}
                  >
                    <span className="font-serif-editorial text-2xl sm:text-3xl font-bold">
                      <AnimatedCounter
                        target={metric.numericTarget}
                        decimals={metric.decimals}
                        prefix={metric.prefix}
                        suffix={metric.suffix}
                      />
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                      {metric.subNote}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-ink-primary">
                      {metric.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {metric.expandedExplanation}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Scientific Citation Strip */}
        <Reveal className="mt-6">
          <div className="flex items-start sm:items-center gap-3 rounded-2xl border border-brand-primary/20 bg-white px-5 py-3.5 text-xs sm:text-sm text-ink-secondary">
            <BookOpenCheck className="h-5 w-5 shrink-0 text-brand-primary mt-0.5 sm:mt-0" />
            <p>{SCIENTIFIC_CITATION}</p>
          </div>
        </Reveal>

        {/* Tier 2: Urban Daytime Living Reality (Slide 06) */}
        <div className="mt-14 rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 lg:p-10 shadow-warm-sm">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-accent">
                  <Building2 className="h-3.5 w-3.5" />
                  THỰC TRẠNG SINH HOẠT TẠI ĐÔ THỊ
                </span>
                <h3 className="mt-3 font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
                  Nhiều người cao tuổi tự sinh hoạt một mình vào ban ngày trong
                  nhà phố nhiều tầng
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {URBAN_REALITY_STATS.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-border-warm bg-bg-canvas p-5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="tabular-nums font-serif-editorial text-3xl font-bold text-brand-primary">
                        {stat.value}
                      </span>
                      <span className="rounded-full bg-brand-primary-soft px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
                        {stat.householdRatio}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-sm sm:text-base font-semibold text-ink-primary">
                      {stat.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                      {stat.expandedDescription}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2.5 rounded-xl bg-bg-subtle px-4 py-3 text-xs sm:text-sm font-medium text-ink-secondary">
                <Users className="h-4 w-4 shrink-0 text-brand-primary" />
                <span>{URBAN_SURVEY_AGE_NOTE}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border-warm bg-bg-canvas p-2">
                <img
                  src="/images/editorial/urban-daytime-elderly-alone.webp"
                  alt="Người cao tuổi Việt Nam tự sinh hoạt ban ngày trong ngôi nhà phố có cầu thang"
                  width={1152}
                  height={864}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
