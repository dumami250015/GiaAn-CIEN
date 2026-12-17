"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle2,
  Heart,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  CIEN_TEAM_MEMBERS,
  QUALITY_CONTROL_COMMITMENTS,
  SITE_CONFIG,
} from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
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

export function TeamAndManifestoSection() {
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
    <section id="doi-ngu" className="bg-bg-subtle py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Slide 29: CIEN Team & 3 Quality Control Commitments */}
        <div>
          <SectionHeading
            eyebrow="ĐỘI NGŨ THỰC HIỆN CIEN & QUẢN TRỊ CHẤT LƯỢNG"
            title="Phân công rõ người – rõ việc – rõ bước kiểm soát"
            description="Nhóm sinh viên Khoa Điều Dưỡng – Trường Đại học Văn Lang vận hành dự án với sự phân nhiệm chuyên biệt từ điều phối, chuyên môn bảng kiểm, kết nối cộng đồng đến số hóa dữ liệu."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CIEN_TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.code} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-border-warm bg-bg-card p-6 shadow-warm-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary font-serif-editorial text-lg font-bold text-white">
                        {member.fullName
                          .split(" ")
                          .slice(-1)[0]
                          ?.charAt(0) || member.code}
                      </span>
                      <span className="rounded-full bg-brand-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                        {member.code} • {member.department}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif-editorial text-xl font-bold text-ink-primary">
                      {member.fullName}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-brand-accent">
                      {member.slideRole}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ink-secondary">
                      {member.expandedResponsibility}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 3 Quality Control Commitments */}
          <Reveal className="mt-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {QUALITY_CONTROL_COMMITMENTS.map((commitment) => (
                <div
                  key={commitment}
                  className="flex items-center gap-3 rounded-2xl border border-brand-primary/25 bg-white px-5 py-4 shadow-warm-sm"
                >
                  <ShieldCheck className="h-5 w-5 shrink-0 text-brand-primary" />
                  <span className="text-sm font-semibold text-ink-primary">
                    {commitment}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Slide 31 & 32: Emotional Manifesto + Dual Registration Form */}
        <div
          id="dang-ky-dong-hanh"
          className="scroll-mt-24 overflow-hidden rounded-3xl border border-border-warm bg-bg-card shadow-warm-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Emotional Manifesto from Slide 31 */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-[#132A2E] p-8 sm:p-10 lg:p-12 text-white">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  <Heart className="h-3.5 w-3.5 fill-white" />
                  THÔNG ĐIỆP CỦA DỰ ÁN GIA AN
                </span>

                <blockquote className="font-serif-editorial text-2xl sm:text-3xl font-semibold leading-snug text-white">
                  {SITE_CONFIG.manifestoQuote}
                </blockquote>

                <p className="text-sm sm:text-base leading-relaxed text-white/85">
                  {SITE_CONFIG.manifestoProse}
                </p>

                <div className="overflow-hidden rounded-2xl border border-white/15">
                  <img
                    src="/images/editorial/manifesto-generations-hands.webp"
                    alt="Bàn tay người trẻ nắm lấy bàn tay ấm áp của ông bà trong ngôi nhà bình an"
                    width={1200}
                    height={900}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t border-white/15 pt-6">
                <p className="text-sm font-semibold text-[#A4DFCE]">
                  {SITE_CONFIG.tagline}
                </p>
                <p className="font-serif-editorial text-lg italic text-[#F6D59E]">
                  TRÂN TRỌNG CẢM ƠN QUÝ GIA ĐÌNH, THẦY CÔ & NHÀ ĐẦU TƯ ĐÃ LẮNG
                  NGHE!
                </p>
              </div>
            </div>

            {/* Right: Interactive Dual Action Form (Families vs Partners/Investors) */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12">
              <div className="flex rounded-2xl bg-bg-subtle p-1.5">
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
                    "flex-1 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                    activeFormTab === "family"
                      ? "bg-brand-primary text-white shadow-sm"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  Dành cho Gia đình
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedData(null);
                    navigateToForm("partner", "Quỹ ươm tạo");
                  }}
                  className={cn(
                    "flex-1 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                    activeFormTab === "partner"
                      ? "bg-brand-primary text-white shadow-sm"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  Nhà đầu tư • Cố vấn • Đối tác
                </button>
              </div>

              <div className="mt-6">
                <h3 className="font-serif-editorial text-2xl font-bold text-ink-primary">
                  {activeFormTab === "family"
                    ? "Đăng ký Thí điểm Miễn phí & Tư vấn Gói GIA AN"
                    : "Kết nối Đồng hành Chiến lược cùng Nhóm CIEN"}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  {activeFormTab === "family"
                    ? "Ưu tiên 15 hộ gia đình tại TP.HCM có người cao tuổi (≥60 tuổi) đang sinh hoạt tại nhà."
                    : "Dành cho Quỹ ươm tạo, Cố vấn chuyên môn Điều dưỡng và Đối tác thiết bị an toàn / thi công."}
                </p>
              </div>

              {submittedData ? (
                <div className="mt-6 rounded-3xl border border-[#A4DFCE] bg-[#ECF8F4] p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-7 w-7 text-[#18795B]" />
                    <h4 className="font-serif-editorial text-xl font-bold text-[#18795B]">
                      Đã ghi nhận thông tin đồng hành!
                    </h4>
                  </div>
                  <p className="text-sm text-ink-primary leading-relaxed">
                    Trân trọng cảm ơn <strong>{submittedData.fullName}</strong>!
                    Nhóm <strong>CIEN (Khoa Điều Dưỡng – ĐH Văn Lang)</strong> đã
                    ghi nhận yêu cầu{" "}
                    <strong>“{submittedData.interestOption}”</strong> và sẽ liên
                    hệ qua Zalo/SĐT <strong>{submittedData.phoneOrZalo}</strong>{" "}
                    trong thời gian sớm nhất.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={SITE_CONFIG.surveyFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-xs font-semibold text-white"
                    >
                      <Sparkles className="h-4 w-4" />
                      Điền thêm Biểu mẫu QR 4 Khu vực
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        reset();
                      }}
                      className="rounded-xl border border-border-warm bg-white px-4 py-2.5 text-xs font-semibold text-ink-primary cursor-pointer"
                    >
                      Gửi đăng ký khác
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-6 space-y-4"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
                    >
                      Họ và tên người liên hệ *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="VD: Nguyễn Văn An"
                      {...register("fullName")}
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-bg-canvas px-4 py-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-white focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#C53030]">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phoneOrZalo"
                        className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
                      >
                        Số điện thoại / Zalo *
                      </label>
                      <input
                        id="phoneOrZalo"
                        type="tel"
                        placeholder="VD: 0909 123 456"
                        {...register("phoneOrZalo")}
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-bg-canvas px-4 py-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-white focus:outline-none"
                      />
                      {errors.phoneOrZalo && (
                        <p className="mt-1 text-xs text-[#C53030]">
                          {errors.phoneOrZalo.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="districtOrOrg"
                        className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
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
                            ? "VD: Phường 13, Bình Thạnh"
                            : "VD: Quỹ Ươm tạo / Cửa hàng Thiết bị"
                        }
                        {...register("districtOrOrg")}
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-bg-canvas px-4 py-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-white focus:outline-none"
                      />
                      {errors.districtOrOrg && (
                        <p className="mt-1 text-xs text-[#C53030]">
                          {errors.districtOrOrg.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="interestOption"
                      className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
                    >
                      Hạng mục đăng ký / Đồng hành *
                    </label>
                    <select
                      id="interestOption"
                      {...register("interestOption")}
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-bg-canvas px-4 py-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-white focus:outline-none"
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
                      className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
                    >
                      Chia sẻ thêm (Độ tuổi Ông Bà hoặc đề xuất hợp tác)
                    </label>
                    <textarea
                      id="note"
                      rows={2}
                      placeholder={
                        activeFormTab === "family"
                          ? "VD: Bà năm nay 74 tuổi, nhà phố 2 tầng có cầu thang hơi tối..."
                          : "VD: Mong muốn trao đổi thêm về chương trình ươm tạo..."
                      }
                      {...register("note")}
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-bg-canvas px-4 py-2.5 text-sm text-ink-primary focus:border-brand-primary focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* Decree 13/2023/ND-CP Consent Checkbox */}
                  <label className="flex items-start gap-2.5 rounded-xl bg-bg-canvas p-3 text-xs text-ink-secondary cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("consentChecked")}
                      className="mt-0.5 h-4 w-4 rounded accent-[#0F6E66]"
                    />
                    <span>
                      Tôi tự nguyện đồng thuận cung cấp thông tin liên hệ để
                      Nhóm CIEN tư vấn và cam kết được bảo mật dữ liệu cá nhân
                      theo <strong>Nghị định 13/2023/NĐ-CP</strong>.
                    </span>
                  </label>
                  {errors.consentChecked && (
                    <p className="text-xs text-[#C53030]">
                      {errors.consentChecked.message}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-primary px-6 py-4 text-sm font-semibold text-white shadow-sm hover:bg-brand-primary-hover transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {activeFormTab === "family"
                      ? "Gửi Đăng Ký Bảo Vệ Tổ Ấm Ngay"
                      : "Gửi Lời Mời Kết Nối Đồng Hành"}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-ink-muted">
                    <UserCheck className="h-3.5 w-3.5 text-brand-primary" />
                    100% báo cáo được Cố vấn chuyên môn Điều dưỡng duyệt trước
                    khi gửi
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
