"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import {
  COMPETITOR_MATRIX,
  PACKAGE_FEATURE_COMPARISON,
  SERVICE_PACKAGES,
  SITE_CONFIG,
} from "@/data/cien-project-data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EditorialTable } from "@/components/ui/Table";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";
import { cn } from "@/lib/utils";

export function Stage06PricingAndComparison() {
  const [showFullComparison, setShowFullComparison] = useState(false);
  const { scrollToPilotForm, setSurveyQrOpen } = useProjectActions();

  return (
    <section
      id="bang-gia"
      className="scroll-mt-20 bg-bg-sand py-20 lg:py-28"
    >
      <div className="editorial-container space-y-14 lg:space-y-18">
        <SectionHeader
          eyebrow="Chặng 06 — Chi phí minh bạch & Vị thế khác biệt"
          title="Ba gói tiếp cận rõ ràng từ 99.000đ — và đang miễn phí 100% cho 15 hộ thí điểm tại TP.HCM."
          description="Mức phí dự kiến được xây dựng dựa trên khảo sát khả năng chi trả của hộ gia đình (khảo sát thăm dò, n=16), hoàn toàn độc lập với các cửa hàng bán thiết bị."
        />

        {/* 3 Clean Service Package Cards (Explicitly allowed Card usage) */}
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {SERVICE_PACKAGES.map((pkg) => (
              <Card
                key={pkg.id}
                highlighted={pkg.isRecommended}
                className="flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 min-h-7">
                    <h3 className="font-serif-editorial type-h3 text-ink-primary">
                      {pkg.name}
                    </h3>
                    {pkg.statusBadge && pkg.statusTone ? (
                      <Badge tone={pkg.statusTone}>{pkg.statusBadge}</Badge>
                    ) : null}
                  </div>

                  <p className="type-ui text-ink-secondary">{pkg.subtitle}</p>

                  <div className="border-y border-line-hair py-4">
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-[2rem] font-semibold tracking-tight text-ink-primary">
                        {pkg.priceFormatted}
                      </span>
                      <span className="type-label text-ink-muted">
                        {pkg.unitLabel}
                      </span>
                    </div>
                    {pkg.pilotNote ? (
                      <p className="mt-1.5 type-label font-medium text-brand-primary">
                        → {pkg.pilotNote}
                      </p>
                    ) : null}
                  </div>

                  <ul className="space-y-3">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 type-ui text-ink-primary"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                          strokeWidth={1.6}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {pkg.legalNote ? (
                    <p className="type-label text-ink-muted">
                      * {pkg.legalNote}
                    </p>
                  ) : null}
                </div>

                <div className="pt-2">
                  {pkg.isRecommended ? (
                    <Button
                      variant="primary"
                      onClick={() => scrollToPilotForm()}
                      className="w-full"
                    >
                      {SITE_CONFIG.primaryCtaLabel}
                    </Button>
                  ) : pkg.id === "basic-99k" ? (
                    <Button
                      variant="ghost"
                      onClick={() => setSurveyQrOpen(true)}
                      className="w-full justify-start sm:justify-center"
                    >
                      Xem biểu mẫu khảo sát QR (3 phút) →
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      onClick={() => scrollToPilotForm()}
                      className="w-full justify-start sm:justify-center"
                    >
                      Ưu tiên đăng ký suất thí điểm miễn phí →
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </Reveal>

        {/* Expandable Feature Comparison Switch */}
        <Reveal className="space-y-5">
          <div className="flex items-center justify-start">
            <Button
              variant="secondary"
              aria-expanded={showFullComparison}
              aria-controls="package-comparison-matrix"
              onClick={() => setShowFullComparison((v) => !v)}
            >
              <span>
                {showFullComparison
                  ? "Thu gọn bảng đối chiếu quyền lợi 3 gói"
                  : "Mở rộng so sánh chi tiết tính năng 3 gói"}
              </span>
              {showFullComparison ? (
                <ChevronUp className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <ChevronDown className="h-4 w-4" strokeWidth={1.6} />
              )}
            </Button>
          </div>

          {showFullComparison ? (
            <div
              id="package-comparison-matrix"
              className="rounded-[var(--radius-lg)] border border-line-hair bg-bg-paper p-5 sm:p-7"
            >
              {/* Desktop Comparison Table */}
              <EditorialTable
                caption="So sánh chi tiết 3 gói dịch vụ của Gia An"
                headers={[
                  { label: "Hạng mục quyền lợi" },
                  { label: "Gói Cơ Bản (99k)" },
                  { label: "Gói Cá Nhân Hóa (199k)", highlight: true },
                  { label: "Gói Thăm Nhà 60 Phút (299k)" },
                ]}
              >
                {PACKAGE_FEATURE_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3.5 pr-5 font-medium text-ink-primary">
                      {row.feature}
                    </td>
                    <td className="py-3.5 pr-5 text-ink-secondary">
                      {row.basic}
                    </td>
                    <td className="bg-bg-subtle/45 px-4 py-3.5 font-medium text-brand-primary">
                      {row.personalized}
                    </td>
                    <td className="py-3.5 pl-4 text-ink-secondary">
                      {row.homeVisit}
                    </td>
                  </tr>
                ))}
              </EditorialTable>

              {/* Mobile Stacked Comparison List (Zero Horizontal Overflow) */}
              <div className="divide-y divide-line-hair md:hidden">
                {PACKAGE_FEATURE_COMPARISON.map((row) => (
                  <div key={row.feature} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <h4 className="type-ui font-semibold text-ink-primary">
                      {row.feature}
                    </h4>
                    <div className="space-y-1.5 type-label">
                      <p className="text-ink-secondary">
                        <span className="text-ink-muted">Gói Cơ Bản:</span>{" "}
                        {row.basic}
                      </p>
                      <p className="rounded bg-bg-subtle/75 px-2.5 py-1.5 font-medium text-brand-primary">
                        <span>Gói Cá Nhân Hóa (Khuyên dùng):</span>{" "}
                        {row.personalized}
                      </p>
                      <p className="text-ink-secondary">
                        <span className="text-ink-muted">
                          Gói Thăm Nhà 60 Phút:
                        </span>{" "}
                        {row.homeVisit}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </Reveal>

        {/* Concise Competitor Comparison Table (Highlighting GIA AN Advantage, Mobile Stacked) */}
        <Reveal className="space-y-5 border-t border-line-hair pt-12">
          <div className="max-w-2xl space-y-1.5">
            <h3 className="font-serif-editorial type-h3 text-ink-primary">
              Vì sao gia đình chọn tư vấn độc lập cùng Gia An thay vì tự mua đồ
              rời rạc?
            </h3>
            <p className="type-ui text-ink-secondary">
              Đối chiếu nhanh giữa các lựa chọn phổ biến hiện nay và giá trị bổ
              khuyết của Gia An.
            </p>
          </div>

          {/* Desktop Hairline Table */}
          <EditorialTable
            caption="So sánh rút gọn giữa 4 nhóm lựa chọn hiện có và lợi thế của Gia An"
            headers={[
              { label: "Lựa chọn hiện có" },
              { label: "Điểm thuận lợi" },
              { label: "Điều gia đình còn thiếu" },
              { label: "Giải pháp của GIA AN", highlight: true },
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
                <td
                  className={cn(
                    "bg-bg-subtle/55 px-4 py-4 font-medium text-brand-primary"
                  )}
                >
                  {row.giaAnAdvantage}
                </td>
              </tr>
            ))}
          </EditorialTable>

          {/* Mobile Stacked List (Zero Horizontal Scroll) */}
          <div className="divide-y divide-line-hair border-y border-line-hair md:hidden">
            {COMPETITOR_MATRIX.map((row) => (
              <div key={row.id} className="py-4 space-y-1.5">
                <h4 className="type-ui font-semibold text-ink-primary">
                  {row.competitorGroup}
                </h4>
                <p className="type-label text-ink-secondary">
                  <span className="text-ink-muted">Thuận lợi:</span>{" "}
                  {row.strengths}
                </p>
                <p className="type-label text-p1-ink">
                  <span className="text-ink-muted">Còn thiếu:</span>{" "}
                  {row.weaknessesOrGap}
                </p>
                <p className="mt-1 rounded bg-bg-subtle/80 px-3 py-2 type-label font-medium text-brand-primary">
                  → GIA AN: {row.giaAnAdvantage}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
