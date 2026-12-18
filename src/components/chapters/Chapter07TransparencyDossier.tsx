"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ACQUISITION_CHANNELS,
  CIEN_TEAM_MEMBERS,
  CLINICAL_GOVERNANCE_RULES,
  COMPETITOR_MATRIX,
  CONVERSION_FUNNEL_STEPS,
  COOPETITION_STRATEGY_BANNER,
  DEEP_COMPETITOR_CARDS,
  FINANCIAL_ASSUMPTION_FOOTNOTE,
  FINANCIAL_UPSIDE_NOTE,
  INVESTOR_CORE_THESES,
  LEGAL_COMPLIANCE_PILLARS,
  PARTNER_INVITATION_GROUPS,
  PILOT_BUDGET_ITEMS,
  PILOT_BUDGET_TOTAL_VND,
  PILOT_KPI_GAUGES,
  QUALITY_CONTROL_COMMITMENTS,
  REVENUE_GROWTH_STAGES,
  SIX_MONTH_ROADMAP,
  THREE_STAGE_MASTER_ROADMAP,
  THREE_YEAR_PROJECTIONS,
  UNIT_ECONOMICS,
  WTP_CHART_DATA,
  WTP_FREE_TRIAL_CALLOUT,
} from "@/data/cien-project-data";
import {
  CALM_EASE,
  Reveal,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";
import { cn } from "@/lib/utils";

type DossierTabId = "market" | "governance" | "financials";

const DOSSIER_TABS: { id: DossierTabId; index: string; label: string }[] = [
  { id: "market", index: "01", label: "Vị thế & Phân tích đối thủ" },
  { id: "governance", index: "02", label: "Cơ sở pháp lý & Quản trị" },
  { id: "financials", index: "03", label: "Mô hình tài chính & Bền vững" },
];

export function Chapter07TransparencyDossier() {
  const [activeTab, setActiveTab] = useState<DossierTabId>("market");
  const { navigateToForm } = useProjectActions();

  return (
    <section id="ho-so-minh-bach" className="bg-bg-sand py-24 lg:py-32">
      <div className="editorial-container space-y-12">
        <SectionHeading
          eyebrow="Chương 07 — Hồ sơ minh bạch dành cho Đối tác, Nhà đầu tư & Hội đồng chuyên môn"
          title="Nền tảng học thuật, kỷ luật pháp lý và lộ trình tự chủ tài chính bền vững."
          description="Toàn bộ cấu trúc cạnh tranh, quy chế giám sát Điều dưỡng 100%, lộ trình kiểm chứng 6 tháng và dự phóng tài chính 3 năm được công bố minh bạch để các quỹ ươm tạo, cố vấn và đối tác dễ dàng thẩm định."
        />

        {/* 3 Minimalist Underline Tabs (Pure Text + Active Underline, Zero Boxed Pills) */}
        <Reveal>
          <div
            role="tablist"
            aria-label="Hồ sơ minh bạch dự án Gia An"
            className="flex flex-wrap gap-x-8 sm:gap-x-12 gap-y-3 border-b border-line-hair"
          >
            {DOSSIER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative pb-4 text-left text-sm sm:text-base transition-colors cursor-pointer",
                    isActive
                      ? "font-medium text-ink-primary border-b-2 border-brand-primary -mb-px"
                      : "font-normal text-ink-muted hover:text-ink-primary"
                  )}
                >
                  <span className="mr-2 font-serif-editorial italic text-xs text-ink-muted tabular-nums">
                    {tab.index}
                  </span>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Tab Panels — Smooth Transition, Zero Cards, Fully Mobile-Safe Tables */}
        <AnimatePresence mode="wait">
          {activeTab === "market" && (
            <motion.div
              key="tab-market"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: CALM_EASE }}
              className="space-y-16 pt-4 text-left"
            >
              {/* Competitor Comparison — Desktop Clean Hairline Table / Mobile Stacked Hairline Rows */}
              <div className="space-y-5">
                <h3 className="font-serif-editorial text-2xl font-normal text-ink-primary">
                  Đối chiếu vị thế giữa 4 nhóm giải pháp hiện có trên thị trường
                </h3>

                {/* Desktop Table */}
                <div className="hidden md:block">
                  <table className="w-full border-collapse text-left text-[15px]">
                    <thead>
                      <tr className="border-y border-line-strong text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                        <th className="py-4 pr-6 font-medium">
                          Nhóm giải pháp
                        </th>
                        <th className="py-4 pr-6 font-medium">Điểm mạnh</th>
                        <th className="py-4 pr-6 font-medium">
                          Khoảng trống chưa giải quyết
                        </th>
                        <th className="py-4 font-medium text-brand-primary">
                          Lợi thế độc lập của Gia An
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line-hair border-b border-line-hair">
                      {COMPETITOR_MATRIX.map((row) => (
                        <tr key={row.id}>
                          <td className="py-4.5 pr-6 font-serif-editorial text-lg text-ink-primary">
                            {row.competitorGroup}
                          </td>
                          <td className="py-4.5 pr-6 text-ink-secondary">
                            {row.strengths}
                          </td>
                          <td className="py-4.5 pr-6 text-p1-fg">
                            {row.weaknessesOrGap}
                          </td>
                          <td className="py-4.5 font-medium text-brand-primary">
                            {row.giaAnAdvantage}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Hairline Stack (Zero Horizontal Overflow on 375px) */}
                <div className="divide-y divide-line-hair border-y border-line-hair md:hidden">
                  {COMPETITOR_MATRIX.map((row) => (
                    <div key={row.id} className="py-5 space-y-2 text-sm">
                      <h4 className="font-serif-editorial text-lg text-ink-primary">
                        {row.competitorGroup}
                      </h4>
                      <p className="text-ink-secondary">
                        <span className="text-ink-muted">Điểm mạnh:</span>{" "}
                        {row.strengths}
                      </p>
                      <p className="text-p1-fg">
                        <span className="text-ink-muted">Khoảng trống:</span>{" "}
                        {row.weaknessesOrGap}
                      </p>
                      <p className="font-medium text-brand-primary">
                        → Gia An: {row.giaAnAdvantage}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Root-Cause Analysis & Coopetition */}
              <div className="grid grid-cols-1 gap-10 border-t border-line-hair pt-12 md:grid-cols-3">
                {DEEP_COMPETITOR_CARDS.map((card, idx) => (
                  <div key={card.title} className="space-y-2.5">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                      0{idx + 1} • {card.categoryTag}
                    </p>
                    <h4 className="font-serif-editorial text-xl font-normal text-ink-primary">
                      {card.title}
                    </h4>
                    <p
                      className={cn(
                        "text-sm font-medium",
                        card.isGiaAn ? "text-brand-primary" : "text-brand-accent"
                      )}
                    >
                      {card.highlightIssue}
                    </p>
                    <p className="text-[15px] leading-[1.74] text-ink-secondary">
                      {card.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="border-l border-brand-primary pl-5 font-serif-editorial text-lg italic text-ink-primary">
                {COOPETITION_STRATEGY_BANNER}
              </p>

              {/* 3-Stage Master Roadmap & 4 Acquisition Channels / Funnel */}
              <div className="grid grid-cols-1 gap-12 border-t border-line-hair pt-12 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-6">
                  <h3 className="font-serif-editorial text-2xl font-normal text-ink-primary">
                    Lộ trình phát triển 3 giai đoạn (B2C đến hệ sinh thái B2B)
                  </h3>
                  <div className="divide-y divide-line-hair border-y border-line-hair">
                    {THREE_STAGE_MASTER_ROADMAP.map((stage) => (
                      <div key={stage.horizonBadge} className="py-5 space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-serif-editorial text-xl text-ink-primary">
                            {stage.title}
                          </h4>
                          <span className="text-xs font-medium uppercase tracking-[0.14em] text-brand-accent">
                            {stage.horizonBadge}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-ink-primary">
                          {stage.bullets.join(" • ")}
                        </p>
                        <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                          {stage.expandedVision}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <h3 className="font-serif-editorial text-2xl font-normal text-ink-primary">
                    4 kênh tiếp cận & Phễu chuyển đổi đo lường
                  </h3>
                  <div className="divide-y divide-line-hair border-y border-line-hair">
                    {ACQUISITION_CHANNELS.map((ch) => (
                      <div key={ch.title} className="py-3.5 space-y-1">
                        <h4 className="text-sm font-medium text-ink-primary">
                          {ch.title}
                        </h4>
                        <p className="text-sm leading-relaxed text-ink-secondary">
                          {ch.description}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    <strong className="font-medium text-ink-primary">
                      Phễu đo lường xuyên suốt:
                    </strong>{" "}
                    {CONVERSION_FUNNEL_STEPS.join(" → ")}.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "governance" && (
            <motion.div
              key="tab-governance"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: CALM_EASE }}
              className="space-y-16 pt-4 text-left"
            >
              {/* Academic Provenance & Clinical Supervision */}
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5 space-y-5">
                  <img
                    src="/images/editorial/nursing-supervision-consultation.webp"
                    alt="Cố vấn chuyên môn Khoa Điều Dưỡng rà soát bản đồ an toàn ngôi nhà cùng sinh viên nhóm CIEN"
                    width={1152}
                    height={864}
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                  <div className="flex items-center gap-4 border-t border-line-hair pt-4">
                    <img
                      src="/images/original/vlu-nursing-logo.png"
                      alt="Trường Đại học Văn Lang - Khoa Điều Dưỡng"
                      width={180}
                      height={36}
                      className="h-7 w-auto shrink-0 object-contain"
                    />
                    <p className="text-xs leading-relaxed text-ink-secondary">
                      Ươm tạo học thuật từ Khoa Điều Dưỡng – Trường Đại học Văn
                      Lang. Cam kết:{" "}
                      {QUALITY_CONTROL_COMMITMENTS.join("; ").toLowerCase()}.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-8">
                  <div className="space-y-4">
                    <h3 className="font-serif-editorial text-2xl font-normal text-ink-primary">
                      Quy chế giám sát Điều dưỡng 100% & Khung pháp lý hiện hành
                    </h3>
                    <div className="divide-y divide-line-hair border-y border-line-hair">
                      {CLINICAL_GOVERNANCE_RULES.map((rule) => (
                        <div key={rule.title} className="py-4.5 space-y-1.5">
                          <h4
                            className={cn(
                              "font-serif-editorial text-lg",
                              rule.isRedFlag
                                ? "text-p1-fg font-medium"
                                : "text-ink-primary"
                            )}
                          >
                            {rule.title}
                          </h4>
                          <p className="text-sm sm:text-[15px] leading-[1.72] text-ink-secondary">
                            {rule.expandedDetail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="divide-y divide-line-hair border-b border-line-hair">
                    {LEGAL_COMPLIANCE_PILLARS.map((pillar) => (
                      <div key={pillar.lawTitle} className="py-4.5 space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-serif-editorial text-lg text-ink-primary">
                            {pillar.lawTitle}
                          </h4>
                          <span className="text-xs font-medium text-brand-primary">
                            {pillar.slideSummary}
                          </span>
                        </div>
                        <p className="text-sm sm:text-[15px] leading-[1.72] text-ink-secondary">
                          {pillar.expandedDetail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 6-Month Validation Roadmap (T1-T6), 3 Core KPIs & 4 CIEN Team Members */}
              <div className="grid grid-cols-1 gap-12 border-t border-line-hair pt-12 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-5">
                  <h3 className="font-serif-editorial text-2xl font-normal text-ink-primary">
                    Kế hoạch kiểm chứng 6 tháng đầu (T1 – T6) & 3 chỉ số nghiệm
                    thu
                  </h3>
                  <div className="divide-y divide-line-hair border-y border-line-hair">
                    {SIX_MONTH_ROADMAP.map((m) => (
                      <div
                        key={m.monthCode}
                        className="grid grid-cols-12 gap-3 py-3.5 text-sm"
                      >
                        <span className="col-span-2 sm:col-span-2 font-serif-editorial text-base text-brand-primary tabular-nums">
                          {m.monthCode}
                        </span>
                        <div className="col-span-10 sm:col-span-10 space-y-0.5">
                          <p className="font-medium text-ink-primary">
                            {m.monthTitle} — {m.slideSummary}
                          </p>
                          <p className="text-ink-secondary leading-relaxed">
                            {m.expandedDeliverable}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-6 pt-3 sm:grid-cols-3">
                    {PILOT_KPI_GAUGES.map((kpi) => (
                      <div key={kpi.id} className="space-y-1">
                        <p className="font-serif-editorial text-2xl text-brand-primary tabular-nums">
                          {kpi.targetText}
                        </p>
                        <p className="text-sm font-medium text-ink-primary">
                          {kpi.label}
                        </p>
                        <p className="text-xs leading-relaxed text-ink-muted">
                          {kpi.meaning}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <h3 className="font-serif-editorial text-2xl font-normal text-ink-primary">
                    Đội ngũ thực hiện Nhóm CIEN
                  </h3>
                  <div className="divide-y divide-line-hair border-y border-line-hair">
                    {CIEN_TEAM_MEMBERS.map((member) => (
                      <div key={member.code} className="py-4.5 space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-serif-editorial text-lg text-ink-primary">
                            {member.fullName}
                          </h4>
                          <span className="text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                            {member.code} • {member.department}
                          </span>
                        </div>
                        <p className="text-sm leading-[1.7] text-ink-secondary">
                          {member.expandedResponsibility}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "financials" && (
            <motion.div
              key="tab-financials"
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: CALM_EASE }}
              className="space-y-16 pt-4 text-left"
            >
              {/* Top 4-Figure Typographic Financial Strip */}
              <div className="grid grid-cols-1 gap-8 border-y border-line-hair py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                <div className="lg:border-r lg:border-line-hair lg:pr-8 space-y-1.5">
                  <p className="font-serif-editorial text-3xl sm:text-4xl text-ink-primary tabular-nums">
                    {PILOT_BUDGET_TOTAL_VND}
                  </p>
                  <p className="text-sm font-medium text-ink-primary">
                    Vốn khởi tạo thí điểm 15 hộ
                  </p>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    Ngân sách tinh gọn nhờ số hóa đầu vào qua mã QR trực tuyến.
                  </p>
                </div>

                <div className="lg:border-r lg:border-line-hair lg:px-8 space-y-1.5">
                  <p className="font-serif-editorial text-3xl sm:text-4xl text-ink-primary tabular-nums">
                    {UNIT_ECONOMICS.breakevenOrders}
                  </p>
                  <p className="text-sm font-medium text-ink-primary">
                    Điểm hòa vốn vận hành
                  </p>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {UNIT_ECONOMICS.breakevenNote}
                  </p>
                </div>

                <div className="lg:border-r lg:border-line-hair lg:px-8 space-y-1.5">
                  <p className="font-serif-editorial text-3xl sm:text-4xl text-ink-primary tabular-nums">
                    {UNIT_ECONOMICS.scenario50Revenue}
                  </p>
                  <p className="text-sm font-medium text-ink-primary">
                    Doanh thu tại 50 đơn / tháng
                  </p>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {UNIT_ECONOMICS.scenario50Mix}
                  </p>
                </div>

                <div className="lg:pl-8 space-y-1.5">
                  <p className="font-serif-editorial text-3xl sm:text-4xl text-brand-primary tabular-nums">
                    +26,16 tr
                  </p>
                  <p className="text-sm font-medium text-ink-primary">
                    Thặng dư dương lũy kế Năm 3
                  </p>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    Tính thận trọng riêng trên 2 gói trực tuyến 99k & 199k.
                  </p>
                </div>
              </div>

              {/* 3-Year Financial Projection Hairline Table (Mobile-Safe) */}
              <div className="space-y-4">
                <h3 className="font-serif-editorial text-2xl font-normal text-ink-primary">
                  Dự phóng tài chính 3 năm (chỉ tính 2 gói trực tuyến 99.000đ &
                  199.000đ)
                </h3>

                {/* Desktop Table */}
                <div className="hidden sm:block">
                  <table className="w-full border-collapse text-left text-[15px]">
                    <thead>
                      <tr className="border-y border-line-strong text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                        <th className="py-3.5 pr-6 font-medium">
                          Giai đoạn & Sản lượng
                        </th>
                        <th className="py-3.5 pr-6 font-medium">
                          Doanh thu năm
                        </th>
                        <th className="py-3.5 pr-6 font-medium">
                          Thặng dư / Đầu tư năm đầu
                        </th>
                        <th className="py-3.5 font-medium">
                          Diễn giải trọng tâm
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line-hair border-b border-line-hair">
                      {THREE_YEAR_PROJECTIONS.map((yr) => (
                        <tr key={yr.yearLabel}>
                          <td className="py-4 pr-6 font-medium text-ink-primary">
                            {yr.ordersLabel}
                          </td>
                          <td className="py-4 pr-6 tabular-nums font-serif-editorial text-lg text-ink-primary">
                            {yr.revenueFormatted}
                          </td>
                          <td
                            className={cn(
                              "py-4 pr-6 tabular-nums font-serif-editorial text-lg",
                              yr.netOperatingMillion < 0
                                ? "text-p1-fg"
                                : "text-brand-primary"
                            )}
                          >
                            {yr.netFormatted}
                          </td>
                          <td className="py-4 text-ink-secondary">{yr.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Hairline Rows */}
                <div className="divide-y divide-line-hair border-y border-line-hair sm:hidden">
                  {THREE_YEAR_PROJECTIONS.map((yr) => (
                    <div key={yr.yearLabel} className="py-4 space-y-1.5 text-sm">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-medium text-ink-primary">
                          {yr.ordersLabel}
                        </span>
                        <span className="tabular-nums font-serif-editorial text-base text-ink-primary">
                          DT: {yr.revenueFormatted} •{" "}
                          <strong
                            className={
                              yr.netOperatingMillion < 0
                                ? "font-normal text-p1-fg"
                                : "font-normal text-brand-primary"
                            }
                          >
                            {yr.netFormatted}
                          </strong>
                        </span>
                      </div>
                      <p className="text-ink-secondary">{yr.note}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 pt-1 text-xs leading-relaxed text-ink-muted">
                  <p>
                    <strong className="font-medium text-ink-primary">
                      Biên độ mở rộng:
                    </strong>{" "}
                    {FINANCIAL_UPSIDE_NOTE}
                  </p>
                  <p>* {FINANCIAL_ASSUMPTION_FOOTNOTE}</p>
                </div>
              </div>

              {/* Bottom 2-Column Ledger: Pilot Budget + Revenue Streams | Empirical WTP + Investor Call */}
              <div className="grid grid-cols-1 gap-12 border-t border-line-hair pt-12 lg:grid-cols-12">
                <div className="lg:col-span-6 space-y-8">
                  <div className="space-y-4">
                    <h4 className="font-serif-editorial text-xl text-ink-primary">
                      Cơ cấu dự toán thí điểm {PILOT_BUDGET_TOTAL_VND} (15 hộ
                      TP.HCM)
                    </h4>
                    <div className="divide-y divide-line-hair border-y border-line-hair text-sm">
                      {PILOT_BUDGET_ITEMS.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-baseline justify-between gap-4 py-3"
                        >
                          <span className="text-ink-primary">
                            {item.category}{" "}
                            <span className="text-xs text-ink-muted tabular-nums">
                              ({item.sharePercent.toFixed(1).replace(".", ",")}
                              %)
                            </span>
                          </span>
                          <span className="tabular-nums font-medium text-ink-primary">
                            {item.amountFormatted}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-serif-editorial text-xl text-ink-primary">
                      Ba giai đoạn mở rộng nguồn thu
                    </h4>
                    <div className="divide-y divide-line-hair border-y border-line-hair text-sm">
                      {REVENUE_GROWTH_STAGES.map((st) => (
                        <div key={st.stage} className="py-3.5 space-y-1">
                          <p className="font-medium text-ink-primary">
                            {st.title}
                          </p>
                          <p className="text-ink-secondary leading-relaxed">
                            {st.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-8">
                  <div className="space-y-4">
                    <h4 className="font-serif-editorial text-xl text-ink-primary">
                      Dữ liệu khảo sát mức sẵn sàng chi trả — WTP (N = 16)
                    </h4>
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-y border-line-strong text-xs uppercase tracking-wider text-ink-muted">
                          <th className="py-2.5 pr-4 font-medium">Mức giá</th>
                          <th className="py-2.5 pr-4 font-medium">
                            Gói QR + Rà soát
                          </th>
                          <th className="py-2.5 font-medium">
                            Thăm nhà 60 phút
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line-hair border-b border-line-hair tabular-nums">
                        {WTP_CHART_DATA.map((row) => (
                          <tr key={row.bracket}>
                            <td className="py-2.5 pr-4 font-medium text-ink-primary whitespace-nowrap">
                              {row.bracket}
                            </td>
                            <td
                              className={cn(
                                "py-2.5 pr-4",
                                row.onlineQrPercent >= 37
                                  ? "font-semibold text-brand-primary"
                                  : "text-ink-secondary"
                              )}
                            >
                              {row.onlineQrPercent
                                .toFixed(1)
                                .replace(".", ",")}
                              %
                            </td>
                            <td
                              className={cn(
                                "py-2.5",
                                row.homeVisitPercent >= 50
                                  ? "font-semibold text-brand-accent"
                                  : "text-ink-secondary"
                              )}
                            >
                              {row.homeVisitPercent
                                .toFixed(1)
                                .replace(".", ",")}
                              %
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="text-xs leading-relaxed text-ink-muted">
                      * {WTP_FREE_TRIAL_CALLOUT}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-serif-editorial text-xl text-ink-primary">
                      Ba luận điểm cốt lõi & Mời đối tác đồng hành
                    </h4>
                    <div className="space-y-2.5 text-sm text-ink-secondary">
                      {INVESTOR_CORE_THESES.map((t) => (
                        <p key={t.number}>
                          <strong className="font-medium text-ink-primary">
                            {t.title}:
                          </strong>{" "}
                          {t.summary}
                        </p>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                      {PARTNER_INVITATION_GROUPS.map((group) => (
                        <button
                          key={group}
                          type="button"
                          onClick={() => navigateToForm("partner", group)}
                          className="text-sm font-medium text-brand-primary underline underline-offset-4 transition-colors hover:text-brand-accent cursor-pointer"
                        >
                          Đồng hành: {group} →
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
