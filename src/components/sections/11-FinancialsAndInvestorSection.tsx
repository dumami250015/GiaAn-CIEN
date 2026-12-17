"use client";

import React from "react";
import {
  ArrowRight,
  Handshake,
  Info,
  Layers,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  FINANCIAL_ASSUMPTION_FOOTNOTE,
  FINANCIAL_CUMULATIVE_BADGE,
  FINANCIAL_UPSIDE_NOTE,
  INVESTOR_CORE_THESES,
  PARTNER_INVITATION_GROUPS,
  REVENUE_GROWTH_STAGES,
  THREE_YEAR_PROJECTIONS,
  UNIT_ECONOMICS,
} from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { PilotBudgetChart } from "@/components/charts/PilotBudgetChart";
import { ThreeYearFinanceChart } from "@/components/charts/ThreeYearFinanceChart";
import { useProjectActions } from "@/components/layout/ActionContext";

export function FinancialsAndInvestorSection() {
  const { navigateToForm } = useProjectActions();

  return (
    <section
      id="tai-chinh"
      className="border-b border-border-warm bg-bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
        <SectionHeading
          eyebrow="MÔ HÌNH DOANH THU, HIỆU QUẢ ĐƠN VỊ & DỰ PHÓNG TÀI CHÍNH 3 NĂM"
          title="Thí điểm tinh gọn 3 triệu đồng • Hòa vốn tại 39 đơn • Dương lũy kế +26,16 triệu năm 3"
          description="Cấu trúc tài chính thận trọng, minh bạch từng giả định định phí và tận dụng tối đa đòn bẩy số hóa QR để giảm thiểu rủi ro vốn mồi cho nhà đầu tư và quỹ ươm tạo."
        />

        {/* Slide 23: 3-Tier Revenue Growth Model */}
        <div className="space-y-6">
          <Reveal className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-brand-primary" />
            <h3 className="font-serif-editorial text-2xl font-semibold text-ink-primary">
              Mô hình tăng trưởng doanh thu: Mở rộng từ B2C trực tiếp sang B2B &
              Đối tác
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVENUE_GROWTH_STAGES.map((item, idx) => (
              <Reveal key={item.stage} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-7 shadow-warm-sm">
                  <div>
                    <span className="tabular-nums flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-primary-soft font-serif-editorial text-xl font-bold text-brand-primary">
                      {item.stage}
                    </span>
                    <h4 className="mt-4 font-serif-editorial text-xl font-bold text-ink-primary">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm font-semibold text-brand-accent">
                      {item.summary}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Slide 27: Lean 3M VND Pilot Budget & Unit Economics Break-even */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 shadow-warm-sm">
              <PilotBudgetChart />
            </div>
          </Reveal>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <Reveal>
              <div className="rounded-3xl bg-brand-accent p-6 sm:p-8 text-white shadow-warm-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/85">
                    {UNIT_ECONOMICS.scenario50Title}
                  </span>
                  <Wallet className="h-5 w-5 text-white/85" />
                </div>
                <p className="mt-3 tabular-nums font-serif-editorial text-3xl sm:text-4xl font-bold">
                  {UNIT_ECONOMICS.scenario50Revenue}
                </p>
                <p className="mt-2 text-sm text-white/90">
                  {UNIT_ECONOMICS.scenario50Mix}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-3xl bg-[#132A2E] p-6 sm:p-8 text-white shadow-warm-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A4DFCE]">
                    {UNIT_ECONOMICS.breakevenTitle}
                  </span>
                  <TrendingUp className="h-5 w-5 text-[#A4DFCE]" />
                </div>
                <p className="mt-3 tabular-nums font-serif-editorial text-3xl sm:text-4xl font-bold text-[#A4DFCE]">
                  {UNIT_ECONOMICS.breakevenOrders}
                </p>
                <p className="mt-2 text-sm text-white/85">
                  {UNIT_ECONOMICS.breakevenNote}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Slide 28: 3-Year Financial Projections (2 Online Packages Only) */}
        <Reveal>
          <div className="rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 lg:p-10 shadow-warm-sm space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                  DỰ PHÓNG TÀI CHÍNH 3 NĂM (CHỈ TÍNH 2 GÓI TRỰC TUYẾN 99K & 199K)
                </span>
                <h3 className="mt-1.5 font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
                  {FINANCIAL_CUMULATIVE_BADGE}
                </h3>
              </div>
              <span className="rounded-full bg-[#ECF8F4] border border-[#A4DFCE] px-4 py-1.5 text-xs sm:text-sm font-bold text-[#18795B]">
                Dương lũy kế Năm 3: +26,16 triệu VNĐ
              </span>
            </div>

            <div className="rounded-2xl border border-border-warm bg-bg-canvas p-4 sm:p-6">
              <ThreeYearFinanceChart />
            </div>

            {/* Clean Reconciliation Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border-warm text-xs uppercase text-ink-muted">
                    <th className="py-3 pr-4">Giai đoạn & Sản lượng</th>
                    <th className="py-3 pr-4">Doanh thu năm</th>
                    <th className="py-3 pr-4">
                      Thặng dư vận hành / Đầu tư năm đầu
                    </th>
                    <th className="py-3">Diễn giải trọng tâm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-warm">
                  {THREE_YEAR_PROJECTIONS.map((yr) => (
                    <tr key={yr.yearLabel}>
                      <td className="py-3.5 pr-4 font-semibold text-ink-primary">
                        {yr.ordersLabel}
                      </td>
                      <td className="py-3.5 pr-4 tabular-nums font-bold text-brand-primary">
                        {yr.revenueFormatted}
                      </td>
                      <td
                        className={`py-3.5 pr-4 tabular-nums font-bold ${
                          yr.netOperatingMillion < 0
                            ? "text-[#C53030]"
                            : "text-[#18795B]"
                        }`}
                      >
                        {yr.netFormatted}
                      </td>
                      <td className="py-3.5 text-ink-secondary">{yr.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Upside & Financial Assumptions Footnotes */}
            <div className="space-y-3">
              <div className="rounded-2xl border border-[#F6D59E] bg-[#FEF7EC] px-5 py-3.5 text-xs sm:text-sm font-semibold text-ink-primary">
                📈 {FINANCIAL_UPSIDE_NOTE}
              </div>
              <p className="flex items-start gap-2 text-xs text-ink-muted">
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{FINANCIAL_ASSUMPTION_FOOTNOTE}</span>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Slide 30: 3 Core Investor Theses & Call for Strategic Partners */}
        <Reveal>
          <div className="rounded-3xl bg-[#132A2E] p-8 sm:p-10 lg:p-12 text-white shadow-warm-md">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#A4DFCE]">
                  <Handshake className="h-3.5 w-3.5" />
                  TỔNG KẾT & LỜI MỜI ĐỒNG HÀNH
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold">
                  3 điểm cốt lõi thuyết phục nhà đầu tư & đối tác đồng hành
                </h3>

                <div className="space-y-3.5">
                  {INVESTOR_CORE_THESES.map((thesis) => (
                    <div
                      key={thesis.number}
                      className="rounded-2xl border border-white/15 bg-white/5 p-4"
                    >
                      <h4 className="text-base font-bold text-[#F6D59E]">
                        {thesis.title}
                      </h4>
                      <p className="mt-1 text-sm text-white/85">
                        {thesis.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-7 space-y-5">
                <h4 className="font-serif-editorial text-xl font-semibold text-white">
                  Mời đồng hành chiến lược cùng Nhóm CIEN
                </h4>
                <p className="text-sm text-white/80 leading-relaxed">
                  Chúng tôi trân trọng tìm kiếm sự cố vấn, kết nối nguồn lực và
                  ươm tạo từ 3 nhóm đối tác trọng tâm:
                </p>

                <div className="space-y-2.5">
                  {PARTNER_INVITATION_GROUPS.map((group) => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => navigateToForm("partner", group)}
                      className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-3 text-left text-sm font-semibold text-ink-primary hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                    >
                      <span>• {group}</span>
                      <ArrowRight className="h-4 w-4 text-brand-primary" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
