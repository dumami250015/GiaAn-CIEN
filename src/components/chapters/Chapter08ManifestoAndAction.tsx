"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, "Vui lòng nhập họ và tên (tối thiểu 2 ký tự)."),
  phoneOrZalo: z
    .string()
    .min(9, "Vui lòng nhập số điện thoại / Zalo hợp lệ để nhóm liên hệ."),
  districtOrOrg: z
    .string()
    .min(2, "Vui lòng nhập Quận/Phường tại TP.HCM hoặc Tên đơn vị."),
  interestOption: z.string().min(2, "Vui lòng chọn nội dung quan tâm."),
  consentChecked: z.boolean().refine((val) => val === true, {
    message:
      "Vui lòng xác nhận đồng thuận cung cấp thông tin theo Nghị định 13/2023/NĐ-CP.",
  }),
  note: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Chapter08ManifestoAndAction() {
  const { activeFormTab, selectedInterest, navigateToForm } =
    useProjectActions();
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      phoneOrZalo: "",
      districtOrOrg: "",
      interestOption: selectedInterest,
      consentChecked: true,
      note: "",
    },
  });

  useEffect(() => {
    setValue("interestOption", selectedInterest);
  }, [selectedInterest, setValue]);

  const onSubmit = (values: ContactFormValues) => {
    setSubmittedData(values);
  };

  return (
    <section
      id="dang-ky-dong-hanh"
      className="scroll-mt-20 bg-bg-canvas py-24 lg:py-32"
    >
      <div className="editorial-container space-y-20 lg:space-y-24">
        {/* Part 1: Large Typographic Closing Manifesto + Generations Photograph */}
        <div className="grid grid-cols-1 items-center gap-12 border-b border-line-hair pb-16 lg:grid-cols-12 lg:gap-16 lg:pb-20">
          <Reveal className="lg:col-span-7 space-y-6 text-left">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
              Chương 08 — Lời kết & Đồng hành
            </p>

            <blockquote className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.65rem] italic font-normal leading-[1.26] tracking-[-0.012em] text-ink-primary">
              {SITE_CONFIG.manifestoQuote}
            </blockquote>

            <p className="max-w-[56ch] text-base sm:text-[17px] leading-[1.78] text-ink-secondary">
              {SITE_CONFIG.manifestoProse} Từ giảng đường Khoa Điều Dưỡng –
              Trường Đại học Văn Lang, nhóm CIEN mong được cùng bạn giữ cho mỗi
              bước đi của ông bà trong ngôi nhà thân thương luôn an lành, tự chủ
              và không còn nỗi lo thầm lặng.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <img
              src="/images/editorial/manifesto-generations-hands.webp"
              alt="Bàn tay người trẻ nắm lấy bàn tay ấm áp của ông bà trong ngôi nhà bình an"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
          </Reveal>
        </div>

        {/* Part 2: Open Two-Stream Action Form (Zero Card Wrappers, Editorial Underline Inputs) */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Clear Explanation of the 2 Streams */}
          <Reveal className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Hai luồng kết nối trực tiếp
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal leading-[1.18] text-ink-primary">
                Bắt đầu cuộc trò chuyện cùng nhóm Điều dưỡng CIEN.
              </h2>
            </div>

            <div className="divide-y divide-line-hair border-y border-line-hair">
              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null);
                  navigateToForm(
                    "family",
                    "Đăng ký 15 hộ thí điểm miễn phí TP.HCM"
                  );
                }}
                className="w-full py-5 text-left cursor-pointer group"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className={cn(
                      "font-serif-editorial text-xl transition-colors",
                      activeFormTab === "family"
                        ? "text-brand-primary font-medium"
                        : "text-ink-primary group-hover:text-brand-primary"
                    )}
                  >
                    01. Dành cho Gia đình cần tư vấn
                  </span>
                  {activeFormTab === "family" && (
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-brand-accent">
                      Đang chọn
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-[1.7] text-ink-secondary">
                  Đăng ký tham gia 15 hộ thí điểm miễn phí tại TP.HCM hoặc nhận
                  tư vấn gói Bản đồ an toàn P1–P2–P3 cho cha mẹ, ông bà.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null);
                  navigateToForm("partner", "Quỹ ươm tạo");
                }}
                className="w-full py-5 text-left cursor-pointer group"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className={cn(
                      "font-serif-editorial text-xl transition-colors",
                      activeFormTab === "partner"
                        ? "text-brand-primary font-medium"
                        : "text-ink-primary group-hover:text-brand-primary"
                    )}
                  >
                    02. Dành cho Đối tác & Nhà đầu tư
                  </span>
                  {activeFormTab === "partner" && (
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-brand-accent">
                      Đang chọn
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-[1.7] text-ink-secondary">
                  Kết nối quỹ ươm tạo, cố vấn chuyên môn Điều dưỡng, đơn vị cung
                  ứng thiết bị – thi công minh bạch hoặc đối tác đánh giá B2B.
                </p>
              </button>
            </div>
          </Reveal>

          {/* Right Column: Seamless Editorial Form */}
          <Reveal delay={0.08} className="lg:col-span-7 text-left">
            {/* Stream Switcher Underline Bar */}
            <div className="flex gap-8 border-b border-line-hair mb-8">
              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null);
                  navigateToForm(
                    "family",
                    "Đăng ký 15 hộ thí điểm miễn phí TP.HCM"
                  );
                }}
                className={cn(
                  "pb-3.5 text-sm sm:text-base transition-colors cursor-pointer",
                  activeFormTab === "family"
                    ? "font-medium text-ink-primary border-b-2 border-brand-primary -mb-px"
                    : "text-ink-muted hover:text-ink-primary"
                )}
              >
                Gia đình đăng ký tư vấn
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmittedData(null);
                  navigateToForm("partner", "Quỹ ươm tạo");
                }}
                className={cn(
                  "pb-3.5 text-sm sm:text-base transition-colors cursor-pointer",
                  activeFormTab === "partner"
                    ? "font-medium text-ink-primary border-b-2 border-brand-primary -mb-px"
                    : "text-ink-muted hover:text-ink-primary"
                )}
              >
                Đối tác • Cố vấn • Nhà đầu tư
              </button>
            </div>

            {submittedData ? (
              <div className="border-y border-line-strong py-8 space-y-4">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-primary">
                  Đã tiếp nhận thông tin
                </p>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-ink-primary">
                  Trân trọng cảm ơn {submittedData.fullName}.
                </h3>
                <p className="max-w-[56ch] text-[15.5px] leading-[1.76] text-ink-secondary">
                  Nhóm <strong className="font-medium text-ink-primary">CIEN (Khoa Điều Dưỡng – ĐH Văn Lang)</strong>{" "}
                  đã ghi nhận nội dung{" "}
                  <strong className="font-medium text-ink-primary">
                    “{submittedData.interestOption}”
                  </strong>{" "}
                  và sẽ liên hệ qua Zalo / số điện thoại{" "}
                  <strong className="font-medium text-ink-primary">
                    {submittedData.phoneOrZalo}
                  </strong>{" "}
                  trong thời gian sớm nhất.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-3">
                  <a
                    href={SITE_CONFIG.surveyFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-6 py-3 text-sm font-medium text-bg-canvas transition-colors hover:bg-brand-primary-hover"
                  >
                    <span>Điền thêm biểu mẫu khảo sát 4 khu vực</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      reset();
                    }}
                    className="text-sm font-medium text-ink-secondary underline underline-offset-4 hover:text-ink-primary cursor-pointer"
                  >
                    Gửi một thông tin khác
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-7"
                noValidate
              >
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Họ và tên người liên hệ *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Ví dụ: Nguyễn Văn An"
                    {...register("fullName")}
                    className="mt-1 w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-base text-ink-primary placeholder:text-ink-muted/55 transition-colors focus:border-brand-primary focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-p1-fg">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phoneOrZalo"
                      className="block text-xs font-medium uppercase tracking-[0.16em] text-ink-muted"
                    >
                      Số điện thoại / Zalo *
                    </label>
                    <input
                      id="phoneOrZalo"
                      type="tel"
                      placeholder="Ví dụ: 0909 123 456"
                      {...register("phoneOrZalo")}
                      className="mt-1 w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-base text-ink-primary placeholder:text-ink-muted/55 transition-colors focus:border-brand-primary focus:outline-none"
                    />
                    {errors.phoneOrZalo && (
                      <p className="mt-1.5 text-xs text-p1-fg">
                        {errors.phoneOrZalo.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="districtOrOrg"
                      className="block text-xs font-medium uppercase tracking-[0.16em] text-ink-muted"
                    >
                      {activeFormTab === "family"
                        ? "Phường / Quận tại TP.HCM *"
                        : "Tên Tổ chức / Đơn vị *"}
                    </label>
                    <input
                      id="districtOrOrg"
                      type="text"
                      placeholder={
                        activeFormTab === "family"
                          ? "Ví dụ: Phường 13, Bình Thạnh"
                          : "Ví dụ: Quỹ Ươm tạo / Đơn vị thiết bị"
                      }
                      {...register("districtOrOrg")}
                      className="mt-1 w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-base text-ink-primary placeholder:text-ink-muted/55 transition-colors focus:border-brand-primary focus:outline-none"
                    />
                    {errors.districtOrOrg && (
                      <p className="mt-1.5 text-xs text-p1-fg">
                        {errors.districtOrOrg.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="interestOption"
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Nội dung đăng ký / Đồng hành *
                  </label>
                  <select
                    id="interestOption"
                    {...register("interestOption")}
                    className="mt-1 w-full border-0 border-b border-line-strong bg-bg-canvas px-0 py-3 text-base text-ink-primary transition-colors focus:border-brand-primary focus:outline-none"
                  >
                    {activeFormTab === "family" ? (
                      <>
                        <option value="Đăng ký 15 hộ thí điểm miễn phí TP.HCM">
                          Đăng ký 15 hộ thí điểm miễn phí tại TP.HCM
                        </option>
                        <option value="Gói Cơ Bản (99.000đ)">
                          Gói Cơ Bản • Tự đánh giá QR (99.000đ)
                        </option>
                        <option value="Gói Cá Nhân Hóa (199.000đ)">
                          Gói Cá Nhân Hóa • Chủ lực P1–P2–P3 (199.000đ)
                        </option>
                        <option value="Gói Thăm Nhà 60 Phút (299.000đ)">
                          Danh sách chờ Gói Thăm Nhà 60 Phút (299.000đ)
                        </option>
                      </>
                    ) : (
                      <>
                        <option value="Quỹ ươm tạo">
                          Đồng hành: Quỹ ươm tạo & Nhà đầu tư xã hội
                        </option>
                        <option value="Cố vấn Điều dưỡng">
                          Đồng hành: Cố vấn chuyên môn Điều dưỡng
                        </option>
                        <option value="Đối tác thiết bị an toàn">
                          Đồng hành: Đối tác thiết bị an toàn & Đội thi công
                        </option>
                        <option value="Đối tác B2B / CLB Người cao tuổi">
                          Kết nối: CLB Người cao tuổi / Viện dưỡng lão B2B
                        </option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="note"
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Chia sẻ thêm về gia đình hoặc đề xuất hợp tác
                  </label>
                  <textarea
                    id="note"
                    rows={2}
                    placeholder={
                      activeFormTab === "family"
                        ? "Ví dụ: Bà năm nay 74 tuổi, nhà phố 2 tầng có cầu thang hơi tối..."
                        : "Ví dụ: Mong muốn trao đổi thêm về chương trình cố vấn / ươm tạo..."
                    }
                    {...register("note")}
                    className="mt-1 w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-base text-ink-primary placeholder:text-ink-muted/55 transition-colors focus:border-brand-primary focus:outline-none"
                  />
                </div>

                {/* Decree 13/2023/ND-CP Consent Checkbox */}
                <div className="pt-1">
                  <label className="flex items-start gap-3 text-xs sm:text-[13.5px] leading-relaxed text-ink-secondary cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("consentChecked")}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#2C5545]"
                    />
                    <span>
                      Tôi tự nguyện đồng thuận cung cấp thông tin liên hệ để
                      Nhóm CIEN tư vấn và được bảo vệ dữ liệu cá nhân theo{" "}
                      <strong className="font-medium text-ink-primary">
                        Nghị định 13/2023/NĐ-CP
                      </strong>
                      .
                    </span>
                  </label>
                  {errors.consentChecked && (
                    <p className="mt-1.5 text-xs text-p1-fg">
                      {errors.consentChecked.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center rounded-full bg-brand-accent px-8 py-3.5 text-sm sm:text-[15px] font-medium text-white transition-colors duration-300 hover:bg-brand-accent-hover cursor-pointer"
                  >
                    {activeFormTab === "family"
                      ? "Gửi đăng ký tư vấn tổ ấm"
                      : "Gửi lời mời kết nối đồng hành"}
                  </button>

                  <span className="text-xs text-ink-muted">
                    100% báo cáo được Cố vấn Điều dưỡng duyệt trước khi bàn giao.
                  </span>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
