"use client";

import React from "react";
import {
  CLINICAL_GLOSSARY,
  REALITY_METRICS,
  SCIENTIFIC_CITATION,
  VALUE_PILLARS,
} from "@/data/cien-project-data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter, Reveal } from "@/components/ui/MotionPrimitives";
import { TermTooltip } from "@/components/ui/TermTooltip";
import { cn } from "@/lib/utils";

export function Stage02RealityStats() {
  const cochraneTerm = CLINICAL_GLOSSARY.COCHRANE;

  return (
    <section
      id="thuc-trang"
      className="scroll-mt-20 bg-bg-sand py-20 lg:py-28"
    >
      <div className="editorial-container space-y-14 lg:space-y-18">
        <SectionHeader
          eyebrow="Chặng 02 — Vấn đề & Số liệu thực tế"
          title="Gần 7 trên 10 cú ngã tuổi già không xảy ra ngoài đường phố, mà ngay trên nền gạch trong nhà."
          description="Khi thị lực và phản xạ thăng bằng chậm lại tự nhiên sau tuổi 60, những chi tiết nhỏ trong nhà ống đô thị dễ trở thành rủi ro lớn nếu gia đình chưa kịp nhận diện."
        />

        {/* Unboxed Large Stat Strip with Thin Vertical Hairlines & Visual Proportion Bars */}
        <Reveal>
          <div className="grid grid-cols-1 gap-9 border-y border-line-hair py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {REALITY_METRICS.map((metric, idx) => (
              <div
                key={metric.id}
                className={cn(
                  "flex flex-col justify-between space-y-4",
                  idx < 3 && "lg:border-r lg:border-line-hair lg:pr-7",
                  idx > 0 && "lg:pl-7"
                )}
              >
                <div className="space-y-3">
                  <p
                    className={cn(
                      "type-stat font-semibold",
                      metric.id === "cochrane-reduction"
                        ? "text-brand-primary"
                        : "text-ink-primary"
                    )}
                  >
                    <AnimatedCounter
                      target={metric.numericTarget}
                      decimals={metric.decimals}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </p>

                  {/* Visual Proportion Bar */}
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full overflow-hidden rounded-full bg-line-hair"
                  >
                    <div
                      className={cn(
                        "h-full rounded-full",
                        metric.id === "cochrane-reduction"
                          ? "bg-brand-primary"
                          : metric.isExploratorySurvey
                          ? "bg-brand-accent"
                          : "bg-ink-primary/80"
                      )}
                      style={{ width: `${metric.barPercent}%` }}
                    />
                  </div>

                  <h3 className="type-h3 font-medium text-ink-primary">
                    {metric.label}
                  </h3>

                  <p className="type-ui text-ink-secondary">{metric.detail}</p>
                </div>

                <p className="pt-1 type-label font-medium text-ink-muted">
                  {metric.sourceTag}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 type-label text-ink-muted">
            {SCIENTIFIC_CITATION} Xem thêm chú giải{" "}
            <TermTooltip
              term={cochraneTerm.term}
              explanation={cochraneTerm.explanation}
            />
            .
          </p>
        </Reveal>

        {/* Asymmetric 2-Column Urban Townhouse Context (Using urban-daytime-elderly-alone.webp) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <figure className="space-y-2.5">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line-hair bg-bg-subtle">
                <img
                  src="/images/editorial/urban-daytime-elderly-alone.webp"
                  alt="Ông cụ tự rót trà một mình vào ban ngày trong căn nhà phố nhiều tầng điển hình tại Việt Nam"
                  width={1152}
                  height={864}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="type-label text-ink-muted">
                Thực tế nhà ống TP.HCM: cầu thang nhiều tầng và khoảng lặng ban
                ngày khi con cháu đi làm (khảo sát thăm dò, n=16).
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 space-y-6 text-left">
            <h3 className="font-serif-editorial type-h3 text-ink-primary">
              Sự im lặng vì sợ làm phiền con cái — và lý do gia đình cần một lộ
              trình rõ ràng
            </h3>

            <div className="divide-y divide-line-hair border-y border-line-hair">
              {VALUE_PILLARS.map((pillar, idx) => (
                <div key={pillar.id} className="py-5 space-y-1.5">
                  <div className="flex items-baseline gap-3.5">
                    <span className="type-label font-semibold text-brand-primary tabular-nums">
                      0{idx + 1}
                    </span>
                    <h4 className="type-ui font-semibold text-ink-primary">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="pl-7 type-ui text-ink-secondary">
                    {pillar.expandedDescription}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
