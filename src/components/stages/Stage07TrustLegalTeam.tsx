"use client";

import React from "react";
import { Check, ShieldCheck } from "lucide-react";
import {
  CIEN_TEAM_MEMBERS,
  CLINICAL_GLOSSARY,
  PILOT_RECIPROCAL_CONDITIONS,
  SOCIAL_PROOF_SLOTS,
} from "@/data/cien-project-data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { TermTooltip } from "@/components/ui/TermTooltip";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function Stage07TrustLegalTeam() {
  return (
    <section
      id="uy-tin-phap-ly"
      className="scroll-mt-20 bg-bg-canvas py-20 lg:py-28"
    >
      <div className="editorial-container space-y-16 lg:space-y-20">
        <SectionHeader
          eyebrow="Chặng 07 — Uy tín chuyên môn, Pháp lý & Đội ngũ"
          title="Nền tảng học thuật Điều dưỡng nghiêm cẩn — minh bạch trong từng khuyến nghị gửi tới gia đình."
          description="Mọi bản đồ an toàn đều được kiểm duyệt chuyên môn trước khi bàn giao, tuân thủ chặt chẽ ranh giới pháp lý và đặt quyền lợi của ông bà lên trên hết."
        />

        {/* Editorial 2-Column Split: Left Academic & Legal Governance | Right Absolute Transparency & Reciprocal Pilot Conditions */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (6 cols): VLU Nursing Provenance, Legal Scope & Team */}
          <Reveal className="lg:col-span-6 space-y-8 text-left">
            <figure className="space-y-3">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line-hair bg-bg-sand">
                <img
                  src="/images/editorial/nursing-supervision-consultation.webp"
                  alt="Cố vấn chuyên môn Khoa Điều Dưỡng rà soát bản đồ an toàn ngôi nhà cùng sinh viên nhóm CIEN"
                  width={1152}
                  height={864}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-hair pb-4 pt-1">
                <img
                  src="/images/original/vlu-nursing-logo.png"
                  alt="Trường Đại học Văn Lang — Khoa Điều Dưỡng"
                  width={230}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
                <span className="type-label font-medium text-ink-muted">
                  Khởi xướng bởi Nhóm sinh viên Điều dưỡng CIEN
                </span>
              </div>
            </figure>

            {/* 3 Core Clinical & Legal Pillars (Unpacked deeply in ONE place only) */}
            <div className="divide-y divide-line-hair border-b border-line-hair">
              <div className="py-4.5 space-y-1.5">
                <h3 className="type-ui font-semibold text-ink-primary">
                  1. Giám sát 100% bởi Cố vấn Khoa Điều Dưỡng
                </h3>
                <p className="type-ui text-ink-secondary">
                  Sinh viên nhóm CIEN thu thập dữ liệu chuẩn hóa tại 4 khu vực;
                  không một bản đồ hay khuyến nghị P1–P3 nào được gửi đi khi
                  chưa có sự rà soát và phê duyệt từ giảng viên / cố vấn chuyên
                  môn Điều dưỡng.
                </p>
              </div>

              <div className="py-4.5 space-y-1.5">
                <h3 className="type-ui font-semibold text-ink-primary">
                  2. Đúng phạm vi Luật Khám bệnh, chữa bệnh 2023
                </h3>
                <p className="type-ui text-ink-secondary">
                  Gia An tư vấn cải thiện không gian sinh hoạt, tuyệt đối không
                  chẩn đoán bệnh hay kê đơn. Khi ghi nhận{" "}
                  <TermTooltip
                    term={CLINICAL_GLOSSARY.RED_FLAGS.term}
                    explanation={CLINICAL_GLOSSARY.RED_FLAGS.explanation}
                  />
                  , nhóm hướng dẫn gia đình đưa ông bà đi khám chuyên khoa ngay.
                </p>
              </div>

              <div className="py-4.5 space-y-1.5">
                <h3 className="type-ui font-semibold text-ink-primary">
                  3. Bảo vệ dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP
                </h3>
                <p className="type-ui text-ink-secondary">
                  Áp dụng quy trình{" "}
                  <TermTooltip
                    term={CLINICAL_GLOSSARY.INFORMED_CONSENT.term}
                    explanation={CLINICAL_GLOSSARY.INFORMED_CONSENT.explanation}
                  />{" "}
                  trước khi tiếp nhận thông tin và ảnh chụp góc nhà. Dữ liệu chỉ
                  phục vụ lập bản đồ an toàn cho chính hộ gia đình đó.
                </p>
              </div>
            </div>

            {/* 4 CIEN Team Members — Clean 2x2 Editorial Grid */}
            <div className="space-y-4 pt-1">
              <p className="type-label font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Đội ngũ thực hiện Nhóm CIEN
              </p>
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {CIEN_TEAM_MEMBERS.map((member) => (
                  <div
                    key={member.code}
                    className="border-t border-line-hair pt-3.5 space-y-1"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="type-ui font-semibold text-ink-primary">
                        {member.fullName}
                      </h4>
                      <span className="type-label text-brand-primary font-medium tabular-nums">
                        {member.code} • {member.department}
                      </span>
                    </div>
                    <p className="type-label text-ink-secondary">
                      {member.expandedResponsibility}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column (6 cols): Neutrality Commitment, Reciprocal Pilot Terms & Social Proof Placeholders */}
          <Reveal delay={0.08} className="lg:col-span-6 space-y-8 text-left">
            {/* Financial & Commercial Neutrality Box (Subtle Sand/Earth surface, no generic AI card) */}
            <div className="rounded-[var(--radius-lg)] border border-line-strong bg-bg-sand/75 p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-brand-primary"
                  strokeWidth={1.6}
                />
                <h3 className="font-serif-editorial type-h3 text-ink-primary">
                  Cam kết trung lập & Điều kiện gói thí điểm miễn phí
                </h3>
              </div>

              <div className="space-y-2 border-b border-line-hair pb-5">
                <p className="type-label font-semibold uppercase tracking-[0.09em] text-brand-primary">
                  Minh bạch cơ chế liên kết thiết bị (5–10%)
                </p>
                <p className="type-ui text-ink-secondary">
                  Gia An đứng độc lập với các nhà bán lẻ để không bao giờ khuyên
                  lắp thừa thiết bị. Gia đình có thể tự mua vật tư ở bất kỳ đâu;
                  trường hợp nhờ đối tác liên kết của dự án lắp đặt ngang giá
                  niêm yết ở giai đoạn thương mại hóa, khoản hoa hồng giới thiệu{" "}
                  <strong className="font-medium text-ink-primary">
                    5–10%
                  </strong>{" "}
                  luôn được công khai 100% và dự án chỉ thu phí khi hoàn tất
                  đăng ký pháp nhân hợp lệ.
                </p>
              </div>

              {/* Explicit Reciprocal Conditions of the 15-Household Free Pilot */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="type-label font-semibold uppercase tracking-[0.09em] text-ink-primary">
                    Quyền lợi gia đình nhận được (0đ chi phí)
                  </p>
                  <ul className="space-y-2">
                    {PILOT_RECIPROCAL_CONDITIONS.whatFamilyReceives.map(
                      (item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 type-ui text-ink-primary"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                            strokeWidth={1.6}
                          />
                          <span>{item}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="space-y-2 border-t border-line-hair pt-4">
                  <p className="type-label font-semibold uppercase tracking-[0.09em] text-brand-cta">
                    Điều kiện đồng hành đổi lại từ gia đình
                  </p>
                  <ul className="space-y-2 type-ui text-ink-secondary">
                    {PILOT_RECIPROCAL_CONDITIONS.whatFamilyContributes.map(
                      (item) => (
                        <li key={item} className="leading-relaxed">
                          • {item}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Honest Social Proof Area — Clean TODO Placeholders, ZERO Fabricated Quotes */}
            <div className="space-y-4 border-t border-line-hair pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif-editorial type-h3 text-ink-primary">
                  Ghi nhận thực tế & Chứng thực chuyên môn
                </h3>
                <Badge tone="todo">Chờ dữ liệu thật từ đợt thí điểm</Badge>
              </div>

              <div className="divide-y divide-line-hair border-y border-line-hair">
                {SOCIAL_PROOF_SLOTS.map((slot) => (
                  <div key={slot.id} className="py-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="type-ui font-semibold text-ink-primary">
                        {slot.category}
                      </h4>
                      <span className="type-label font-medium text-brand-cta">
                        [{slot.statusLabel}]
                      </span>
                    </div>
                    <p className="type-label text-ink-secondary">
                      {slot.placeholderNote}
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
