"use client";

import React from "react";
import {
  PRIORITY_MEDICAL_DISCLAIMER,
  PRIORITY_SYSTEM_SPECS,
  SERVICE_PACKAGES,
  SOLUTION_POSITIONING,
} from "@/data/cien-project-data";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";
import { cn } from "@/lib/utils";

const PRIORITY_TONE = {
  P1: "text-p1-fg",
  P2: "text-p2-fg",
  P3: "text-p3-fg",
};

export function Chapter03SolutionAndDifference() {
  const { navigateToForm, setSurveyQrOpen } = useProjectActions();

  return (
    <section id="giai-phap" className="bg-bg-canvas py-24 lg:py-32">
      <div className="editorial-container">
        {/* Sticky Left (40%) + Scrolling Right (60%) — Zero Cards */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 40% (5 cols): Sticky Editorial Thesis */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7 text-left">
            <Reveal className="space-y-5">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Chương 03 — Giải pháp & Điểm khác biệt
              </p>

              <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.16] tracking-[-0.015em] text-ink-primary">
                An toàn chuẩn mực Điều dưỡng, nhưng giữ trọn thẩm mỹ của một mái
                ấm.
              </h2>

              <p className="max-w-[48ch] text-base sm:text-[17px] leading-[1.76] text-ink-secondary">
                Người cao tuổi cần điểm tựa vững chắc cho cơ thể, nhưng cũng cần
                sự tôn trọng dành cho không gian sống của mình. Gia An không đem
                các thiết bị y tế thô cứng áp đặt vào ngôi nhà, mà thiết kế một
                lộ trình can thiệp có chọn lọc, đúng cơ chế lão khoa và hài hòa
                với từng góc nội thất sẵn có.
              </p>

              <blockquote className="border-l border-brand-primary pl-5 py-1 font-serif-editorial text-lg sm:text-xl italic leading-[1.5] text-ink-primary">
                {SOLUTION_POSITIONING.statement}
              </blockquote>

              <div className="pt-2">
                <img
                  src="/images/editorial/vietnamese-house-4zones-cutaway.webp"
                  alt="Sơ đồ mặt cắt không gian 4 khu vực trọng yếu trong ngôi nhà phố Việt Nam"
                  width={1344}
                  height={756}
                  className="aspect-[16/10] w-full rounded-lg object-cover"
                />
                <p className="mt-2.5 text-xs font-serif-editorial italic text-ink-muted">
                  Bốn vùng không gian trọng tâm được khảo sát đồng bộ: Nhà tắm &
                  WC, Cầu thang, Bếp & Lối đi, Phòng ngủ.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right 60% (7 cols): 4 Deep Numbered Editorial Pillars Separated by 1px Hairlines */}
          <div className="lg:col-span-7 divide-y divide-line-hair border-t border-line-hair text-left">
            {/* Item 01 */}
            <Reveal className="py-10 first:pt-8">
              <div className="flex items-baseline gap-5">
                <span className="font-serif-editorial text-2xl sm:text-3xl font-normal text-ink-muted tabular-nums">
                  01
                </span>
                <div className="space-y-3.5">
                  <h3 className="font-serif-editorial text-2xl sm:text-[1.65rem] font-normal leading-snug text-ink-primary">
                    Kết hợp tầm soát nguy cơ lão khoa CDC STEADI với khảo sát
                    vật lý từng phòng
                  </h3>
                  <p className="max-w-[60ch] text-[15.5px] sm:text-base leading-[1.78] text-ink-secondary">
                    Một chiếc cầu thang hay bồn cầu không thể được đánh giá rời
                    rạc khỏi người sử dụng nó. Gia An đối chiếu hiện trạng 4 khu
                    vực trong nhà cùng bộ 3 câu hỏi sàng lọc chuẩn CDC STEADI
                    (tiền sử té ngã trong 12 tháng, cảm giác đi đứng chệnh
                    choạng và nỗi lo sợ bị ngã) để cá thể hóa khuyến nghị theo
                    đúng tầm vóc, thị lực và thói quen sinh hoạt ban đêm của
                    từng ông bà.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Item 02: P1 - P2 - P3 Priority Architecture */}
            <Reveal className="py-10">
              <div className="flex items-baseline gap-5">
                <span className="font-serif-editorial text-2xl sm:text-3xl font-normal text-ink-muted tabular-nums">
                  02
                </span>
                <div className="w-full space-y-5">
                  <div className="space-y-3.5">
                    <h3 className="font-serif-editorial text-2xl sm:text-[1.65rem] font-normal leading-snug text-ink-primary">
                      Bản đồ an toàn theo phòng & Thứ tự ưu tiên P1 – P2 – P3 rõ
                      ràng
                    </h3>
                    <p className="max-w-[60ch] text-[15.5px] sm:text-base leading-[1.78] text-ink-secondary">
                      Lý do lớn nhất khiến các gia đình trì hoãn việc bảo vệ cha
                      mẹ là cảm giác choáng ngợp khi nhìn vào danh sách hàng
                      chục thứ cần sửa. Hồ sơ bàn giao của Gia An chia nhỏ kế
                      hoạch thành 3 nấc thời gian rành mạch, chỉ rõ vị trí từng
                      phòng, người phụ trách trong nhà và dự trù kinh phí:
                    </p>
                  </div>

                  {/* Clean Hairline Specification List for P1 - P2 - P3 (Zero Boxed Cards) */}
                  <div className="divide-y divide-line-hair border-y border-line-hair">
                    {PRIORITY_SYSTEM_SPECS.map((spec) => (
                      <div key={spec.code} className="py-5 space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4
                            className={cn(
                              "font-serif-editorial text-lg sm:text-xl font-medium",
                              PRIORITY_TONE[spec.code]
                            )}
                          >
                            {spec.title}
                          </h4>
                          <span className="text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                            {spec.badgeText}
                          </span>
                        </div>
                        <p className="text-[15px] leading-[1.72] text-ink-secondary">
                          {spec.expandedObjective}
                        </p>
                        <div className="pt-1 space-y-1 text-sm text-ink-primary">
                          {spec.concreteChecklist.map((task) => (
                            <p
                              key={task.task}
                              className="flex flex-wrap items-baseline justify-between gap-2"
                            >
                              <span>
                                —{" "}
                                <em className="not-italic text-ink-muted">
                                  [{task.room}]
                                </em>{" "}
                                {task.task}
                              </span>
                              <span className="tabular-nums text-xs font-medium text-ink-muted">
                                {task.estimatedBudget}
                              </span>
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs leading-relaxed text-ink-muted">
                    * Lưu ý chuyên môn: {PRIORITY_MEDICAL_DISCLAIMER}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Item 03: Non-Hospital Interior Aesthetics */}
            <Reveal className="py-10">
              <div className="flex items-baseline gap-5">
                <span className="font-serif-editorial text-2xl sm:text-3xl font-normal text-ink-muted tabular-nums">
                  03
                </span>
                <div className="space-y-3.5">
                  <h3 className="font-serif-editorial text-2xl sm:text-[1.65rem] font-normal leading-snug text-ink-primary">
                    Can thiệp tinh tế, không biến phòng ở thành không gian bệnh
                    viện
                  </h3>
                  <p className="max-w-[60ch] text-[15.5px] sm:text-base leading-[1.78] text-ink-secondary">
                    Mọi chi tiết kỹ thuật đều được chọn lọc để hòa vào ngôn ngữ
                    nội thất gia đình: thanh tay vịn bề mặt nhám mờ ấm áp thay
                    vì ống thép lạnh lẽo, dải đèn cảm ứng ánh vàng dịu dẫn lối
                    từ chân giường ra nhà vệ sinh lúc 2 giờ sáng mà không gây
                    chói lóa giấc ngủ, và giải pháp đi nẹp dây điện, nẹp mũi bậc
                    thang gọn gàng giúp ông bà đón nhận sự thay đổi một cách tự
                    nhiên nhất.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Item 04: Clinical Neutrality & Transparent 3 Service Tiers */}
            <Reveal className="py-10 last:pb-0">
              <div className="flex items-baseline gap-5">
                <span className="font-serif-editorial text-2xl sm:text-3xl font-normal text-ink-muted tabular-nums">
                  04
                </span>
                <div className="w-full space-y-5">
                  <div className="space-y-3.5">
                    <h3 className="font-serif-editorial text-2xl sm:text-[1.65rem] font-normal leading-snug text-ink-primary">
                      Tư vấn Điều dưỡng độc lập & 3 gói tiếp cận minh bạch từ
                      99.000đ
                    </h3>
                    <p className="max-w-[60ch] text-[15.5px] sm:text-base leading-[1.78] text-ink-secondary">
                      Gia An đứng độc lập hoàn toàn với các cửa hàng bán thiết
                      bị để không xảy ra xung đột lợi ích tư vấn quá mức cần
                      thiết. Cấu trúc 3 gói dịch vụ được xây dựng trực tiếp từ
                      khảo sát khả năng chi trả của các hộ gia đình Việt:
                    </p>
                  </div>

                  {/* Seamless Hairline Pricing Schedule (Zero Cards) */}
                  <div className="divide-y divide-line-hair border-y border-line-hair">
                    {SERVICE_PACKAGES.map((pkg) => (
                      <div key={pkg.id} className="py-5 space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <div className="flex flex-wrap items-baseline gap-3">
                            <h4 className="font-serif-editorial text-xl font-normal text-ink-primary">
                              {pkg.name}
                            </h4>
                            {pkg.isFlagship && (
                              <span className="text-xs font-medium uppercase tracking-[0.14em] text-brand-accent">
                                • Gói chủ lực khuyên dùng
                              </span>
                            )}
                            {pkg.isExperimental && (
                              <span className="text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                                • Triển khai khi đủ pháp lý
                              </span>
                            )}
                          </div>
                          <div className="tabular-nums">
                            <span className="font-serif-editorial text-2xl font-normal text-brand-primary">
                              {pkg.priceFormatted}
                            </span>
                            <span className="ml-1 text-xs text-ink-muted">
                              {pkg.unitLabel}
                            </span>
                          </div>
                        </div>

                        <p className="text-[15px] leading-[1.7] text-ink-secondary">
                          {pkg.features.join(" ")}
                        </p>

                        {pkg.legalNote && (
                          <p className="text-xs leading-relaxed text-ink-muted">
                            * {pkg.legalNote}
                          </p>
                        )}

                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              if (pkg.id === "basic-99k") {
                                setSurveyQrOpen(true);
                              } else {
                                navigateToForm(
                                  "family",
                                  `${pkg.name} (${pkg.priceFormatted})`
                                );
                              }
                            }}
                            className="text-sm font-medium text-brand-primary underline underline-offset-4 transition-colors hover:text-brand-accent cursor-pointer"
                          >
                            {pkg.id === "basic-99k"
                              ? "Trải nghiệm biểu mẫu khảo sát QR"
                              : `Đăng ký tư vấn ${pkg.name}`}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
