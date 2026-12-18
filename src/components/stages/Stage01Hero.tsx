"use client";

import React from "react";
import { ArrowDown } from "lucide-react";
import { HERO_QUICK_PROOFS, SITE_CONFIG } from "@/data/cien-project-data";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";

export function Stage01Hero() {
  const { scrollToPilotForm } = useProjectActions();
  return (
    <section
      id="top"
      className="bg-bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (7 cols): Clear Benefit Headline + Single Primary CTA */}
          <Reveal className="hero-copy lg:col-span-7 space-y-6 text-left">
            <p className="type-label font-medium uppercase tracking-[0.14em] text-brand-primary">
              {SITE_CONFIG.teamAttribution}
            </p>

            <h1 className="font-serif-editorial type-display text-ink-primary">
              Giữ trọn sự tự chủ của cha mẹ, ngay trong{" "}
              <span className="italic text-brand-primary">
                mái nhà quen thuộc.
              </span>
            </h1>

            <p className="max-w-[60ch] type-body text-ink-secondary">
              Gia An khảo sát 4 khu vực sinh hoạt trong nhà phố TP.HCM và lập{" "}
              <strong className="font-medium text-ink-primary">
                Bản đồ an toàn theo thứ tự ưu tiên P1–P2–P3
              </strong>{" "}
              — giúp gia đình gỡ bỏ sớm bẫy trượt ngã cho người thân 60+ mà vẫn
              giữ nguyên vẻ ấm cúng của tổ ấm.
            </p>

            {/* 1 Primary CTA + 1 Plain Text Link */}
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-1">
              <Button
                variant="primary"
                onClick={() => scrollToPilotForm()}
                className="px-7 py-3.5"
              >
                {SITE_CONFIG.primaryCtaLabel}
              </Button>

              <Button variant="ghost" href="#khu-vuc-nguy-co">
                <span>Xem 4 khu vực nguy cơ trong nhà</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
              </Button>
            </div>

            {/* Fast Proof Strip — Hairline Columns, Zero Boxed Cards */}
            <div className="pt-4">
              <div className="grid grid-cols-1 gap-5 border-t border-line-hair pt-6 sm:grid-cols-3 sm:gap-0">
                {HERO_QUICK_PROOFS.map((item, idx) => (
                  <div
                    key={item.figure}
                    className={
                      idx < 2
                        ? "sm:border-r sm:border-line-hair sm:pr-5 first:sm:pl-0 sm:pl-5"
                        : "sm:pl-5"
                    }
                  >
                    <p className="text-[1.375rem] font-semibold tracking-tight text-ink-primary tabular-nums">
                      {item.figure}
                    </p>
                    <p className="mt-0.5 type-ui font-medium text-ink-primary">
                      {item.label}
                    </p>
                    <p className="mt-0.5 type-label text-ink-muted">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5">
            <figure className="hero-figure">
              <div className="hero-image-frame overflow-hidden rounded-[var(--radius-lg)] border border-line-hair bg-bg-sand">
                <img
                  src="/images/editorial/hero-vietnamese-home-safety.webp"
                  alt="Người mẹ lớn tuổi tự tin bước đi bên thanh vịn gỗ ấm áp trong ngôi nhà phố sáng thoáng cùng con gái"
                  width={1344}
                  height={756}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 type-label text-ink-muted">
                <span>
                  Điểm tựa an toàn hòa vào nội thất nhà Việt, không mang dáng
                  dấp bệnh viện.
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
