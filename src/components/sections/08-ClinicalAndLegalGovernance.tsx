"use client";

import React from "react";
import {
  AlertOctagon,
  ClipboardList,
  FileSignature,
  Lock,
  Scale,
  Stethoscope,
} from "lucide-react";
import {
  CLINICAL_GOVERNANCE_RULES,
  LEGAL_COMPLIANCE_PILLARS,
} from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const CLINICAL_ICONS = [ClipboardList, Stethoscope, AlertOctagon];
const LEGAL_ICONS = [Scale, Lock, FileSignature];

export function ClinicalAndLegalGovernance() {
  return (
    <section
      id="phap-ly"
      className="border-b border-border-warm bg-bg-subtle py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CHUYÊN MÔN ĐIỀU DƯỠNG & KHUNG PHÁP LÝ QUẢN TRỊ RỦI RO"
          title="Giám sát chuyên môn 100% – Ranh giới y khoa & pháp luật chặt chẽ ngay từ ngày đầu"
          description="Được phát triển từ Khoa Điều Dưỡng – Trường Đại học Văn Lang, dự án đặt an toàn người cao tuổi, đạo đức nghề nghiệp và sự tuân thủ pháp luật Việt Nam lên trên mọi mục tiêu tăng trưởng."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Shield: 100% Nursing Supervision & Clinical Boundaries (Slide 18) */}
          <Reveal className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 shadow-warm-sm">
              <div>
                <div className="overflow-hidden rounded-2xl border border-border-warm mb-6">
                  <img
                    src="/images/editorial/nursing-supervision-consultation.webp"
                    alt="Cố vấn chuyên môn Điều dưỡng cùng sinh viên rà soát bảng kiểm bản đồ an toàn ngôi nhà"
                    width={1152}
                    height={864}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <span className="rounded-full bg-brand-primary-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-primary">
                  CHUYÊN MÔN & AN TOÀN ĐIỀU DƯỠNG
                </span>
                <h3 className="mt-2.5 font-serif-editorial text-2xl font-bold text-ink-primary">
                  Giám sát chuyên môn 100% – Ranh giới rõ ràng
                </h3>

                <div className="mt-5 space-y-4">
                  {CLINICAL_GOVERNANCE_RULES.map((rule, idx) => {
                    const Icon = CLINICAL_ICONS[idx];
                    return (
                      <div
                        key={rule.title}
                        className={cn(
                          "rounded-2xl border p-4 sm:p-5",
                          rule.isRedFlag
                            ? "border-[#F8B4B4] bg-[#FFF0F0]/75"
                            : "border-border-warm bg-bg-canvas"
                        )}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                              rule.isRedFlag
                                ? "bg-[#C53030] text-white"
                                : "bg-brand-primary-soft text-brand-primary"
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h4
                              className={cn(
                                "text-base font-semibold",
                                rule.isRedFlag
                                  ? "text-[#C53030]"
                                  : "text-ink-primary"
                              )}
                            >
                              {rule.title}
                            </h4>
                            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-ink-primary">
                              {rule.slideSummary}
                            </p>
                            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                              {rule.expandedDetail}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Shield: Legal Framework & Risk Management (Slide 19) */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 shadow-warm-sm">
              <div>
                <span className="rounded-full bg-brand-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-accent">
                  KHUNG PHÁP LÝ & QUẢN TRỊ RỦI RO
                </span>
                <h3 className="mt-2.5 font-serif-editorial text-2xl font-bold text-ink-primary">
                  Tuân thủ pháp luật chặt chẽ ngay từ ngày đầu
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Mọi quy trình tiếp nhận thông tin, khảo sát hộ gia đình và hợp
                  tác đối tác thiết bị đều được đối chiếu nghiêm túc với quy định
                  pháp luật hiện hành tại Việt Nam.
                </p>

                <div className="mt-6 space-y-4">
                  {LEGAL_COMPLIANCE_PILLARS.map((pillar, idx) => {
                    const Icon = LEGAL_ICONS[idx];
                    return (
                      <div
                        key={pillar.lawTitle}
                        className="rounded-2xl border border-border-warm bg-bg-canvas p-5"
                      >
                        <div className="flex items-start gap-3.5">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#132A2E] text-[#A4DFCE]">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="font-serif-editorial text-lg font-bold text-ink-primary">
                              {pillar.lawTitle}
                            </h4>
                            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-brand-primary">
                              {pillar.slideSummary}
                            </p>
                            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                              {pillar.expandedDetail}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Academic Origin Reassurance Box */}
              <div className="mt-6 flex items-center gap-4 rounded-2xl border border-brand-primary/20 bg-brand-primary-soft/55 p-4">
                <img
                  src="/images/original/vlu-nursing-campus.jpg"
                  alt="Tòa nhà Khoa Điều Dưỡng - Trường Đại học Văn Lang"
                  width={160}
                  height={90}
                  className="h-16 w-24 shrink-0 rounded-xl object-cover border border-white shadow-sm"
                />
                <p className="text-xs sm:text-sm leading-snug text-ink-primary">
                  <strong>Nền tảng học thuật vững chắc:</strong> Dự án được ươm
                  tạo từ môi trường đào tạo của{" "}
                  <strong className="text-brand-primary">
                    Khoa Điều Dưỡng – Trường Đại học Văn Lang
                  </strong>
                  , đề cao tính chuẩn mực, nhân văn và minh bạch.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
