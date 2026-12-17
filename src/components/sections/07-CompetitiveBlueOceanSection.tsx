"use client";

import React from "react";
import { CheckCircle2, Handshake, Sparkles, XCircle } from "lucide-react";
import {
  COMPETITOR_MATRIX,
  COOPETITION_STRATEGY_BANNER,
  DEEP_COMPETITOR_CARDS,
} from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function CompetitiveBlueOceanSection() {
  return (
    <section className="border-b border-border-warm bg-bg-canvas py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeading
          eyebrow="PHÂN TÍCH ĐỐI THỦ CẠNH TRANH"
          title="Định vị đại dương xanh giữa 4 nhóm giải pháp hiện có"
          description="Thị trường hiện tại hoặc quá chung chung (tài liệu miễn phí), hoặc chi phí duy trì đắt đỏ xử lý phần ngọn (chăm sóc viên, IoT), hoặc thiếu trung lập y khoa (cửa hàng bán thiết bị). GIA AN lấp đầy khoảng trống tư vấn Điều dưỡng độc lập."
        />

        {/* Slide 16: Desktop Comparison Matrix Table */}
        <Reveal className="hidden md:block overflow-hidden rounded-3xl border border-border-warm bg-bg-card shadow-warm-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#132A2E] text-white">
                <th className="py-4 px-6 font-semibold">Nhóm đối thủ hiện có</th>
                <th className="py-4 px-6 font-semibold">Điểm mạnh</th>
                <th className="py-4 px-6 font-semibold">
                  Điểm yếu / Khoảng trống
                </th>
                <th className="bg-brand-primary py-4 px-6 font-semibold text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-[#F6D59E]" />
                    Lợi thế của dự án GIA AN
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-warm">
              {COMPETITOR_MATRIX.map((row) => (
                <tr key={row.id} className="hover:bg-bg-canvas/60">
                  <td className="py-4 px-6 font-semibold text-ink-primary">
                    {row.competitorGroup}
                  </td>
                  <td className="py-4 px-6 text-ink-secondary">
                    {row.strengths}
                  </td>
                  <td className="py-4 px-6 text-[#C53030]">
                    <span className="inline-flex items-center gap-1.5">
                      <XCircle className="h-4 w-4 shrink-0" />
                      {row.weaknessesOrGap}
                    </span>
                  </td>
                  <td className="bg-brand-primary-soft/65 py-4 px-6 font-semibold text-brand-primary">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      {row.giaAnAdvantage}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Mobile Cards for Competitor Matrix */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {COMPETITOR_MATRIX.map((row) => (
            <Reveal key={row.id}>
              <div className="rounded-2xl border border-border-warm bg-bg-card p-5 shadow-warm-sm space-y-2.5">
                <h3 className="font-serif-editorial text-lg font-semibold text-ink-primary">
                  {row.competitorGroup}
                </h3>
                <p className="text-xs text-ink-secondary">
                  <strong>Điểm mạnh:</strong> {row.strengths}
                </p>
                <p className="text-xs text-[#C53030]">
                  <strong>Khoảng trống:</strong> {row.weaknessesOrGap}
                </p>
                <div className="rounded-xl bg-brand-primary-soft px-3.5 py-2.5 text-xs font-semibold text-brand-primary">
                  ✓ Lợi thế GIA AN: {row.giaAnAdvantage}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Slide 17: Deep Root-Cause Competitor Analysis */}
        <div className="space-y-6">
          <Reveal>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-ink-primary">
              Vì sao đối thủ hiện tại chưa giải quyết tận gốc?
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DEEP_COMPETITOR_CARDS.map((card, idx) => (
              <Reveal key={card.title} delay={idx * 0.08}>
                <div
                  className={cn(
                    "flex h-full flex-col justify-between rounded-3xl border p-6 sm:p-7 shadow-warm-sm",
                    card.isGiaAn
                      ? "border-brand-primary bg-brand-primary text-white shadow-warm-md"
                      : "border-border-warm bg-bg-card text-ink-primary"
                  )}
                >
                  <div>
                    <span
                      className={cn(
                        "inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider",
                        card.isGiaAn
                          ? "bg-white/15 text-[#A4DFCE]"
                          : "bg-bg-subtle text-ink-secondary"
                      )}
                    >
                      {card.categoryTag}
                    </span>

                    <h4 className="mt-4 font-serif-editorial text-2xl font-bold">
                      {card.title}
                    </h4>

                    <p
                      className={cn(
                        "mt-2 text-sm font-bold",
                        card.isGiaAn ? "text-[#F6D59E]" : "text-brand-accent"
                      )}
                    >
                      {card.highlightIssue}
                    </p>

                    <p
                      className={cn(
                        "mt-3 text-sm leading-relaxed",
                        card.isGiaAn ? "text-white/90" : "text-ink-secondary"
                      )}
                    >
                      {card.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Strategic Coopetition Banner */}
          <Reveal>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 rounded-2xl bg-[#132A2E] px-6 py-4 text-white shadow-warm-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-white">
                <Handshake className="h-5 w-5" />
              </span>
              <p className="text-sm sm:text-base font-semibold">
                {COOPETITION_STRATEGY_BANNER}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
