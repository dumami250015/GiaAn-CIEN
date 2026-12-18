"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";

export function Chapter01Hero() {
  const { setSurveyQrOpen, navigateToForm } = useProjectActions();

  return (
    <section
      id="top"
      className="bg-bg-canvas pt-12 pb-24 sm:pt-16 lg:pt-20 lg:pb-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Calm Left-Aligned Editorial Introduction */}
          <Reveal className="lg:col-span-6 text-left space-y-7">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
              Khoa Điều Dưỡng • ĐH Văn Lang — Dự án cộng đồng CIEN
            </p>

            <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.13] tracking-[-0.018em] text-ink-primary">
              Gìn giữ sự tự chủ của cha mẹ, ngay trong{" "}
              <span className="italic text-brand-primary">
                mái nhà quen thuộc.
              </span>
            </h1>

            <div className="max-w-[56ch] space-y-4 text-base sm:text-[17px] leading-[1.78] text-ink-secondary">
              <p>
                Gia An là dịch vụ tư vấn đánh giá môi trường sống và thiết kế lộ
                trình phòng ngừa té ngã tại nhà cho người cao tuổi (từ 60 tuổi
                trở lên), được kiểm duyệt chuyên môn 100% bởi cố vấn Điều dưỡng.
              </p>
              <p>
                Thay vì biến tổ ấm thành không gian mang dáng dấp bệnh viện hay
                để gia đình loay hoay không biết nên sửa sang từ đâu, chúng tôi
                chuyển hóa từng căn phòng thành{" "}
                <strong className="font-medium text-ink-primary">
                  Bản đồ an toàn theo thứ tự ưu tiên P1–P2–P3
                </strong>{" "}
                — hài hòa thẩm mỹ, minh bạch chi phí và tôn trọng thói quen sinh
                hoạt cả đời của ông bà.
              </p>
            </div>

            {/* 1 Primary CTA + 1 Subtle Text Link */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              <button
                type="button"
                onClick={() =>
                  navigateToForm(
                    "family",
                    "Đăng ký 15 hộ thí điểm miễn phí TP.HCM"
                  )
                }
                className="inline-flex items-center rounded-full bg-brand-accent px-7 py-3.5 text-sm sm:text-[15px] font-medium text-white transition-colors duration-300 hover:bg-brand-accent-hover cursor-pointer"
              >
                Đăng ký tư vấn & 15 suất thí điểm
              </button>

              <button
                type="button"
                onClick={() => setSurveyQrOpen(true)}
                className="inline-flex items-center gap-1.5 py-1 text-sm sm:text-[15px] font-medium text-ink-primary border-b border-ink-primary/40 transition-colors duration-200 hover:border-ink-primary cursor-pointer"
              >
                <span>Khảo sát 4 khu vực qua QR (3 phút)</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </Reveal>

          {/* Right Column: Unboxed Authentic Living Space Image */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <figure>
              <img
                src="/images/editorial/hero-vietnamese-home-safety.webp"
                alt="Không gian nhà Việt ấm cúng có thanh tay vịn tinh tế giúp người cao tuổi tự tin bước đi mỗi ngày"
                width={1344}
                height={756}
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
              <figcaption className="mt-3 text-xs sm:text-[13px] font-serif-editorial italic text-ink-muted">
                Điểm tựa an toàn được lồng ghép tự nhiên vào kiến trúc nhà phố
                Việt Nam, giữ trọn sự ấm cúng thường nhật.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
