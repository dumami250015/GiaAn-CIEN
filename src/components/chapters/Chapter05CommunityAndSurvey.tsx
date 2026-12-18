"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  BARRIERS_TO_IMPROVEMENT,
  CUSTOMER_ROLES,
  FAMILY_DIY_EFFORTS,
  INITIAL_DEMAND_SURVEY,
  PILOT_PLAN_HCMC,
  SITE_CONFIG,
  SURVEY_SAMPLE_FOOTNOTE,
} from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";

export function Chapter05CommunityAndSurvey() {
  const { navigateToForm } = useProjectActions();

  return (
    <section id="cong-dong" className="bg-bg-sand py-24 lg:py-32">
      <div className="editorial-container space-y-16 lg:space-y-20">
        <SectionHeading
          eyebrow="Chương 05 — Thực tế cộng đồng & Khảo sát thực địa"
          title="Lắng nghe từ những căn nhà phố nhiều thế hệ tại TP. Hồ Chí Minh."
          description="Trước khi xây dựng hệ thống P1–P2–P3, nhóm sinh viên Điều dưỡng CIEN đã khảo sát trực tiếp các hộ gia đình có người cao tuổi để tìm hiểu vì sao nỗi lo té ngã luôn thường trực nhưng việc cải tạo nhà cửa lại dễ bị bỏ dở."
        />

        {/* Editorial Split: Left Documentary Photo & Family Story | Right Empirical Findings & Pilot/Survey Participation */}
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column (6 cols): Real Urban Context, DIY vs Barriers & 3 Family Roles */}
          <Reveal className="lg:col-span-6 space-y-10 text-left">
            <figure className="space-y-3">
              <img
                src="/images/editorial/hcmc-neighborhood-pilot.webp"
                alt="Khu dân cư nhà phố TP. Hồ Chí Minh nơi nhóm CIEN triển khai khảo sát và thí điểm 15 hộ gia đình"
                width={1344}
                height={756}
                className="aspect-[16/10] w-full rounded-lg object-cover"
              />
              <figcaption className="text-xs font-serif-editorial italic text-ink-muted">
                Địa bàn triển khai khởi đầu tại các phường dân cư lân cận Trường
                Đại học Văn Lang, TP. Hồ Chí Minh.
              </figcaption>
            </figure>

            <div className="space-y-4">
              <h3 className="font-serif-editorial text-2xl sm:text-[1.65rem] font-normal leading-snug text-ink-primary">
                Gia đình Việt không thờ ơ — họ chỉ thiếu một người dẫn đường có
                chuyên môn
              </h3>
              <p className="text-[15.5px] leading-[1.78] text-ink-secondary">
                Kết quả khảo sát cho thấy{" "}
                <strong className="font-medium text-ink-primary">
                  {FAMILY_DIY_EFFORTS[0].percentFormatted}
                </strong>{" "}
                hộ đã tự dọn gọn dây điện,{" "}
                <strong className="font-medium text-ink-primary">
                  {FAMILY_DIY_EFFORTS[1].percentFormatted}
                </strong>{" "}
                đã thử gắn đèn cảm ứng hoặc tay vịn đơn lẻ (chỉ{" "}
                {FAMILY_DIY_EFFORTS[3].percentFormatted} chưa can thiệp gì). Thế
                nhưng kế hoạch bảo vệ cha mẹ thường dừng lại nửa chừng vì{" "}
                <strong className="font-medium text-p1-fg">
                  {BARRIERS_TO_IMPROVEMENT[0].percentFormatted} không biết nên
                  sửa hạng mục nào trước
                </strong>
                , bên cạnh tâm lý chủ quan (
                {BARRIERS_TO_IMPROVEMENT[1].percentFormatted}) hoặc sự e ngại
                thay đổi từ chính người cao tuổi (
                {BARRIERS_TO_IMPROVEMENT[2].percentFormatted}).
              </p>
            </div>

            {/* 3 Family Decision Roles — Pure Hairline List */}
            <div className="space-y-4 border-t border-line-hair pt-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Ba thế hệ cùng đồng thuận trong một quyết định
              </p>
              <div className="divide-y divide-line-hair">
                {CUSTOMER_ROLES.map((role) => (
                  <div key={role.step} className="py-4 first:pt-2 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-serif-editorial text-lg font-normal text-ink-primary">
                        {role.roleTitle}
                      </h4>
                      <span className="font-serif-editorial text-lg text-brand-primary tabular-nums">
                        {role.metricBadge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm sm:text-[14.5px] leading-[1.72] text-ink-secondary">
                      {role.expandedPersona}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column (6 cols): Empirical Survey Ledger + 15-Household Pilot & Inline QR Access */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-10 text-left">
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Ghi nhận khảo sát nhu cầu ban đầu (N = 16)
              </p>

              <div className="divide-y divide-line-hair border-y border-line-hair">
                {INITIAL_DEMAND_SURVEY.map((item, idx) => (
                  <div key={item.id} className="py-4.5 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif-editorial text-sm italic text-ink-muted tabular-nums">
                          0{idx + 1}
                        </span>
                        <h4 className="text-[15.5px] font-medium text-ink-primary">
                          {item.label}
                        </h4>
                      </div>
                      <span className="shrink-0 font-serif-editorial text-2xl font-normal text-brand-primary tabular-nums">
                        {item.percentFormatted}
                      </span>
                    </div>
                    <p className="pl-7 text-sm leading-[1.7] text-ink-secondary">
                      {item.expandedInsight}{" "}
                      <span className="text-xs text-ink-muted">
                        ({item.ratioNote})
                      </span>
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs italic text-ink-muted">
                * {SURVEY_SAMPLE_FOOTNOTE}
              </p>
            </div>

            {/* 15-Household HCMC Free Pilot & Integrated Survey Station (Zero Card Borders) */}
            <div className="space-y-6 border-t border-line-strong pt-8">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-accent">
                  Chương trình thí điểm cộng đồng tại TP.HCM
                </p>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal leading-snug text-ink-primary">
                  Mời 15 hộ gia đình tham gia đánh giá & nhận Bản đồ P1–P2–P3
                  hoàn toàn miễn phí
                </h3>
                <p className="text-[15px] leading-[1.76] text-ink-secondary">
                  Triển khai tại{" "}
                  <strong className="font-medium text-ink-primary">
                    {PILOT_PLAN_HCMC.badges[1].value}
                  </strong>{" "}
                  gần Trường Đại học Văn Lang cho các gia đình có người thân từ
                  60 tuổi trở lên sinh hoạt tại nhà. 100% hộ tham gia có văn bản
                  đồng thuận bảo mật, nhận hồ sơ đã qua cố vấn Điều dưỡng duyệt
                  và được gọi lại đồng hành sau 7–14 ngày.
                </p>
              </div>

              {/* Clean Flat QR & Participation Row */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-2">
                <img
                  src="/images/original/cien-survey-qr.jpg"
                  alt="Mã QR biểu mẫu khảo sát 4 khu vực sống của dự án Gia An"
                  width={120}
                  height={120}
                  className="h-28 w-28 shrink-0 bg-bg-elevated p-2 object-contain"
                />

                <div className="space-y-3">
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    Quét mã QR bên cạnh hoặc bấm trực tiếp để gửi hiện trạng 4
                    khu vực trong nhà của bạn (khoảng 3 phút):
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                      href={SITE_CONFIG.surveyFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-5 py-2.5 text-sm font-medium text-bg-canvas transition-colors hover:bg-brand-primary-hover"
                    >
                      <span>Mở biểu mẫu khảo sát ngay</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        navigateToForm(
                          "family",
                          "Đăng ký 15 hộ thí điểm miễn phí TP.HCM"
                        )
                      }
                      className="text-sm font-medium text-ink-primary underline underline-offset-4 transition-colors hover:text-brand-accent cursor-pointer"
                    >
                      Đăng ký suất thí điểm 15 hộ
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
