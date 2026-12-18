"use client";

import React, { useState } from "react";
import {
  HOME_RISK_ZONES,
  SCIENTIFIC_CITATION,
  URBAN_SURVEY_AGE_NOTE,
  VALUE_PILLARS,
} from "@/data/cien-project-data";
import {
  AnimatedCounter,
  Reveal,
  SectionHeading,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function Chapter02RealityAndMeaning() {
  const [selectedSlug, setSelectedSlug] = useState(HOME_RISK_ZONES[0].slug);
  const activeZone =
    HOME_RISK_ZONES.find((z) => z.slug === selectedSlug) || HOME_RISK_ZONES[0];

  return (
    <section id="thuc-trang" className="bg-bg-sand py-24 lg:py-32">
      <div className="editorial-container">
        <SectionHeading
          eyebrow="Chương 02 — Thực trạng không gian sống & Ý nghĩa dự án"
          title="Phần lớn cú ngã tuổi già không xảy ra ngoài đường phố, mà ngay trên nền gạch quen thuộc trong nhà."
          description="Bằng chứng dịch tễ học tại Việt Nam cùng khảo sát thực địa đô thị của nhóm CIEN chỉ ra một thực tế ít được gọi tên: những rủi ro vật lý rất nhỏ trong nhà phố kết hợp với tâm lý ngại làm phiền con cái đang âm thầm đe dọa sự tự chủ của người cao tuổi mỗi ngày."
        />

        {/* Tier 1: Pure Typographic Stat Strip (3 Core Figures, Fine Vertical Hairlines, Zero Boxes) */}
        <Reveal className="mt-14 lg:mt-16">
          <div className="grid grid-cols-1 gap-10 border-y border-line-hair py-10 md:grid-cols-3 md:gap-0">
            <div className="md:border-r md:border-line-hair md:pr-10 space-y-3">
              <p className="font-serif-editorial text-5xl sm:text-6xl font-normal tracking-tight text-ink-primary">
                <AnimatedCounter target={69.6} decimals={1} suffix="%" />
              </p>
              <h3 className="text-base sm:text-[17px] font-medium text-ink-primary">
                Ca té ngã xảy ra ngay tại nhà
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.72] text-ink-secondary">
                Nghiên cứu trên 539 người cao tuổi tại Bệnh viện Lão khoa Trung
                ương ghi nhận{" "}
                <strong className="font-medium text-ink-primary">
                  23,7% (128/539 người)
                </strong>{" "}
                từng ngã trong vòng 12 tháng, và gần 7 trên 10 tai nạn diễn ra
                ngay trong không gian sinh hoạt gia đình.
              </p>
            </div>

            <div className="md:border-r md:border-line-hair md:px-10 space-y-3">
              <p className="font-serif-editorial text-5xl sm:text-6xl font-normal tracking-tight text-ink-primary">
                <AnimatedCounter target={51.6} decimals={1} suffix="%" />
              </p>
              <h3 className="text-base sm:text-[17px] font-medium text-ink-primary">
                Bắt nguồn trực tiếp từ sàn trơn trượt
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.72] text-ink-secondary">
                Hơn một nửa số ca xuất phát từ mặt sàn ướt, thiếu ma sát hoặc
                thiếu điểm bám — càng rủi ro hơn khi{" "}
                <strong className="font-medium text-ink-primary">
                  50,0% (8/16 hộ)
                </strong>{" "}
                có ông bà ở nhà một mình ban ngày trong nhà phố nhiều tầng{" "}
                <strong className="font-medium text-ink-primary">
                  (43,8%)
                </strong>
                .
              </p>
            </div>

            <div className="md:pl-10 space-y-3">
              <p className="font-serif-editorial text-5xl sm:text-6xl font-normal tracking-tight text-brand-primary">
                <AnimatedCounter
                  target={26}
                  decimals={0}
                  prefix="−"
                  suffix="%"
                />
              </p>
              <h3 className="text-base sm:text-[17px] font-medium text-ink-primary">
                Giảm tần suất ngã khi cải thiện không gian
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.72] text-ink-secondary">
                Tổng quan hệ thống Cochrane (Clemson et al., 2023) khẳng định
                việc đánh giá bài bản và loại bỏ đúng mối nguy vật lý trong nhà
                giúp cắt giảm tới 26% số lần té ngã ở người lớn tuổi.
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-ink-muted">
            {SCIENTIFIC_CITATION} • {URBAN_SURVEY_AGE_NOTE}
          </p>
        </Reveal>

        {/* Tier 2: Two-Column Left-Aligned Deep Analysis (Everyday Risks & Humanistic Meaning) */}
        <div className="mt-20 lg:mt-24 grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column (7 cols): Concrete Everyday Hazards & Elder Psychology */}
          <Reveal className="lg:col-span-7 space-y-7 text-left">
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Bốn điểm nguy cơ đời thường & Tâm lý tuổi già
              </p>
              <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal leading-[1.24] text-ink-primary">
                Những chi tiết nhỏ trong sinh hoạt hằng ngày và sự im lặng vì sợ
                làm phiền con cháu
              </h3>
              <p className="max-w-[62ch] text-[15.5px] sm:text-base leading-[1.78] text-ink-secondary">
                Khi bước qua tuổi 60, khả năng điều tiết ánh sáng của mắt, cảm
                nhận chiều sâu bậc thềm và phản xạ cổ chân đều chậm lại tự
                nhiên. Thế nhưng rất nhiều ông bà từng choáng váng phải vịn vội
                vào cánh cửa nhà vệ sinh hay bước hụt tấm thảm bếp vẫn chọn cách
                giấu con cái — vì sợ con lo lắng, sợ bị hạn chế đi lại, hoặc sợ
                cảm giác mình trở thành gánh nặng.
              </p>
            </div>

            {/* Editorial Hairline List for 4 Domestic Risk Zones (Interactive Text Selection, 0 Cards) */}
            <div className="divide-y divide-line-hair border-y border-line-hair">
              {HOME_RISK_ZONES.map((zone) => {
                const isActive = zone.slug === activeZone.slug;
                return (
                  <div key={zone.slug} className="py-6">
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(zone.slug)}
                      className="flex w-full flex-wrap items-baseline justify-between gap-3 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif-editorial text-lg italic text-ink-muted tabular-nums">
                          {zone.order}
                        </span>
                        <h4
                          className={cn(
                            "font-serif-editorial text-xl sm:text-2xl font-normal transition-colors",
                            isActive
                              ? "text-brand-primary"
                              : "text-ink-primary group-hover:text-brand-primary"
                          )}
                        >
                          {zone.name}
                        </h4>
                      </div>

                      <span className="text-xs font-medium uppercase tracking-[0.14em] text-brand-accent tabular-nums">
                        {zone.concernLabel} • Ưu tiên {zone.recommendedPriority}
                      </span>
                    </button>

                    <p className="mt-3 pl-8 sm:pl-9 max-w-[60ch] text-[15px] leading-[1.75] text-ink-secondary">
                      {zone.clinicalExplanation}
                    </p>

                    <p className="mt-2.5 pl-8 sm:pl-9 max-w-[60ch] text-sm leading-[1.7] text-ink-primary">
                      <span className="font-medium text-brand-primary">
                        Hướng xử lý tinh tế:
                      </span>{" "}
                      {zone.sampleInterventions.join("; ")}.
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Right Column (5 cols): Active Living Space Photograph + 3 Humanistic Pillars */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-12 text-left">
            <figure className="space-y-3">
              <img
                src={activeZone.imageSrc}
                alt={`Không gian ${activeZone.name} được cải thiện an toàn tinh tế theo chuẩn Gia An`}
                width={1000}
                height={750}
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
              <figcaption className="flex items-baseline justify-between gap-4 border-b border-line-hair pb-3 text-xs text-ink-muted">
                <span className="font-serif-editorial italic text-sm text-ink-secondary">
                  Minh họa thực tế: {activeZone.name} sau khi can thiệp thẩm mỹ
                </span>
                <span className="shrink-0 uppercase tracking-wider">
                  Bấm tên phòng để đổi góc nhìn
                </span>
              </figcaption>
            </figure>

            {/* 3 Core Meanings of GIA AN — Pure Typography & Numerals */}
            <div className="space-y-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Ý nghĩa cốt lõi của Gia An
              </p>

              <div className="space-y-7">
                {VALUE_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.id}
                    className="border-t border-line-hair pt-5 space-y-2"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif-editorial text-sm italic text-ink-muted tabular-nums">
                        0{idx + 1}
                      </span>
                      <h4 className="font-serif-editorial text-xl font-normal text-ink-primary">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="pl-7 text-[15px] leading-[1.75] text-ink-secondary">
                      {pillar.expandedDescription}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
