"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
} from "lucide-react";
import {
  HOUSE_TYPE_OPTIONS,
  QUICK_RISK_OPTIONS,
  SITE_CONFIG,
} from "@/data/cien-project-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FormField, INPUT_UNDERLINE_CLASS } from "@/components/ui/FormField";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { useProjectActions } from "@/components/layout/ActionContext";
import { cn } from "@/lib/utils";

const pilotStep2Schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ và tên người liên hệ (tối thiểu 2 ký tự)."),
  phoneOrZalo: z
    .string()
    .trim()
    .regex(
      /^(0|\+84)[0-9\s.-]{8,13}$/,
      "Vui lòng nhập số điện thoại hoặc Zalo hợp lệ (ví dụ: 0909 123 456)."
    ),
  districtAtHcmc: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập Quận / Phường tại TP.HCM (ví dụ: Bình Thạnh)."),
  consentChecked: z.boolean().refine((v) => v === true, {
    message:
      "Vui lòng xác nhận đồng ý cung cấp thông tin theo Nghị định 13/2023/NĐ-CP.",
  }),
});

type PilotStep2Values = z.infer<typeof pilotStep2Schema>;

export function Stage09PilotRegistration() {
  const { preselectedConcern } = useProjectActions();

  const [step, setStep] = useState<1 | 2>(1);
  const [houseType, setHouseType] = useState<string>(HOUSE_TYPE_OPTIONS[0].id);
  const [selectedRiskIds, setSelectedRiskIds] = useState<string[]>([
    "wet-bathroom",
    "night-toileting",
  ]);
  const [submittedRecord, setSubmittedRecord] =
    useState<PilotStep2Values | null>(null);

  useEffect(() => {
    if (preselectedConcern) {
      setSelectedRiskIds((prev) =>
        prev.includes(preselectedConcern)
          ? prev
          : [preselectedConcern, ...prev]
      );
    }
  }, [preselectedConcern]);

  const toggleRisk = (id: string) => {
    setSelectedRiskIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedRiskObjects = useMemo(
    () => QUICK_RISK_OPTIONS.filter((opt) => selectedRiskIds.includes(opt.id)),
    [selectedRiskIds]
  );

  const hasUrgentP1 = selectedRiskObjects.some(
    (opt) => opt.priorityWeight === "P1"
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PilotStep2Values>({
    resolver: zodResolver(pilotStep2Schema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      phoneOrZalo: "",
      districtAtHcmc: "",
      consentChecked: true,
    },
  });

  const onSubmit = (values: PilotStep2Values) => {
    setSubmittedRecord(values);
  };

  const selectedHouseLabel =
    HOUSE_TYPE_OPTIONS.find((h) => h.id === houseType)?.label ??
    HOUSE_TYPE_OPTIONS[0].label;

  return (
    <section
      id="dang-ky-thi-diem"
      className="scroll-mt-20 bg-bg-canvas py-20 lg:py-28"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (5 cols): Warm Closing Manifesto & Pilot Assurance */}
          <Reveal className="lg:col-span-5 space-y-6 text-left">
            <p className="type-label font-medium uppercase tracking-[0.14em] text-brand-primary">
              Chặng 09 — Đăng ký thí điểm miễn phí 15 hộ
            </p>

            <h2 className="font-serif-editorial type-h2 text-ink-primary">
              Dành 30 giây đăng ký Bản đồ an toàn P1–P2–P3 miễn phí cho cha mẹ.
            </h2>

            <blockquote className="border-l-2 border-brand-accent pl-4 font-serif-editorial italic type-body text-ink-primary">
              {SITE_CONFIG.manifestoQuote}
            </blockquote>

            <p className="type-ui text-ink-secondary">
              {SITE_CONFIG.manifestoProse} Chương trình thí điểm dành cho{" "}
              <strong className="font-medium text-ink-primary">
                15 hộ gia đình tại TP.HCM
              </strong>{" "}
              có người thân từ 60 tuổi trở lên sinh hoạt tại nhà.
            </p>

            <figure className="hidden sm:block pt-2">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line-hair bg-bg-sand">
                <img
                  src="/images/editorial/manifesto-generations-hands.webp"
                  alt="Bàn tay người con nắm nhẹ bàn tay ấm áp của cha mẹ lớn tuổi trong ngôi nhà bình yên"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </figure>
          </Reveal>

          {/* Right Column (7 cols): 2-Step Interactive Pilot Registration Form */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <Card className="space-y-6">
              {submittedRecord ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-5 py-3 text-left transition-all duration-300"
                >
                  <div className="inline-flex items-center gap-2 text-brand-primary">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} />
                    <span className="type-label font-semibold uppercase tracking-[0.12em]">
                      Đã ghi nhận đăng ký thí điểm
                    </span>
                  </div>

                  <h3 className="font-serif-editorial type-h2 text-ink-primary">
                    Trân trọng cảm ơn {submittedRecord.fullName}.
                  </h3>

                  <p className="type-body text-ink-secondary">
                    Nhóm{" "}
                    <strong className="font-medium text-ink-primary">
                      CIEN (Khoa Điều Dưỡng – ĐH Văn Lang)
                    </strong>{" "}
                    đã nhận đăng ký cho căn{" "}
                    <strong className="font-medium text-ink-primary">
                      {selectedHouseLabel.toLowerCase()}
                    </strong>{" "}
                    tại{" "}
                    <strong className="font-medium text-ink-primary">
                      {submittedRecord.districtAtHcmc}
                    </strong>{" "}
                    và sẽ liên hệ qua số/Zalo{" "}
                    <strong className="font-medium text-ink-primary tabular-nums">
                      {submittedRecord.phoneOrZalo}
                    </strong>{" "}
                    để hướng dẫn khảo sát.
                  </p>

                  {selectedRiskObjects.length > 0 ? (
                    <div className="rounded-[var(--radius-md)] border border-line-hair bg-bg-sand/75 p-4 space-y-2">
                      <p className="type-label font-semibold uppercase tracking-[0.08em] text-brand-primary">
                        Trọng tâm rà soát ưu tiên cho gia đình bạn:
                      </p>
                      <ul className="space-y-1 type-ui text-ink-primary">
                        {selectedRiskObjects.map((r) => (
                          <li key={r.id}>• {r.zoneHint}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Button
                      variant="primary"
                      href={SITE_CONFIG.surveyFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Điền tiếp biểu mẫu 4 khu vực kèm ảnh (3 phút)</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </Button>

                    <Button
                      variant="ghost"
                      onClick={() => {
                        setSubmittedRecord(null);
                        setStep(1);
                        reset();
                      }}
                    >
                      Đăng ký thêm cho hộ người thân khác
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  {/* 2-Step Progress Header & Progress Bar */}
                  <div className="space-y-3 border-b border-line-hair pb-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="type-label font-semibold uppercase tracking-[0.12em] text-brand-primary tabular-nums">
                        Bước {step} / 2 —{" "}
                        {step === 1
                          ? "Chọn nhanh hiện trạng (15 giây)"
                          : "Thông tin liên hệ nhận suất miễn phí"}
                      </span>
                      <Badge tone={hasUrgentP1 ? "P1" : "P2"}>
                        {hasUrgentP1
                          ? "Gợi ý: Rà soát ưu tiên P1"
                          : "Gợi ý: Rà soát ưu tiên P2"}
                      </Badge>
                    </div>

                    <div
                      role="progressbar"
                      aria-label="Tiến độ điền biểu mẫu đăng ký thí điểm"
                      aria-valuemin={1}
                      aria-valuemax={2}
                      aria-valuenow={step}
                      className="h-1.5 w-full overflow-hidden rounded-full bg-bg-subtle"
                    >
                      <div
                        className="h-full rounded-full bg-brand-primary transition-all duration-300"
                        style={{ width: step === 1 ? "50%" : "100%" }}
                      />
                    </div>
                  </div>

                  {step === 1 ? (
                    /* STEP 1: 15-Second Quick Interactive Assessment */
                    <div className="space-y-6 text-left">
                      {/* House Type Selector */}
                      <div className="space-y-2.5">
                        <p className="type-label font-semibold uppercase tracking-[0.09em] text-ink-secondary">
                          1. Loại hình nhà ở hiện tại của ông bà
                        </p>
                        <div
                          role="radiogroup"
                          aria-label="Chọn loại hình nhà ở"
                          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                        >
                          {HOUSE_TYPE_OPTIONS.map((opt) => {
                            const active = houseType === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => setHouseType(opt.id)}
                                className={cn(
                                  "flex min-h-12 items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3.5 py-2.5 text-left type-ui transition-colors duration-200 cursor-pointer",
                                  active
                                    ? "border-brand-primary bg-brand-primary/10 font-medium text-brand-primary"
                                    : "border-line-strong bg-bg-canvas text-ink-primary hover:bg-bg-sand/70"
                                )}
                              >
                                <span>{opt.label}</span>
                                {active ? (
                                  <Check
                                    className="h-4 w-4 shrink-0 text-brand-primary"
                                    strokeWidth={1.6}
                                  />
                                ) : null}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Risk Factors Multi-Select */}
                      <div className="space-y-2.5">
                        <p className="type-label font-semibold uppercase tracking-[0.09em] text-ink-secondary">
                          2. Những điểm gia đình đang lo ngại nhất (chọn 1 hoặc
                          nhiều mục)
                        </p>
                        <div className="grid grid-cols-1 gap-2.5">
                          {QUICK_RISK_OPTIONS.map((risk) => {
                            const checked = selectedRiskIds.includes(risk.id);
                            return (
                              <button
                                key={risk.id}
                                type="button"
                                aria-pressed={checked}
                                onClick={() => toggleRisk(risk.id)}
                                className={cn(
                                  "flex min-h-12 w-full items-center justify-between gap-3 rounded-[var(--radius-md)] border px-4 py-2.5 text-left type-ui transition-colors duration-200 cursor-pointer",
                                  checked
                                    ? "border-brand-primary bg-bg-sand font-medium text-ink-primary"
                                    : "border-line-hair bg-bg-canvas text-ink-secondary hover:border-line-strong hover:text-ink-primary"
                                )}
                              >
                                <span>{risk.label}</span>
                                <span
                                  className={cn(
                                    "flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
                                    checked
                                      ? "border-brand-primary bg-brand-primary text-bg-canvas"
                                      : "border-line-strong bg-bg-paper"
                                  )}
                                >
                                  {checked ? (
                                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                                  ) : null}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Instant Recommendation Callout */}
                      <div className="rounded-[var(--radius-md)] border border-line-hair bg-bg-sand/80 p-4 space-y-1.5">
                        <p className="type-label font-semibold text-brand-primary">
                          Gợi ý khảo sát sơ bộ từ hệ thống Gia An:
                        </p>
                        <p className="type-ui text-ink-secondary">
                          {selectedRiskObjects.length === 0
                            ? "Nhóm sẽ thực hiện rà soát tổng thể cả 4 khu vực sinh hoạt để lập Bản đồ P1–P2–P3 chuẩn cho gia đình."
                            : `Ưu tiên tập trung khảo sát ${selectedRiskObjects
                                .map((r) => r.zoneHint)
                                .join(" • ")} phù hợp cấu trúc ${selectedHouseLabel.toLowerCase()}.`}
                        </p>
                      </div>

                      <div className="flex items-center justify-end pt-1">
                        <Button
                          variant="primary"
                          onClick={() => setStep(2)}
                          className="w-full sm:w-auto px-7"
                        >
                          <span>Tiếp tục bước 2 (Thông tin liên hệ)</span>
                          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    /* STEP 2: Minimal 3-Field Contact Form */
                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      noValidate
                      className="space-y-5 text-left"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] bg-bg-sand/70 px-3.5 py-2.5">
                        <span className="type-label text-ink-secondary">
                          Đã chọn:{" "}
                          <strong className="font-medium text-ink-primary">
                            {selectedHouseLabel}
                          </strong>{" "}
                          ({selectedRiskObjects.length} yếu tố lưu ý)
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex min-h-11 items-center gap-1 px-2 -my-1.5 type-label font-medium text-brand-primary underline underline-offset-4 cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
                          <span>Sửa bước 1</span>
                        </button>
                      </div>

                      <FormField
                        id="pilot-fullName"
                        label="Họ và tên người liên hệ"
                        required
                        error={errors.fullName?.message}
                      >
                        <input
                          id="pilot-fullName"
                          type="text"
                          autoComplete="name"
                          placeholder="Ví dụ: Nguyễn Minh An"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? "pilot-fullName-error" : undefined
                          }
                          {...register("fullName")}
                          className={INPUT_UNDERLINE_CLASS}
                        />
                      </FormField>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <FormField
                          id="pilot-phoneOrZalo"
                          label="Số điện thoại / Zalo"
                          required
                          error={errors.phoneOrZalo?.message}
                        >
                          <input
                            id="pilot-phoneOrZalo"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="Ví dụ: 0909 123 456"
                            aria-invalid={Boolean(errors.phoneOrZalo)}
                            aria-describedby={
                              errors.phoneOrZalo
                                ? "pilot-phoneOrZalo-error"
                                : undefined
                            }
                            {...register("phoneOrZalo")}
                            className={INPUT_UNDERLINE_CLASS}
                          />
                        </FormField>

                        <FormField
                          id="pilot-district"
                          label="Quận / Phường tại TP.HCM"
                          required
                          error={errors.districtAtHcmc?.message}
                        >
                          <input
                            id="pilot-district"
                            type="text"
                            placeholder="Ví dụ: Phường 13, Bình Thạnh"
                            aria-invalid={Boolean(errors.districtAtHcmc)}
                            aria-describedby={
                              errors.districtAtHcmc
                                ? "pilot-district-error"
                                : undefined
                            }
                            {...register("districtAtHcmc")}
                            className={INPUT_UNDERLINE_CLASS}
                          />
                        </FormField>
                      </div>

                      {/* Accessible >= 44px Consent Checkbox Row */}
                      <div className="pt-1">
                        <label
                          htmlFor="pilot-consent"
                          className="flex min-h-12 items-start gap-3 rounded-[var(--radius-sm)] py-1.5 type-label text-ink-secondary cursor-pointer"
                        >
                          <input
                            id="pilot-consent"
                            type="checkbox"
                            {...register("consentChecked")}
                            className="mt-0.5 h-5 w-5 shrink-0 accent-[#2C5545] cursor-pointer"
                          />
                          <span>
                            Tôi tự nguyện đăng ký tham gia chương trình thí điểm
                            15 hộ miễn phí và đồng ý bảo mật thông tin theo{" "}
                            <strong className="font-medium text-ink-primary">
                              Nghị định 13/2023/NĐ-CP
                            </strong>
                            .
                          </span>
                        </label>
                        {errors.consentChecked ? (
                          <p
                            role="alert"
                            className="mt-1 type-label font-medium text-p1-ink"
                          >
                            {errors.consentChecked.message}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                        <Button
                          variant="ghost"
                          onClick={() => setStep(1)}
                        >
                          ← Quay lại bước 1
                        </Button>

                        <Button
                          type="submit"
                          variant="primary"
                          className="w-full sm:w-auto px-8 py-3.5"
                        >
                          {SITE_CONFIG.primaryCtaLabel}
                        </Button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
