"use client";

import React from "react";
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  Clock,
  Layers,
  PhoneCall,
  Smartphone,
  Target,
  Zap,
} from "lucide-react";
import {
  QR_TOOL_HIGHLIGHTS,
  SITE_CONFIG,
  SOLUTION_POSITIONING,
  WORKFLOW_STEPS,
} from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const PILLAR_ICONS = [Target, Layers, PhoneCall];
const QR_ICONS = [Clock, Camera, Zap];

export function SolutionWorkflowAndQR() {
  return (
    <section
      id="giai-phap"
      className="border-b border-border-warm bg-bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
        <SectionHeading
          chapterBadge="PHẦN 02"
          eyebrow="GIẢI PHÁP CHUYÊN MÔN, ĐỐI THỦ & PHÁP LÝ"
          title="Quy trình chuẩn hóa từ Điều dưỡng — Biến bối rối thành kế hoạch rõ ràng"
          description="GIA AN thiết kế quy trình 4 bước tinh gọn, số hóa đầu vào qua mã QR thông minh và cá thể hóa đầu ra dưới sự giám sát 100% của cố vấn Điều dưỡng."
        />

        {/* Slide 12: Dark Emerald Solution Positioning Banner */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#132A2E] p-8 sm:p-10 lg:p-12 text-white shadow-warm-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-primary/30 blur-3xl"
            />
            <div className="relative mx-auto max-w-4xl text-center space-y-6">
              <span className="inline-flex items-center rounded-full bg-brand-accent px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                ĐỊNH VỊ GIẢI PHÁP GIA AN
              </span>

              <blockquote className="font-serif-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-white">
                {SOLUTION_POSITIONING.statement}
              </blockquote>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {SOLUTION_POSITIONING.pillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx];
                  return (
                    <span
                      key={pillar}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-[#A4DFCE]"
                    >
                      <Icon className="h-4 w-4" />
                      {pillar}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Slide 13: 4-Step Operating Workflow */}
        <div>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                CÁCH THỨC VẬN HÀNH
              </span>
              <h3 className="mt-1.5 font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
                Quy trình 4 bước tinh gọn, dễ nhân rộng
              </h3>
            </div>
          </Reveal>

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Desktop connecting SVG line */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-11 left-12 right-12 hidden lg:block h-2 w-[calc(100%-6rem)]"
              viewBox="0 0 1000 8"
              preserveAspectRatio="none"
            >
              <line
                x1="0"
                y1="4"
                x2="1000"
                y2="4"
                stroke="#0F6E66"
                strokeOpacity="0.25"
                strokeWidth="3"
                strokeDasharray="8 8"
              />
            </svg>

            {WORKFLOW_STEPS.map((step, idx) => (
              <Reveal key={step.stepNumber} delay={idx * 0.08}>
                <div className="relative flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-bg-card p-6 shadow-warm-sm hover:border-brand-primary/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="tabular-nums flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary font-serif-editorial text-xl font-bold text-white shadow-sm">
                        {step.stepNumber}
                      </span>
                      <span className="rounded-full bg-bg-subtle px-2.5 py-1 text-[11px] font-semibold text-ink-secondary">
                        {step.durationBadge}
                      </span>
                    </div>

                    <h4 className="mt-5 font-serif-editorial text-xl font-semibold text-ink-primary">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-brand-accent">
                      {step.slideSummary}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {step.expandedDetail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Handover Output Summary Strip */}
          <Reveal className="mt-6">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-brand-primary/20 bg-brand-primary-soft/60 px-6 py-4 text-xs sm:text-sm font-semibold text-brand-primary">
              <span className="uppercase tracking-wider text-ink-primary">
                Đầu ra bàn giao:
              </span>
              {SOLUTION_POSITIONING.deliverablesSummary.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-primary" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Slide 14: Smart QR Assessment Station */}
        <Reveal>
          <div className="rounded-3xl border border-border-warm bg-bg-subtle p-6 sm:p-8 lg:p-10 shadow-warm-sm">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left: Extracted Official Survey QR Card */}
              <div className="lg:col-span-5 flex flex-col items-center rounded-3xl border border-border-warm bg-white p-6 text-center shadow-warm-sm">
                <span className="rounded-full bg-brand-primary-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-brand-primary">
                  TRẠM KHẢO SÁT MÃ QR THÔNG MINH
                </span>

                <div className="mt-4 rounded-2xl border-2 border-brand-primary/20 bg-[#FAF8F5] p-3">
                  <img
                    src="/images/original/cien-survey-qr.jpg"
                    alt="Mã QR trải nghiệm biểu mẫu khảo sát 4 khu vực dự án GIA AN"
                    width={240}
                    height={240}
                    className="h-52 w-52 sm:h-56 sm:w-56 rounded-xl bg-white object-contain p-1.5"
                  />
                </div>

                <p className="mt-3 text-xs font-semibold text-brand-accent">
                  Quét mã QR để trải nghiệm biểu mẫu khảo sát
                </p>

                {/* Mobile-Friendly Direct Action Button (UX Upgrade from Section 9.1) */}
                <a
                  href={SITE_CONFIG.surveyFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-primary-hover transition-colors"
                >
                  <Smartphone className="h-4 w-4" />
                  Điền Biểu Mẫu Ngay Trên Điện Thoại
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="mt-2 text-[11px] text-ink-muted">
                  Tiện lợi khi bạn đang mở trang web trực tiếp trên smartphone
                </p>
              </div>

              {/* Right: 3 Lean Digitalization Advantages */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    CÔNG CỤ TIẾP CẬN TINH GỌN
                  </span>
                  <h3 className="mt-1.5 font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
                    Số hóa khảo sát & đánh giá qua mã QR thông minh
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-ink-secondary">
                    Giải quyết bài toán chi phí vận hành cao của mô hình thăm
                    nhà truyền thống, cho phép con cháu khởi tạo hồ sơ bảo vệ
                    cha mẹ chỉ trong vài phút.
                  </p>
                </div>

                <div className="space-y-4">
                  {QR_TOOL_HIGHLIGHTS.map((item, idx) => {
                    const Icon = QR_ICONS[idx];
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-4 rounded-2xl border border-border-warm bg-white p-4 sm:p-5"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary-soft text-brand-primary">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h4 className="text-base font-semibold text-ink-primary">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
