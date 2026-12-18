"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import {
  ACQUISITION_CHANNELS,
  BARRIERS_TO_IMPROVEMENT,
  COMPETITOR_MATRIX,
  CONVERSION_FUNNEL_STEPS,
  COOPETITION_STRATEGY_BANNER,
  CUSTOMER_ROLES,
  DEEP_COMPETITOR_CARDS,
  FAMILY_DIY_EFFORTS,
  FINANCIAL_ASSUMPTION_FOOTNOTE,
  FINANCIAL_UPSIDE_NOTE,
  INITIAL_DEMAND_SURVEY,
  INVESTOR_CORE_THESES,
  PARTNER_INVITATION_GROUPS,
  PILOT_BUDGET_ITEMS,
  PILOT_BUDGET_TOTAL_VND,
  PILOT_KPI_GAUGES,
  REVENUE_GROWTH_STAGES,
  SITE_CONFIG,
  SIX_MONTH_ROADMAP,
  SURVEY_SAMPLE_FOOTNOTE,
  THREE_STAGE_MASTER_ROADMAP,
  THREE_YEAR_PROJECTIONS,
  UNIT_ECONOMICS,
  WTP_CHART_DATA,
  WTP_FREE_TRIAL_CALLOUT,
} from "@/data/cien-project-data";
import { ActionProvider } from "@/components/layout/ActionContext";
import { BrandWordmark } from "@/components/layout/BrandWordmark";
import { Footer } from "@/components/layout/Footer";
import { WebsiteQrShareModal } from "@/components/layout/WebsiteQrShareModal";
import { QrSurveyModal } from "@/components/layout/QrSurveyModal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EditorialTable } from "@/components/ui/Table";
import { FormField, INPUT_UNDERLINE_CLASS } from "@/components/ui/FormField";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SelectionTabs } from "@/components/ui/SelectionTabs";
import { ResponsiveTabPanel } from "@/components/ui/ResponsiveTabPanel";
import { cn } from "@/lib/utils";

type DossierTabId = "financials" | "roadmap" | "market";

const DOSSIER_TABS: { id: DossierTabId; index: string; label: string }[] = [
  { id: "financials", index: "01", label: "Tài chính & Mô hình bền vững" },
  { id: "roadmap", index: "02", label: "KPI & Lộ trình thực thi" },
  {
    id: "market",
    index: "03",
    label: "Kênh tiếp cận & Phân tích đối thủ chi tiết",
  },
];

const partnerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ và tên người đại diện."),
  organization: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập tên đơn vị, tổ chức hoặc chuyên môn."),
  contactChannel: z
    .string()
    .trim()
    .min(5, "Vui lòng nhập Email hoặc Số điện thoại / Zalo liên hệ."),
  partnerGroup: z.string().min(2, "Vui lòng chọn nhóm đồng hành."),
  note: z.string().optional(),
  consentChecked: z.boolean().refine((v) => v === true, {
    message:
      "Vui lòng xác nhận đồng ý trao đổi thông tin theo Nghị định 13/2023/NĐ-CP.",
  }),
});

type PartnerFormValues = z.infer<typeof partnerSchema>;

function PartnerDossierContent() {
  const [activeTab, setActiveTab] = useState<DossierTabId>("financials");
  const [submittedPartner, setSubmittedPartner] =
    useState<PartnerFormValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      organization: "",
      contactChannel: "",
      partnerGroup: PARTNER_INVITATION_GROUPS[0],
      note: "",
      consentChecked: true,
    },
  });

  const jumpToPartnerForm = (group?: string) => {
    if (group) {
      setValue("partnerGroup", group);
    }
    document
      .getElementById("ket-noi-doi-tac")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg-canvas text-ink-primary">
      {/* Dedicated Top Bar */}
      <header className="sticky top-0 z-40 border-b border-line-hair bg-bg-canvas/95 backdrop-blur-md py-3">
        <div className="editorial-container flex items-center justify-between gap-3">
          <a href="/" aria-label="Về trang chủ Gia An">
            <BrandWordmark />
          </a>

          <div className="flex shrink-0 items-center gap-2 sm:gap-5">
            <Button variant="ghost" href="/" className="whitespace-nowrap px-2">
              <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span className="hidden sm:inline">Về trang Gia đình</span>
              <span className="sm:hidden">Trang chủ</span>
            </Button>

            <Button
              variant="secondary"
              onClick={() => jumpToPartnerForm()}
              className="whitespace-nowrap px-3.5 sm:px-5 py-2 text-[0.8125rem] sm:text-[0.9375rem]"
            >
              <span className="sm:hidden">Đồng hành</span>
              <span className="hidden sm:inline">Kết nối đồng hành</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Intro Hero & 4 Key Unit-Economics Figures */}
        <section className="bg-bg-canvas pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-line-hair">
          <div className="editorial-container space-y-12">
            <Reveal className="max-w-3xl space-y-4 text-left">
              <p className="type-label font-medium uppercase tracking-[0.14em] text-brand-primary">
                Hồ sơ minh bạch • Dành cho Hội đồng chuyên môn, Đối tác & Nhà
                đầu tư
              </p>
              <h1 className="font-serif-editorial type-display text-ink-primary">
                Cơ sở nghiên cứu, lộ trình kiểm chứng và mô hình tự chủ tài
                chính bền vững.
              </h1>
              <p className="type-body text-ink-secondary">
                Tổng hợp nguyên vẹn 100% số liệu khảo sát thăm dò, dự toán thí
                điểm 15 hộ TP.HCM, điểm hòa vốn vận hành và dự phóng 3 năm của
                dự án GIA AN ({SITE_CONFIG.teamAttribution}).
              </p>
            </Reveal>

            {/* 4-Figure Unit Economics Strip */}
            <Reveal>
              <div className="grid grid-cols-1 gap-8 border-y border-line-hair py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                <div className="lg:border-r lg:border-line-hair lg:pr-7 space-y-1.5">
                  <p className="type-stat font-semibold text-ink-primary">
                    {PILOT_BUDGET_TOTAL_VND}
                  </p>
                  <p className="type-ui font-semibold text-ink-primary">
                    Vốn khởi tạo thí điểm 15 hộ
                  </p>
                  <p className="type-label text-ink-muted">
                    Ngân sách tinh gọn nhờ số hóa đầu vào qua biểu mẫu QR 3
                    phút.
                  </p>
                </div>

                <div className="lg:border-r lg:border-line-hair lg:px-7 space-y-1.5">
                  <p className="type-stat font-semibold text-ink-primary">
                    {UNIT_ECONOMICS.breakevenOrders}
                  </p>
                  <p className="type-ui font-semibold text-ink-primary">
                    Điểm hòa vốn vận hành
                  </p>
                  <p className="type-label text-ink-muted">
                    {UNIT_ECONOMICS.breakevenNote}
                  </p>
                </div>

                <div className="lg:border-r lg:border-line-hair lg:px-7 space-y-1.5">
                  <p className="type-stat font-semibold text-ink-primary">
                    6,95 tr
                  </p>
                  <p className="type-ui font-semibold text-ink-primary">
                    Doanh thu tại 50 đơn / tháng
                  </p>
                  <p className="type-label text-ink-muted">
                    {UNIT_ECONOMICS.scenario50Mix}
                  </p>
                </div>

                <div className="lg:pl-7 space-y-1.5">
                  <p className="type-stat font-semibold text-brand-primary">
                    +26,16 tr
                  </p>
                  <p className="type-ui font-semibold text-ink-primary">
                    Thặng dư dương lũy kế Năm 3
                  </p>
                  <p className="type-label text-ink-muted">
                    Tính thận trọng riêng trên 2 gói trực tuyến 99.000đ &
                    199.000đ.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3 Structured Research & Financial Tabs */}
        <section className="bg-bg-sand py-16 lg:py-24">
          <div className="editorial-container space-y-12">
            <div className="hidden lg:block"><SelectionTabs
              items={DOSSIER_TABS}
              active={activeTab}
              onSelect={setActiveTab}
              idPrefix="partner-tab"
              panelId={(id) => `partner-panel-${id}`}
              label="Ba chuyên mục Hồ sơ minh bạch dự án Gia An"
            /></div>

            {/* TAB 01: Tài chính & Mô hình bền vững */}
              <ResponsiveTabPanel
                id="partner-panel-financials"
                tabId="partner-tab-financials"
                selected={activeTab === "financials"}
                title="Tài chính và mô hình bền vững"
              >
                {/* 3-Year Financial Projections */}
                <div className="space-y-4">
                  <h2 className="font-serif-editorial type-h3 text-ink-primary">
                    Dự phóng tài chính 3 năm (chỉ tính 2 gói trực tuyến 99.000đ
                    & 199.000đ)
                  </h2>

                  <EditorialTable
                    caption="Bảng dự phóng tài chính 3 năm của dự án Gia An"
                    headers={[
                      { label: "Giai đoạn & Sản lượng" },
                      { label: "Doanh thu năm" },
                      { label: "Thặng dư / Đầu tư ròng" },
                      { label: "Ghi chú vận hành" },
                    ]}
                  >
                    {THREE_YEAR_PROJECTIONS.map((yr) => (
                      <tr key={yr.yearLabel}>
                        <td className="py-4 pr-5 font-medium text-ink-primary">
                          {yr.ordersLabel}
                        </td>
                        <td className="py-4 pr-5 font-semibold tabular-nums text-ink-primary">
                          {yr.revenueFormatted}
                        </td>
                        <td
                          className={cn(
                            "py-4 pr-5 font-semibold tabular-nums",
                            yr.netOperatingMillion < 0
                              ? "text-p1-ink"
                              : "text-brand-primary"
                          )}
                        >
                          {yr.netFormatted}
                        </td>
                        <td className="py-4 text-ink-secondary">{yr.note}</td>
                      </tr>
                    ))}
                  </EditorialTable>

                  {/* Mobile Stacked Rows */}
                  <div className="divide-y divide-line-hair border-y border-line-hair md:hidden">
                    {THREE_YEAR_PROJECTIONS.map((yr) => (
                      <div key={yr.yearLabel} className="py-4 space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="type-ui font-semibold text-ink-primary">
                            {yr.ordersLabel}
                          </span>
                          <span className="type-ui tabular-nums">
                            DT: {yr.revenueFormatted} •{" "}
                            <strong
                              className={
                                yr.netOperatingMillion < 0
                                  ? "text-p1-ink"
                                  : "text-brand-primary"
                              }
                            >
                              {yr.netFormatted}
                            </strong>
                          </span>
                        </div>
                        <p className="type-label text-ink-secondary">
                          {yr.note}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1 type-label text-ink-muted">
                    <p>
                      <strong className="font-medium text-ink-primary">
                        Biên độ mở rộng chưa cộng vào dự phóng:
                      </strong>{" "}
                      {FINANCIAL_UPSIDE_NOTE}
                    </p>
                    <p>* {FINANCIAL_ASSUMPTION_FOOTNOTE}</p>
                  </div>
                </div>

                {/* 2-Column Split: Pilot Budget + 3 Revenue Streams | WTP Empirical Table */}
                <div className="grid grid-cols-1 gap-12 border-t border-line-hair pt-12 lg:grid-cols-12">
                  <div className="lg:col-span-6 space-y-8">
                    <div className="space-y-4">
                      <h3 className="font-serif-editorial type-h3 text-ink-primary">
                        Cơ cấu dự toán thí điểm {PILOT_BUDGET_TOTAL_VND} (15 hộ
                        TP.HCM)
                      </h3>
                      <div className="divide-y divide-line-hair border-y border-line-hair">
                        {PILOT_BUDGET_ITEMS.map((item) => (
                          <div key={item.id} className="py-3.5 space-y-2">
                            <div className="flex items-baseline justify-between gap-4 type-ui">
                              <span className="text-ink-primary">
                                {item.category}{" "}
                                <span className="type-label text-ink-muted tabular-nums">
                                  (
                                  {item.sharePercent
                                    .toFixed(1)
                                    .replace(".", ",")}
                                  %)
                                </span>
                              </span>
                              <span className="font-semibold text-ink-primary tabular-nums">
                                {item.amountFormatted}
                              </span>
                            </div>
                            <div
                              aria-hidden="true"
                              className="h-1.5 w-full overflow-hidden rounded-full bg-bg-subtle"
                            >
                              <div
                                className="h-full rounded-full bg-brand-primary"
                                style={{ width: `${item.sharePercent}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-serif-editorial type-h3 text-ink-primary">
                        Ba giai đoạn mở rộng nguồn thu
                      </h3>
                      <div className="divide-y divide-line-hair border-y border-line-hair">
                        {REVENUE_GROWTH_STAGES.map((st) => (
                          <div key={st.stage} className="py-4 space-y-1">
                            <p className="type-ui font-semibold text-ink-primary">
                              {st.title}
                            </p>
                            <p className="type-label font-medium text-brand-primary">
                              {st.summary}
                            </p>
                            <p className="type-ui text-ink-secondary">
                              {st.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-8">
                    <div className="space-y-4">
                      <h3 className="font-serif-editorial type-h3 text-ink-primary">
                        Khảo sát mức sẵn sàng chi trả — WTP (khảo sát thăm dò,
                        n=16)
                      </h3>
                      <div className="rounded-[var(--radius-md)] border border-line-hair bg-bg-paper p-5">
                        <table className="w-full border-collapse text-left type-ui">
                          <thead>
                            <tr className="border-b border-line-strong type-label uppercase tracking-[0.08em] text-ink-muted">
                              <th className="py-2.5 pr-3 font-medium">
                                Mức giá
                              </th>
                              <th className="py-2.5 pr-3 font-medium">
                                QR + Rà soát
                              </th>
                              <th className="py-2.5 font-medium">
                                Thăm nhà 60p
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-line-hair tabular-nums">
                            {WTP_CHART_DATA.map((row) => (
                              <tr key={row.bracket}>
                                <td className="py-3 pr-3 font-medium text-ink-primary">
                                  {row.bracket}
                                </td>
                                <td
                                  className={cn(
                                    "py-3 pr-3",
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
                                    "py-3",
                                    row.homeVisitPercent >= 50
                                      ? "font-semibold text-brand-cta"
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
                      </div>
                      <p className="type-label text-ink-muted">
                        * {WTP_FREE_TRIAL_CALLOUT}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-line-hair pt-6">
                      <h3 className="font-serif-editorial type-h3 text-ink-primary">
                        Ba luận điểm cốt lõi mời đối tác đồng hành
                      </h3>
                      <div className="space-y-3">
                        {INVESTOR_CORE_THESES.map((t) => (
                          <div key={t.number} className="space-y-0.5">
                            <p className="type-ui font-semibold text-ink-primary">
                              {t.number}. {t.title}
                            </p>
                            <p className="type-ui text-ink-secondary">
                              {t.summary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ResponsiveTabPanel>

            {/* TAB 02: KPI & Lộ trình thực thi */}
              <ResponsiveTabPanel
                id="partner-panel-roadmap"
                tabId="partner-tab-roadmap"
                selected={activeTab === "roadmap"}
                title="Chỉ số và lộ trình thực hiện"
              >
                {/* 3 Pilot Acceptance KPIs */}
                <div className="space-y-4">
                  <h2 className="font-serif-editorial type-h3 text-ink-primary">
                    Ba chỉ số KPI nghiệm thu giai đoạn thí điểm 15 hộ tại TP.HCM
                  </h2>
                  <div className="grid grid-cols-1 gap-6 border-y border-line-hair py-8 md:grid-cols-3">
                    {PILOT_KPI_GAUGES.map((kpi) => (
                      <div key={kpi.id} className="space-y-2.5">
                        <p className="type-stat font-semibold text-brand-primary">
                          {kpi.targetText}
                        </p>
                        <div
                          aria-hidden="true"
                          className="h-1.5 w-full overflow-hidden rounded-full bg-bg-subtle"
                        >
                          <div
                            className="h-full rounded-full bg-brand-primary"
                            style={{ width: `${kpi.percentValue}%` }}
                          />
                        </div>
                        <h3 className="type-ui font-semibold text-ink-primary">
                          {kpi.label}
                        </h3>
                        <p className="type-label text-ink-secondary">
                          {kpi.meaning}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6-Month Validation Plan & 3-Stage Master Horizon */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="font-serif-editorial type-h3 text-ink-primary">
                      Lộ trình kiểm chứng 6 tháng đầu (T1 – T6)
                    </h3>
                    <div className="divide-y divide-line-hair border-y border-line-hair">
                      {SIX_MONTH_ROADMAP.map((m) => (
                        <div
                          key={m.monthCode}
                          className="grid grid-cols-12 gap-3 py-4"
                        >
                          <span className="col-span-2 font-semibold text-brand-primary tabular-nums type-ui">
                            {m.monthCode}
                          </span>
                          <div className="col-span-10 space-y-1">
                            <p className="type-ui font-semibold text-ink-primary">
                              {m.monthTitle} — {m.slideSummary}
                            </p>
                            <p className="type-ui text-ink-secondary">
                              {m.expandedDeliverable}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <h3 className="font-serif-editorial type-h3 text-ink-primary">
                      Tầm nhìn phát triển 3 giai đoạn (B2C → B2B)
                    </h3>
                    <div className="divide-y divide-line-hair border-y border-line-hair">
                      {THREE_STAGE_MASTER_ROADMAP.map((stage) => (
                        <div key={stage.horizonBadge} className="py-5 space-y-2">
                          <p className="type-label font-semibold uppercase tracking-[0.1em] text-brand-cta">
                            {stage.horizonBadge}
                          </p>
                          <h4 className="font-serif-editorial type-h3 text-ink-primary">
                            {stage.title}
                          </h4>
                          <ul className="space-y-1 type-ui text-ink-primary">
                            {stage.bullets.map((b) => (
                              <li key={b}>• {b}</li>
                            ))}
                          </ul>
                          <p className="type-label text-ink-secondary">
                            {stage.expandedVision}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ResponsiveTabPanel>

            {/* TAB 03: Kênh tiếp cận & Phân tích đối thủ chi tiết */}
              <ResponsiveTabPanel
                id="partner-panel-market"
                tabId="partner-tab-market"
                selected={activeTab === "market"}
                title="Kênh tiếp cận và thị trường"
              >
                {/* Survey Empirical Ledger (n=16) & DIY vs Barriers */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-4">
                    <h2 className="font-serif-editorial type-h3 text-ink-primary">
                      Dữ liệu khảo sát nhu cầu hộ gia đình (khảo sát thăm dò,
                      n=16)
                    </h2>
                    <div className="divide-y divide-line-hair border-y border-line-hair">
                      {INITIAL_DEMAND_SURVEY.map((item) => (
                        <div key={item.id} className="py-4 space-y-2">
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="type-ui font-semibold text-ink-primary">
                              {item.label}
                            </h3>
                            <span className="type-h3 font-semibold text-brand-primary tabular-nums">
                              {item.percentFormatted}
                            </span>
                          </div>
                          <div
                            aria-hidden="true"
                            className="h-1.5 w-full overflow-hidden rounded-full bg-bg-subtle"
                          >
                            <div
                              className="h-full rounded-full bg-brand-primary"
                              style={{ width: `${item.percent}%` }}
                            />
                          </div>
                          <p className="type-label text-ink-secondary">
                            {item.expandedInsight} ({item.ratioNote}).
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="type-label text-ink-muted">
                      * {SURVEY_SAMPLE_FOOTNOTE}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-8">
                    <div className="space-y-3">
                      <h3 className="font-serif-editorial type-h3 text-ink-primary">
                        Nỗ lực tự làm vs. Rào cản bỏ dở (khảo sát thăm dò, n=16)
                      </h3>
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
                        <div className="rounded-[var(--radius-md)] border border-line-hair bg-bg-paper p-4 space-y-2">
                          <p className="type-label font-semibold uppercase tracking-[0.08em] text-brand-primary">
                            Gia đình đã tự thử làm
                          </p>
                          {FAMILY_DIY_EFFORTS.map((d) => (
                            <div
                              key={d.label}
                              className="flex justify-between gap-2 type-label"
                            >
                              <span className="text-ink-secondary">
                                {d.label}
                              </span>
                              <span className="font-semibold text-ink-primary tabular-nums">
                                {d.percentFormatted}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="rounded-[var(--radius-md)] border border-line-hair bg-bg-paper p-4 space-y-2">
                          <p className="type-label font-semibold uppercase tracking-[0.08em] text-p1-ink">
                            Vì sao chưa cải thiện thêm?
                          </p>
                          {BARRIERS_TO_IMPROVEMENT.map((b) => (
                            <div
                              key={b.label}
                              className="flex justify-between gap-2 type-label"
                            >
                              <span className="text-ink-secondary">
                                {b.label}
                              </span>
                              <span className="font-semibold text-p1-ink tabular-nums">
                                {b.percentFormatted}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-serif-editorial type-h3 text-ink-primary">
                        3 vai trò trong quyết định hộ gia đình
                      </h3>
                      <div className="divide-y divide-line-hair border-y border-line-hair">
                        {CUSTOMER_ROLES.map((r) => (
                          <div key={r.step} className="py-3 space-y-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="type-ui font-semibold text-ink-primary">
                                {r.roleTitle}
                              </span>
                              <span className="type-label font-semibold text-brand-primary tabular-nums">
                                {r.metricBadge}
                              </span>
                            </div>
                            <p className="type-label text-ink-secondary">
                              {r.expandedPersona}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Deep Competitor Matrix, Coopetition & 4 Acquisition Channels */}
                <div className="space-y-8 border-t border-line-hair pt-12">
                  <h3 className="font-serif-editorial type-h3 text-ink-primary">
                    Ma trận đối thủ cạnh tranh & Chiến lược hợp tác phân phối
                  </h3>

                  <EditorialTable
                    caption="Ma trận phân tích 4 nhóm đối thủ hiện có"
                    headers={[
                      { label: "Nhóm giải pháp" },
                      { label: "Điểm mạnh" },
                      { label: "Khoảng trống" },
                      { label: "Vị thế độc lập của GIA AN", highlight: true },
                    ]}
                  >
                    {COMPETITOR_MATRIX.map((row) => (
                      <tr key={row.id}>
                        <td className="py-4 pr-5 font-medium text-ink-primary">
                          {row.competitorGroup}
                        </td>
                        <td className="py-4 pr-5 text-ink-secondary">
                          {row.strengths}
                        </td>
                        <td className="py-4 pr-5 text-p1-ink">
                          {row.weaknessesOrGap}
                        </td>
                        <td className="bg-bg-subtle/55 px-4 py-4 font-medium text-brand-primary">
                          {row.giaAnAdvantage}
                        </td>
                      </tr>
                    ))}
                  </EditorialTable>

                  <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {DEEP_COMPETITOR_CARDS.map((card, idx) => (
                      <div
                        key={card.title}
                        className="border-t border-line-strong pt-4 space-y-2"
                      >
                        <p className="type-label font-semibold uppercase tracking-[0.1em] text-ink-muted">
                          0{idx + 1} • {card.categoryTag}
                        </p>
                        <h4 className="font-serif-editorial type-h3 text-ink-primary">
                          {card.title}
                        </h4>
                        <p
                          className={cn(
                            "type-label font-semibold",
                            card.isGiaAn
                              ? "text-brand-primary"
                              : "text-brand-cta"
                          )}
                        >
                          {card.highlightIssue}
                        </p>
                        <p className="type-ui text-ink-secondary">
                          {card.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <blockquote className="border-l-2 border-brand-primary pl-4 font-serif-editorial italic type-body text-ink-primary">
                    {COOPETITION_STRATEGY_BANNER}
                  </blockquote>

                  <div className="grid grid-cols-1 gap-6 border-t border-line-hair pt-8 sm:grid-cols-2 lg:grid-cols-4">
                    {ACQUISITION_CHANNELS.map((ch) => (
                      <div key={ch.title} className="space-y-1.5">
                        <h4 className="type-ui font-semibold text-ink-primary">
                          {ch.title}
                        </h4>
                        <p className="type-label text-ink-secondary">
                          {ch.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="type-label text-ink-muted">
                    <strong className="font-semibold text-ink-primary">
                      Phễu đo lường 4 bước:
                    </strong>{" "}
                    {CONVERSION_FUNNEL_STEPS.join(" → ")}.
                  </p>
                </div>
              </ResponsiveTabPanel>
          </div>
        </section>

        {/* Dedicated Partner / Advisor / Incubator Connection Form */}
        <section
          id="ket-noi-doi-tac"
          className="scroll-mt-20 bg-bg-canvas py-16 lg:py-24 border-t border-line-hair"
        >
          <div className="editorial-container">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-5 space-y-5 text-left">
                <p className="type-label font-medium uppercase tracking-[0.14em] text-brand-primary">
                  Kết nối hợp tác & Cố vấn
                </p>
                <h2 className="font-serif-editorial type-h2 text-ink-primary">
                  Đồng hành cùng nhóm sinh viên Điều dưỡng CIEN.
                </h2>
                <p className="type-body text-ink-secondary">
                  Chúng tôi trân trọng chào đón sự cố vấn từ các giảng viên,
                  chuyên gia lão khoa, quỹ ươm tạo khởi nghiệp xã hội và các đơn
                  vị thiết bị – thi công cam kết minh bạch giá cho người cao
                  tuổi Việt Nam.
                </p>
                <div className="space-y-2 border-t border-line-hair pt-4">
                  {PARTNER_INVITATION_GROUPS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => jumpToPartnerForm(g)}
                      className="flex min-h-11 w-full items-center justify-between text-left type-ui text-brand-primary hover:underline cursor-pointer"
                    >
                      <span>• {g}</span>
                      <span>Chọn →</span>
                    </button>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.06} className="lg:col-span-7">
                <Card className="space-y-5 text-left">
                  {submittedPartner ? (
                    <div className="space-y-4 py-4">
                      <div className="inline-flex items-center gap-2 text-brand-primary">
                        <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} />
                        <span className="type-label font-semibold uppercase tracking-[0.12em]">
                          Đã ghi nhận đề xuất đồng hành
                        </span>
                      </div>
                      <h3 className="font-serif-editorial type-h3 text-ink-primary">
                        Trân trọng cảm ơn {submittedPartner.fullName} (
                        {submittedPartner.organization}).
                      </h3>
                      <p className="type-ui text-ink-secondary">
                        Nhóm điều phối dự án GIA AN đã nhận thông tin kết nối ở
                        hạng mục{" "}
                        <strong className="font-medium text-ink-primary">
                          “{submittedPartner.partnerGroup}”
                        </strong>{" "}
                        và sẽ phản hồi qua{" "}
                        <strong className="font-medium text-ink-primary">
                          {submittedPartner.contactChannel}
                        </strong>
                        .
                      </p>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setSubmittedPartner(null);
                          reset();
                        }}
                      >
                        Gửi thêm thông tin liên hệ khác
                      </Button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit((vals) =>
                        setSubmittedPartner(vals)
                      )}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <FormField
                          id="partner-name"
                          label="Họ và tên người liên hệ"
                          required
                          error={errors.fullName?.message}
                        >
                          <input
                            id="partner-name"
                            type="text"
                            placeholder="Ví dụ: ThS. Trần Thu Hà"
                            {...register("fullName")}
                            className={INPUT_UNDERLINE_CLASS}
                          />
                        </FormField>

                        <FormField
                          id="partner-org"
                          label="Tổ chức / Đơn vị / Chuyên khoa"
                          required
                          error={errors.organization?.message}
                        >
                          <input
                            id="partner-org"
                            type="text"
                            placeholder="Ví dụ: Quỹ Ươm tạo / Cửa hàng thiết bị"
                            {...register("organization")}
                            className={INPUT_UNDERLINE_CLASS}
                          />
                        </FormField>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <FormField
                          id="partner-contact"
                          label="Email hoặc Số điện thoại / Zalo"
                          required
                          error={errors.contactChannel?.message}
                        >
                          <input
                            id="partner-contact"
                            type="text"
                            placeholder="Ví dụ: lienhe@donvi.vn / 0909..."
                            {...register("contactChannel")}
                            className={INPUT_UNDERLINE_CLASS}
                          />
                        </FormField>

                        <FormField
                          id="partner-group"
                          label="Vai trò đồng hành"
                          required
                          error={errors.partnerGroup?.message}
                        >
                          <select
                            id="partner-group"
                            {...register("partnerGroup")}
                            className={INPUT_UNDERLINE_CLASS}
                          >
                            {PARTNER_INVITATION_GROUPS.map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        </FormField>
                      </div>

                      <FormField
                        id="partner-note"
                        label="Nội dung trao đổi thêm (tùy chọn)"
                      >
                        <textarea
                          id="partner-note"
                          rows={2}
                          placeholder="Chia sẻ ngắn về hướng hợp tác, cố vấn hoặc thẩm định dự án..."
                          {...register("note")}
                          className={INPUT_UNDERLINE_CLASS}
                        />
                      </FormField>

                      <label
                        htmlFor="partner-consent"
                        className="flex min-h-11 items-start gap-3 py-1 type-label text-ink-secondary cursor-pointer"
                      >
                        <input
                          id="partner-consent"
                          type="checkbox"
                          {...register("consentChecked")}
                          className="mt-0.5 h-5 w-5 shrink-0 accent-[#2C5545] cursor-pointer"
                        />
                        <span>
                          Đồng ý để Nhóm CIEN liên hệ trao đổi hợp tác và bảo
                          mật thông tin theo Nghị định 13/2023/NĐ-CP.
                        </span>
                      </label>
                      {errors.consentChecked ? (
                        <p
                          role="alert"
                          className="type-label font-medium text-p1-ink"
                        >
                          {errors.consentChecked.message}
                        </p>
                      ) : null}

                      <Button type="submit" variant="primary" className="px-7">
                        Gửi đề xuất kết nối đồng hành
                      </Button>
                    </form>
                  )}
                </Card>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WebsiteQrShareModal />
      <QrSurveyModal />
    </div>
  );
}

export default function PartnerDossierPage() {
  return (
    <ActionProvider>
      <PartnerDossierContent />
    </ActionProvider>
  );
}
