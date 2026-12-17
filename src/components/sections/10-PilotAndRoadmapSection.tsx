"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Filter,
  MapPin,
  Megaphone,
} from "lucide-react";
import {
  ACQUISITION_CHANNELS,
  CONVERSION_FUNNEL_STEPS,
  PILOT_KPI_GAUGES,
  PILOT_PLAN_HCMC,
  SIX_MONTH_ROADMAP,
  THREE_STAGE_MASTER_ROADMAP,
} from "@/data/cien-project-data";
import {
  CALM_EASE,
  Reveal,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";

export function PilotAndRoadmapSection() {
  const prefersReduced = useReducedMotion();
  const { navigateToForm } = useProjectActions();

  return (
    <section className="border-b border-border-warm bg-bg-subtle py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
        <SectionHeading
          eyebrow="KẾ HOẠCH THÍ ĐIỂM THỰC TẾ & LỘ TRÌNH THỰC THI"
          title="Thí điểm 15 hộ tại TP.HCM & 6 tháng kiểm chứng toàn diện trước khi nhân rộng"
          description="Bắt đầu từ quy mô nhỏ, bám sát địa bàn gần Trường Đại học Văn Lang để đo lường bằng được sự thay đổi hành vi an toàn thực tế tại từng hộ gia đình trong 14 ngày."
        />

        {/* Slide 25: 15-Household HCMC Pilot Spotlight Card */}
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-border-warm bg-bg-card shadow-warm-md">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[260px]">
                <img
                  src="/images/editorial/hcmc-neighborhood-pilot.webp"
                  alt="Khu dân cư nhà phố TP. Hồ Chí Minh nơi triển khai thí điểm 15 hộ gia đình của dự án GIA AN"
                  width={1344}
                  height={756}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#132A2E]/85 via-[#132A2E]/20 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3 py-1 text-xs font-bold">
                      <MapPin className="h-3.5 w-3.5" />
                      ĐỊA BÀN KHỞI ĐẦU: TP. HỒ CHÍ MINH
                    </span>
                    <p className="mt-2 font-serif-editorial text-xl font-semibold">
                      {PILOT_PLAN_HCMC.headline}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
                {/* 3 Quantitative Badges */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {PILOT_PLAN_HCMC.badges.map((b) => (
                    <div
                      key={b.value}
                      className="rounded-2xl border border-brand-primary/20 bg-brand-primary-soft/55 p-3.5 sm:p-4 text-center"
                    >
                      <p className="tabular-nums font-serif-editorial text-xl sm:text-2xl font-bold text-brand-primary">
                        {b.value}
                      </p>
                      <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-ink-secondary">
                        {b.sub}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 3 Pilot Execution Criteria */}
                <div className="space-y-3">
                  {PILOT_PLAN_HCMC.details.map((d) => (
                    <div
                      key={d.label}
                      className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 rounded-2xl border border-border-warm bg-bg-canvas px-4 py-3.5"
                    >
                      <span className="shrink-0 text-xs sm:text-sm font-bold text-brand-primary">
                        ◆ {d.label}:
                      </span>
                      <span className="text-xs sm:text-sm text-ink-secondary">
                        {d.content}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      navigateToForm(
                        "family",
                        "Đăng ký 15 hộ thí điểm miễn phí TP.HCM"
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-2xl bg-brand-accent px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Đăng ký Tham gia 1 trong 15 Hộ Thí điểm Miễn phí
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Slide 26: 6-Month Execution Timeline (T1-T6) & 3 KPI Radial Gauges */}
        <div className="space-y-10">
          <Reveal>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
              Lộ trình 6 tháng kiểm chứng (T1 – T6) & 3 chỉ số đo lường cốt lõi
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {SIX_MONTH_ROADMAP.map((m, idx) => (
              <Reveal key={m.monthCode} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border-warm bg-bg-card p-5 shadow-warm-sm">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-brand-primary px-2.5 py-1 text-xs font-bold text-white">
                        {m.monthCode}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {m.monthTitle}
                      </span>
                    </div>
                    <h4 className="mt-3 text-sm sm:text-base font-bold text-ink-primary">
                      {m.slideSummary}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {m.expandedDeliverable}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 3 KPI Radial Gauges */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILOT_KPI_GAUGES.map((kpi, idx) => {
              const r = 46;
              const c = 2 * Math.PI * r;
              const offset = c - (kpi.percentValue / 100) * c;
              const strokeColor = idx === 2 ? "#C85A32" : "#0F6E66";

              return (
                <Reveal key={kpi.id} delay={idx * 0.08}>
                  <div className="flex items-center gap-5 rounded-3xl border border-border-warm bg-bg-card p-6 shadow-warm-sm">
                    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                      <svg
                        width="112"
                        height="112"
                        viewBox="0 0 112 112"
                        className="-rotate-90"
                        aria-label={`${kpi.targetText} - ${kpi.label}`}
                      >
                        <circle
                          cx="56"
                          cy="56"
                          r={r}
                          fill="transparent"
                          stroke="#E6DFD5"
                          strokeWidth="10"
                        />
                        <motion.circle
                          cx="56"
                          cy="56"
                          r={r}
                          fill="transparent"
                          stroke={strokeColor}
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeDasharray={c}
                          initial={{
                            strokeDashoffset: prefersReduced ? offset : c,
                          }}
                          whileInView={{ strokeDashoffset: offset }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 1.0, ease: CALM_EASE }}
                        />
                      </svg>
                      <span className="tabular-nums absolute font-serif-editorial text-lg font-bold text-ink-primary">
                        {kpi.targetText}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-serif-editorial text-lg font-bold text-ink-primary">
                        {kpi.label}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                        {kpi.meaning}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Slide 24: 4 Acquisition Channels & 4-Step Conversion Funnel */}
        <Reveal>
          <div className="rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 lg:p-10 shadow-warm-sm">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-accent">
                  <Megaphone className="h-3.5 w-3.5" />
                  TIẾP CẬN KHÁCH HÀNG & TRUYỀN THÔNG
                </span>
                <h3 className="font-serif-editorial text-2xl font-semibold text-ink-primary">
                  4 kênh tiếp cận gần gũi với gia đình Việt
                </h3>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {ACQUISITION_CHANNELS.map((ch) => (
                    <div
                      key={ch.title}
                      className="rounded-2xl border border-border-warm bg-bg-canvas p-4"
                    >
                      <h4 className="text-sm font-bold text-brand-primary">
                        {ch.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
                        {ch.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4-Step Conversion Funnel */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#132A2E] p-6 text-white">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A4DFCE]">
                    <Filter className="h-3.5 w-3.5" />
                    PHỄU CHUYỂN ĐỔI 4 BƯỚC ĐO LƯỜNG
                  </span>
                  <div className="mt-5 space-y-2.5">
                    {CONVERSION_FUNNEL_STEPS.map((step, idx) => {
                      const widths = ["w-full", "w-[92%]", "w-[84%]", "w-[76%]"];
                      return (
                        <div
                          key={step}
                          className={`${widths[idx]} mx-auto rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-center text-xs sm:text-sm font-semibold`}
                        >
                          {step}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <p className="mt-4 text-center text-xs text-white/70">
                  Đo lường xuyên suốt từ lượt quét QR đầu tiên đến hành động cải
                  tạo thật sự trong nhà.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Slide 03: 3-Stage Master Roadmap (Short / Medium / Long Term) */}
        <div className="space-y-8">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-brand-primary">
              <Compass className="h-3.5 w-3.5" />
              MỤC TIÊU CỦA DỰ ÁN • TẦM NHÌN DÀI HẠN
            </span>
            <h3 className="mt-2.5 font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
              Lộ trình 3 giai đoạn từ kiểm chứng thực tế đến dẫn đầu hệ sinh thái
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {THREE_STAGE_MASTER_ROADMAP.map((stage, idx) => (
              <Reveal key={stage.horizonBadge} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-7 shadow-warm-sm">
                  <div>
                    <span className="inline-block rounded-full bg-brand-primary px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      {stage.horizonBadge}
                    </span>
                    <h4 className="mt-4 font-serif-editorial text-2xl font-bold text-ink-primary">
                      {stage.title}
                    </h4>

                    <ul className="mt-4 space-y-2.5">
                      {stage.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-sm text-ink-primary"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-primary mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 border-t border-border-warm pt-3 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                      {stage.expandedVision}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
