"use client";

import React from "react";
import { BarChart3, CheckCircle2, Info, Sparkles, Star } from "lucide-react";
import {
  SERVICE_PACKAGES,
  WTP_FREE_TRIAL_CALLOUT,
} from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { WtpComparisonChart } from "@/components/charts/WtpComparisonChart";
import { useProjectActions } from "@/components/layout/ActionContext";
import { cn } from "@/lib/utils";

export function PricingAndWtpSection() {
  const { navigateToForm, setSurveyQrOpen } = useProjectActions();

  return (
    <section
      id="bang-gia"
      className="border-b border-border-warm bg-bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionHeading
          chapterBadge="PHẦN 03"
          eyebrow="MÔ HÌNH KINH DOANH, SẢN PHẨM & CHÍNH SÁCH GIÁ"
          title="3 gói dịch vụ linh hoạt, minh bạch theo đúng nhu cầu từng gia đình"
          description="Cấu trúc giá được thiết kế dựa trên dữ liệu khảo sát mức sẵn sàng chi trả thực tế, giúp mọi gia đình Việt dễ dàng tiếp cận dịch vụ tư vấn Điều dưỡng chỉ từ 99.000đ."
        />

        {/* Slide 21: 3 Service Packages */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {SERVICE_PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 0.08}>
              <div
                className={cn(
                  "relative flex h-full flex-col justify-between rounded-3xl border p-6 sm:p-8 transition-all",
                  pkg.isFlagship
                    ? "border-2 border-brand-primary bg-white shadow-warm-md lg:-translate-y-2"
                    : "border-border-warm bg-bg-card shadow-warm-sm"
                )}
              >
                {pkg.isFlagship && (
                  <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-brand-accent px-3.5 py-1 text-xs font-bold text-white shadow-sm">
                    <Star className="h-3.5 w-3.5 fill-white" />
                    Gói Chủ Lực • Khuyên Dùng
                  </span>
                )}

                <div>
                  <span
                    className={cn(
                      "inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider",
                      pkg.isFlagship
                        ? "bg-brand-primary-soft text-brand-primary"
                        : pkg.isExperimental
                        ? "bg-[#FFF0F0] text-[#C53030]"
                        : "bg-bg-subtle text-ink-secondary"
                    )}
                  >
                    {pkg.badge}
                  </span>

                  <h3 className="mt-4 font-serif-editorial text-2xl font-bold text-ink-primary">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
                    {pkg.subtitle}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5 border-b border-border-warm pb-5">
                    <span className="tabular-nums font-serif-editorial text-4xl font-bold text-brand-primary">
                      {pkg.priceFormatted}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {pkg.unitLabel}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-ink-primary"
                      >
                        <CheckCircle2
                          className={cn(
                            "h-4 w-4 shrink-0 mt-0.5",
                            pkg.isFlagship
                              ? "text-brand-primary"
                              : "text-ink-secondary"
                          )}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 rounded-2xl bg-bg-canvas p-3.5 text-xs leading-relaxed text-ink-secondary">
                    {pkg.expandedValueNote}
                  </p>

                  {pkg.legalNote && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#F6D59E] bg-[#FEF7EC] p-3 text-xs text-[#B76E12]">
                      <Info className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{pkg.legalNote}</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (pkg.id === "basic-99k") {
                        setSurveyQrOpen(true);
                      } else {
                        navigateToForm(
                          "family",
                          `${pkg.name} (${pkg.priceFormatted})`
                        );
                      }
                    }}
                    className={cn(
                      "w-full rounded-2xl px-5 py-3.5 text-sm font-semibold transition-colors cursor-pointer",
                      pkg.isFlagship
                        ? "bg-brand-primary text-white hover:bg-brand-primary-hover shadow-sm"
                        : "border border-border-warm bg-bg-canvas text-ink-primary hover:bg-bg-subtle"
                    )}
                  >
                    {pkg.id === "basic-99k"
                      ? "Trải nghiệm Biểu mẫu QR"
                      : pkg.isFlagship
                      ? "Đăng ký Gói Cá Nhân Hóa (199k)"
                      : "Đăng ký Danh sách Chờ Gói Thăm Nhà"}
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Slide 22: Willingness to Pay Empirical Data (N = 16) */}
        <Reveal>
          <div className="rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 lg:p-10 shadow-warm-sm">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-primary">
                  <BarChart3 className="h-3.5 w-3.5" />
                  DỮ LIỆU MỨC SẴN SÀNG CHI TRẢ (N = 16)
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
                  199.000đ và 299.000đ là hai mức giá được gia đình lựa chọn
                  nhiều nhất
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Kết quả khảo sát định giá cho thấy đối với{" "}
                  <strong className="text-ink-primary">
                    Gói QR + Rà soát báo cáo
                  </strong>
                  , mức <strong className="text-brand-primary">199.000đ</strong>{" "}
                  đạt tỷ lệ chọn cao nhất (<strong>37,5%</strong>). Đối với{" "}
                  <strong className="text-ink-primary">
                    Dịch vụ thăm nhà 60 phút
                  </strong>
                  , có tới <strong className="text-brand-accent">50,0%</strong>{" "}
                  hộ khảo sát đồng thuận mức giá <strong>299.000đ</strong> (và
                  12,5% sẵn sàng trả 399–499k).
                </p>

                <div className="rounded-2xl border border-[#F6D59E] bg-[#FEF7EC] p-4">
                  <p className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-ink-primary">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#B76E12] mt-0.5" />
                    <span>{WTP_FREE_TRIAL_CALLOUT}</span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-border-warm bg-bg-canvas p-4 sm:p-6">
                <WtpComparisonChart />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
