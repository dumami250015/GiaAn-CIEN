"use client";

import React from "react";
import { WORKFLOW_STEPS } from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const SAFETY_STANDARDS = [
  {
    figure: "100%",
    label: "Giám sát chuyên môn Điều dưỡng",
    detail:
      "Mọi bản đồ và khuyến nghị P1–P3 đều do cố vấn chuyên môn rà soát, ký duyệt trước khi bàn giao.",
  },
  {
    figure: "≥ 90 cm",
    label: "Chuẩn thông thoáng trục di chuyển",
    detail:
      "Giải phóng vật cản, dây điện và thảm xô lệch trên hành lang từ phòng ngủ đến nhà vệ sinh.",
  },
  {
    figure: "7–14 ngày",
    label: "Chu kỳ gọi lại đồng hành thực tế",
    detail:
      "Theo dõi sát sau bàn giao để hỗ trợ căn chỉnh độ cao tay vịn và ghi nhận mức độ tự tin của ông bà.",
  },
  {
    figure: "4 cờ đỏ",
    label: "Ranh giới an toàn y khoa nghiêm ngặt",
    detail:
      "Chuyển khám chuyên khoa ngay nếu có chấn thương đầu, cơn ngất, yếu liệt vận động hoặc ngã tái diễn.",
  },
];

export function Chapter04ProcessAndStandards() {
  return (
    <section
      id="quy-trinh"
      className="bg-bg-sage-deep py-24 lg:py-32 text-bg-canvas"
    >
      <div className="editorial-container space-y-20">
        <SectionHeading
          dark
          eyebrow="Chương 04 — Quy trình đồng hành & Tiêu chuẩn an toàn"
          title="Bốn bước triển khai mạch lạc — từ khảo sát không gian sống đến đồng hành sau cải tạo."
          description="Quy trình của Gia An được chuẩn hóa để con cháu bận rộn có thể khởi tạo hồ sơ chỉ trong vài phút, nhưng đầu ra luôn đảm bảo độ chính xác lâm sàng và đi kèm sự theo dõi thực chất sau bàn giao."
        />

        {/* 4 Horizontal Steps with Large Light Serif Numerals (Zero Boxes, Zero Decorative Icons) */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {WORKFLOW_STEPS.map((step, idx) => (
            <Reveal key={step.stepNumber} delay={idx * 0.08}>
              <div className="border-t border-line-on-dark pt-7 space-y-4 text-left">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-serif-editorial text-4xl sm:text-5xl font-normal text-bg-canvas/45 tabular-nums">
                    {step.stepNumber}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-bg-canvas/55">
                    {step.durationBadge}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl font-normal text-bg-canvas">
                  {step.title}
                </h3>

                <p className="text-sm sm:text-[15px] leading-[1.78] text-bg-canvas/78">
                  {step.expandedDetail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Safety & Clinical Standards Strip */}
        <Reveal>
          <div className="border-t border-line-on-dark pt-12">
            <p className="mb-8 text-xs font-medium uppercase tracking-[0.18em] text-bg-canvas/50">
              Thông số & Cam kết chuẩn mực vận hành
            </p>
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
              {SAFETY_STANDARDS.map((item, idx) => (
                <div
                  key={item.label}
                  className={
                    idx < 3
                      ? "lg:border-r lg:border-line-on-dark lg:pr-8 lg:pl-8 first:lg:pl-0 space-y-2"
                      : "lg:pl-8 space-y-2"
                  }
                >
                  <p className="font-serif-editorial text-3xl font-normal text-bg-canvas tabular-nums">
                    {item.figure}
                  </p>
                  <h4 className="text-sm font-medium text-bg-canvas">
                    {item.label}
                  </h4>
                  <p className="text-[13.5px] leading-[1.7] text-bg-canvas/68">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
