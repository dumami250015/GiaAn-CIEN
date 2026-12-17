"use client";

import React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  MapPin,
  Search,
  UserCheck,
  Wallet,
} from "lucide-react";
import {
  BARRIERS_TO_IMPROVEMENT,
  CUSTOMER_ROLES,
  FAMILY_DIY_EFFORTS,
  INITIAL_MARKET_BANNER,
  MARKET_OPPORTUNITY_CALLOUT,
  SURVEY_SAMPLE_FOOTNOTE,
} from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { SurveyDemandBars } from "@/components/charts/SurveyDemandBars";
import { cn } from "@/lib/utils";

const ROLE_ICONS = [UserCheck, Search, Wallet];

export function CustomerInsightsSection() {
  return (
    <section className="border-b border-border-warm bg-bg-subtle py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
        {/* Block A: Initial Demand Survey (Slide 08) */}
        <div>
          <SectionHeading
            eyebrow="KHẢO SÁT NHU CẦU BAN ĐẦU (N = 16)"
            title="Nhu cầu bảo vệ người thân rất cấp thiết nhưng thiếu người dẫn đường"
            description="Khảo sát thực tế của nhóm CIEN chỉ ra khoảng cách lớn giữa nỗi lo thường trực của các gia đình có người cao tuổi từng té ngã và khả năng tự sắp xếp thứ tự cải tạo nhà cửa."
          />

          <Reveal className="rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 lg:p-10 shadow-warm-sm">
            <SurveyDemandBars />
            <p className="mt-5 border-t border-border-warm pt-4 text-xs sm:text-sm italic text-ink-muted">
              * {SURVEY_SAMPLE_FOOTNOTE}
            </p>
          </Reveal>
        </div>

        {/* Block B: DIY Efforts vs Real Barriers (Slide 09) */}
        <div>
          <Reveal className="mb-8">
            <span className="inline-flex items-center rounded-full bg-brand-accent-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-brand-accent">
              RÀO CẢN THỰC TẾ TỪ KHẢO SÁT
            </span>
            <h3 className="mt-3 font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
              Gia đình đã chủ động cố gắng nhưng thiếu một quy trình ưu tiên bài bản
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left Column: What families already tried */}
            <Reveal>
              <div className="h-full rounded-3xl border border-brand-primary/25 bg-bg-card p-6 sm:p-8 shadow-warm-sm">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-brand-primary" />
                  <h4 className="font-serif-editorial text-xl font-semibold text-brand-primary">
                    Gia đình đã tự làm
                  </h4>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
                  Những biện pháp tự phát rời rạc các hộ đã thử triển khai:
                </p>

                <div className="mt-5 space-y-3">
                  {FAMILY_DIY_EFFORTS.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-2xl bg-brand-primary-soft/65 px-4 py-3.5"
                    >
                      <span className="text-sm font-medium text-ink-primary">
                        {item.label}
                      </span>
                      <span className="tabular-nums rounded-full bg-brand-primary px-3 py-1 text-xs font-bold text-white">
                        {item.percentFormatted}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right Column: Why they haven't improved further */}
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-[#F8B4B4] bg-bg-card p-6 sm:p-8 shadow-warm-sm">
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="h-5 w-5 text-[#C53030]" />
                  <h4 className="font-serif-editorial text-xl font-semibold text-[#C53030]">
                    Vì sao chưa cải thiện thêm?
                  </h4>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
                  Nguyên nhân khiến kế hoạch bảo vệ ông bà bị trì hoãn:
                </p>

                <div className="mt-5 space-y-3">
                  {BARRIERS_TO_IMPROVEMENT.map((item) => (
                    <div
                      key={item.label}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3.5",
                        item.isTopBarrier
                          ? "border border-[#F8B4B4] bg-[#FFF0F0]"
                          : "bg-bg-canvas"
                      )}
                    >
                      <span
                        className={cn(
                          "text-sm font-medium",
                          item.isTopBarrier
                            ? "font-semibold text-[#C53030]"
                            : "text-ink-primary"
                        )}
                      >
                        {item.label}
                      </span>
                      <span
                        className={cn(
                          "tabular-nums rounded-full px-3 py-1 text-xs font-bold",
                          item.isTopBarrier
                            ? "bg-[#C53030] text-white"
                            : "bg-[#F8B4B4]/40 text-[#C53030]"
                        )}
                      >
                        {item.percentFormatted}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Market Opportunity Callout */}
          <Reveal className="mt-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 rounded-2xl border border-[#F6D59E] bg-[#FEF7EC] px-6 py-4 shadow-warm-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B76E12] text-white">
                <Lightbulb className="h-5 w-5" />
              </span>
              <p className="text-sm sm:text-base font-semibold text-ink-primary">
                {MARKET_OPPORTUNITY_CALLOUT}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Block C: Target Customer 3 Roles (Slide 10) */}
        <div>
          <Reveal className="mb-8">
            <span className="inline-flex items-center rounded-full bg-brand-primary-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-brand-primary">
              KHÁCH HÀNG MỤC TIÊU
            </span>
            <h3 className="mt-3 font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
              Tách rõ 3 vai trò trong quyết định sử dụng dịch vụ của gia đình Việt
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CUSTOMER_ROLES.map((role, idx) => {
              const Icon = ROLE_ICONS[idx];
              return (
                <Reveal key={role.step} delay={idx * 0.08}>
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-7 shadow-warm-sm">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary-soft text-brand-primary">
                          <Icon className="h-6 w-6" />
                        </span>
                        <span className="tabular-nums font-serif-editorial text-2xl sm:text-3xl font-bold text-brand-primary">
                          {role.metricBadge}
                        </span>
                      </div>

                      <h4 className="mt-5 font-serif-editorial text-xl font-semibold text-ink-primary">
                        {role.roleTitle}
                      </h4>
                      <p className="mt-1.5 text-sm font-semibold text-brand-accent">
                        {role.slideSummary}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {role.expandedPersona}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-6">
            <div className="flex items-center justify-center gap-2 rounded-2xl border border-brand-primary/20 bg-white px-5 py-3.5 text-center text-xs sm:text-sm font-semibold text-brand-primary">
              <MapPin className="h-4 w-4 shrink-0 text-brand-accent" />
              <span>{INITIAL_MARKET_BANNER}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
