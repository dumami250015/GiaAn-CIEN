"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { EDITORIAL_FAQ_ITEMS } from "@/data/cien-project-data";
import { CALM_EASE, Reveal } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";

export function Chapter06Faq() {
  const [openId, setOpenId] = useState<string | null>(
    EDITORIAL_FAQ_ITEMS[0]?.id ?? null
  );
  const { navigateToForm } = useProjectActions();

  return (
    <section id="hoi-dap" className="bg-bg-canvas py-24 lg:py-32">
      <div className="editorial-container">
        {/* Asymmetric 2-Column Layout: Left 35% Sticky + Right 65% Hairline Accordion */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 35% (4 cols) */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-5 text-left">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
              Chương 06 — Câu hỏi thường gặp
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal leading-[1.18] tracking-[-0.015em] text-ink-primary">
              Những điều gia đình thường trăn trở trước khi cải tạo tổ ấm.
            </h2>
            <p className="text-[15.5px] leading-[1.75] text-ink-secondary">
              Mỗi ngôi nhà phố và mỗi ông bà đều có câu chuyện sinh hoạt riêng.
              Nếu cần trao đổi trực tiếp về trường hợp cụ thể của gia đình mình,
              bạn luôn có thể gửi lời nhắn cho nhóm Điều dưỡng CIEN.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  navigateToForm(
                    "family",
                    "Đăng ký 15 hộ thí điểm miễn phí TP.HCM"
                  )
                }
                className="text-sm font-medium text-brand-primary underline underline-offset-4 transition-colors hover:text-brand-accent cursor-pointer"
              >
                Gửi câu hỏi hoặc yêu cầu tư vấn riêng →
              </button>
            </div>
          </Reveal>

          {/* Right 65% (8 cols): Minimalist Hairline Accordion (Only border-b, Open #1 by default) */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="divide-y divide-line-hair border-y border-line-hair">
              {EDITORIAL_FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenId((prev) => (prev === item.id ? null : item.id))
                      }
                      className="flex w-full items-start justify-between gap-6 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-5">
                        <span className="font-serif-editorial text-sm italic text-ink-muted tabular-nums">
                          {item.number}
                        </span>
                        <h3 className="font-serif-editorial text-xl sm:text-[1.35rem] font-normal leading-[1.36] text-ink-primary transition-colors group-hover:text-brand-primary">
                          {item.question}
                        </h3>
                      </div>

                      <span className="mt-1 shrink-0 text-ink-muted transition-colors group-hover:text-ink-primary">
                        {isOpen ? (
                          <Minus className="h-5 w-5" strokeWidth={1.5} />
                        ) : (
                          <Plus className="h-5 w-5" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: CALM_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 pl-8 sm:pl-10 max-w-[64ch] text-[15.5px] leading-[1.78] text-ink-secondary">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
