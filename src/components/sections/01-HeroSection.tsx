"use client";

import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Home,
  QrCode,
  ShieldPlus,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, VALUE_PILLARS } from "@/data/cien-project-data";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";

const PILLAR_ICONS = {
  HeartHandshake,
  ShieldPlus,
  Home,
};

export function HeroSection() {
  const { setSurveyQrOpen, navigateToForm } = useProjectActions();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border-warm bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5] to-[#F2ECE4] pt-8 pb-20 lg:pt-14 lg:pb-24"
    >
      {/* Decorative soft radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-primary/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-brand-accent/8 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Hero Split Grid 7:5 */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Academic Badge + Headline + Actions */}
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl border border-border-warm bg-white px-3.5 py-2 shadow-warm-sm">
              <img
                src="/images/original/vlu-nursing-logo.png"
                alt="Trường Đại học Văn Lang - Khoa Điều Dưỡng"
                width={196}
                height={38}
                className="h-7 sm:h-8 w-auto object-contain"
              />
              <span className="hidden sm:inline-block h-4 w-px bg-border-warm" />
              <span className="text-xs font-semibold text-ink-secondary">
                Nhóm thực hiện: <strong className="text-brand-primary">CIEN</strong>{" "}
                • TP.HCM, 19/12/2026
              </span>
            </div>

            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary-soft px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-primary">
                <Sparkles className="h-3.5 w-3.5" />
                {SITE_CONFIG.fullTitle}
              </span>

              <h1 className="font-serif-editorial text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.16] tracking-tight text-ink-primary">
                <span className="text-brand-primary">GIA AN</span> — Gìn giữ sự
                tự chủ tuổi già từ chính mái nhà quen thuộc.
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-ink-secondary">
                Giải pháp đánh giá và thiết kế lộ trình cải thiện môi trường
                sống an toàn tại nhà cho người cao tuổi (≥60 tuổi) chuẩn Điều
                dưỡng. Chúng tôi biến nỗi lo té ngã mơ hồ thành{" "}
                <strong className="font-semibold text-ink-primary">
                  Bản đồ an toàn theo từng phòng & thứ tự ưu tiên P1–P2–P3
                </strong>{" "}
                — để ông bà tự tin sống độc lập mỗi ngày và con cháu trọn vẹn an
                tâm.
              </p>
            </div>

            {/* Dual CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => setSurveyQrOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-brand-primary px-6 py-4 text-sm sm:text-base font-semibold text-white shadow-warm-md hover:bg-brand-primary-hover transition-all cursor-pointer"
              >
                <QrCode className="h-5 w-5" />
                Khám phá Quy trình & Quét QR (3 phút)
              </button>

              <button
                type="button"
                onClick={() =>
                  navigateToForm(
                    "family",
                    "Đăng ký 15 hộ thí điểm miễn phí TP.HCM"
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border-warm bg-white px-6 py-4 text-sm sm:text-base font-semibold text-ink-primary shadow-warm-sm hover:border-brand-accent/40 hover:bg-brand-accent-soft/40 transition-all cursor-pointer"
              >
                Đăng ký Thí điểm 15 Hộ TP.HCM
                <ArrowRight className="h-4 w-4 text-brand-accent" />
              </button>
            </div>

            {/* Micro-trust Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm font-medium text-ink-secondary">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-primary" />
                Giám sát chuyên môn Điều dưỡng 100%
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-primary" />
                Trung lập, minh bạch giá từ 99.000đ
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-primary" />
                Bảo mật Nghị định 13/2023/NĐ-CP
              </span>
            </div>
          </Reveal>

          {/* Right Column: Editorial Hero Photo + Floating Insight Cards */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="overflow-hidden rounded-3xl border border-border-warm bg-white p-2.5 shadow-warm-md">
                <img
                  src="/images/editorial/hero-vietnamese-home-safety.webp"
                  alt="Người cao tuổi Việt Nam tự tin bước đi an toàn bên thanh tay vịn tinh tế trong ngôi nhà ấm cúng cùng con gái"
                  width={1344}
                  height={756}
                  className="aspect-[16/11] w-full rounded-2xl object-cover"
                />
              </div>

              {/* Floating Top-Right Badge */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:-top-4 sm:-right-3 rounded-2xl border border-brand-primary/20 bg-white/95 px-4 py-2.5 shadow-warm-md backdrop-blur-md">
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                  Lộ trình cá thể hóa
                </p>
                <p className="text-xs font-semibold text-ink-primary">
                  Bản đồ P1–P2–P3 • Theo dõi 7–14 ngày
                </p>
              </div>

              {/* Floating Bottom-Left Evidence Badge */}
              <div className="mt-2.5 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-4 max-w-xs rounded-2xl border border-[#F8B4B4] bg-white/95 px-4 py-3 shadow-warm-md backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="tabular-nums font-serif-editorial text-2xl font-bold text-[#C53030]">
                    69,6%
                  </span>
                  <p className="text-xs leading-snug text-ink-secondary">
                    Ca té ngã ở người cao tuổi Việt Nam xảy ra{" "}
                    <strong className="text-ink-primary">
                      ngay trong ngôi nhà
                    </strong>{" "}
                    (BV Lão khoa TW, 2021).
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Hero Strip: 3 Value Pillars from Slide 02 */}
        <div className="mt-16 lg:mt-20">
          <Reveal className="mb-6 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-accent">
              Ý NGHĨA CỦA DỰ ÁN • GÌN GIỮ SỰ TỰ CHỦ TUỔI GIÀ TỪ CHÍNH MÁI NHÀ
            </span>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {VALUE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.iconName];
              return (
                <Reveal key={pillar.id} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-7 shadow-warm-sm hover:border-brand-primary/35 transition-colors">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-primary-soft text-brand-primary">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <h2 className="font-serif-editorial text-xl font-semibold text-ink-primary">
                          {pillar.title}
                        </h2>
                        <p className="text-xs font-semibold text-brand-primary">
                          {pillar.slideSummary}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                      {pillar.expandedDescription}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
