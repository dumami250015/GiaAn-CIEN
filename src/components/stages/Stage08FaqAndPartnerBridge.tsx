"use client";

import React, { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { EDITORIAL_FAQ_ITEMS, SITE_CONFIG } from "@/data/cien-project-data";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";
import { cn } from "@/lib/utils";

export function Stage08FaqAndPartnerBridge() {
  const [openId, setOpenId] = useState<string | null>(
    EDITORIAL_FAQ_ITEMS[0]?.id ?? null
  );
  const { setSurveyQrOpen } = useProjectActions();

  return (
    <section
      id="hoi-dap"
      className="scroll-mt-20 bg-bg-sand py-20 lg:py-28"
    >
      <div className="editorial-container space-y-16 lg:space-y-20">
        {/* 2-Column Editorial FAQ: Left Sticky Intro & Direct Contact | Right Smooth Hairline Accordion */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (4 cols) */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24 space-y-5 text-left">
            <p className="type-label font-medium uppercase tracking-[0.14em] text-ink-muted">
              Chặng 08 — Câu hỏi thường gặp
            </p>
            <h2 className="font-serif-editorial type-h2 text-ink-primary">
              Giải đáp những băn khoăn thực tế trước khi sửa sang tổ ấm.
            </h2>
            <p className="type-body text-ink-secondary">
              Mỗi ngôi nhà phố và mỗi ông bà đều có nếp sinh hoạt riêng; nhóm
              CIEN luôn lắng nghe để điều chỉnh phương án phù hợp nhất.
            </p>

            {/* Quick Contact Block */}
            <div className="space-y-3 border-t border-line-hair pt-5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="type-label font-semibold uppercase tracking-[0.09em] text-ink-primary">
                  Liên hệ trực tiếp Nhóm CIEN
                </p>
                <span className="type-label text-ink-muted">Thông tin sẽ được cập nhật khi mở đợt thí điểm</span>
              </div>
              <p className="type-label text-ink-secondary">
                {SITE_CONFIG.contactTodo}
              </p>
              <div>
                <Button
                  variant="ghost"
                  onClick={() => setSurveyQrOpen(true)}
                >
                  <span>Mở nhanh mã QR biểu mẫu khảo sát (3 phút)</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Right Column (8 cols): Hairline Accordion (Item #1 open by default, true-height CSS grid animation) */}
          <Reveal delay={0.06} className="lg:col-span-8">
            <div className="divide-y divide-line-hair border-y border-line-strong">
              {EDITORIAL_FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <div key={item.id} className="py-2">
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenId((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        className="flex min-h-14 w-full items-start justify-between gap-5 py-3.5 text-left cursor-pointer group"
                      >
                        <span className="flex items-baseline gap-3.5 sm:gap-4">
                          <span className="type-label font-semibold text-brand-primary tabular-nums">
                            {item.number}
                          </span>
                          <span className="font-serif-editorial type-h3 text-ink-primary transition-colors group-hover:text-brand-primary">
                            {item.question}
                          </span>
                        </span>

                        <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center text-ink-muted transition-colors group-hover:text-ink-primary">
                          {isOpen ? (
                            <Minus className="h-5 w-5" strokeWidth={1.6} />
                          ) : (
                            <Plus className="h-5 w-5" strokeWidth={1.6} />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-280 ease-out",
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-4 pl-8 sm:pl-9 max-w-[65ch] type-body text-ink-secondary">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Dedicated Bridge to /doi-tac (Keeps 100% research/financial data accessible without diluting family flow) */}
        <Reveal>
          <div className="rounded-[var(--radius-lg)] border border-line-strong bg-bg-subtle px-6 py-7 sm:px-9 sm:py-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-1.5 text-left">
                <p className="type-label font-semibold uppercase tracking-[0.12em] text-brand-primary">
                  Hồ sơ minh bạch — Dành cho Đối tác, Cố vấn & Nhà đầu tư
                </p>
                <h3 className="font-serif-editorial type-h3 text-ink-primary">
                  Xem trọn bộ Mô hình Tài chính 3 năm, KPI Lộ trình 6 tháng & Dữ
                  liệu Khảo sát chi tiết
                </h3>
                <p className="type-ui text-ink-secondary">
                  Toàn bộ số liệu học thuật, cơ cấu ngân sách thí điểm
                  3.000.000đ, điểm hòa vốn ~39 đơn/tháng và phân tích thị trường
                  được trình bày độc lập tại trang Đối tác.
                </p>
              </div>

              <div className="shrink-0">
                <Button variant="secondary" href="/doi-tac">
                  <span>Mở Hồ sơ Đối tác & Nhà đầu tư</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
