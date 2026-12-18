"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { BrandWordmark } from "./BrandWordmark";
import { useProjectActions } from "./ActionContext";

const FOOTER_LINKS = [
  { label: "Thực trạng & Số liệu", href: "/#thuc-trang" },
  { label: "Mô hình 4 khu vực nguy cơ", href: "/#khu-vuc-nguy-co" },
  { label: "Quy trình 4 bước", href: "/#quy-trinh" },
  { label: "Hồ sơ mẫu P1–P2–P3", href: "/#ban-nhan-duoc-gi" },
  { label: "Bảng giá & So sánh", href: "/#bang-gia" },
  { label: "Uy tín, Pháp lý & Đội ngũ", href: "/#uy-tin-phap-ly" },
  { label: "Câu hỏi thường gặp", href: "/#hoi-dap" },
];

export function Footer() {
  const { setWebsiteQrOpen, setSurveyQrOpen } = useProjectActions();

  return (
    <footer className="dark-surface bg-bg-footer text-bg-canvas">
      <div className="editorial-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-line-on-dark pb-14 lg:grid-cols-12">
          {/* Column 1: Brand Wordmark & Spotless VLU Nursing Seal */}
          <div className="lg:col-span-5 space-y-5">
            <BrandWordmark variant="light-ink" />

            <p className="max-w-[44ch] type-ui text-bg-canvas/80">
              Dịch vụ tư vấn cải tạo không gian sống an toàn tại nhà cho người
              cao tuổi 60+ tại TP.HCM, khởi xướng bởi{" "}
              <strong className="font-medium text-bg-canvas">
                Nhóm CIEN — Khoa Điều Dưỡng, Trường Đại học Văn Lang
              </strong>
              .
            </p>

            <div className="space-y-2.5 pt-2">
              <img
                src="/images/original/vlu-nursing-logo-light.png"
                alt="Trường Đại học Văn Lang — Khoa Điều Dưỡng"
                width={236}
                height={45}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto object-contain opacity-92"
              />
              <p className="type-label text-bg-canvas/65">
                Nhóm CIEN • {SITE_CONFIG.faculty} — {SITE_CONFIG.university}
              </p>
            </div>
          </div>

          {/* Column 2: 9-Stage Navigation (Every link >= 44px touch target) */}
          <div className="lg:col-span-3 space-y-3">
            <p className="type-label font-medium uppercase tracking-[0.14em] text-bg-canvas/60">
              Lộ trình thông tin
            </p>
            <ul className="divide-y divide-line-on-dark/60">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex min-h-11 items-center type-ui text-bg-canvas/82 transition-colors hover:text-bg-canvas"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Partner Dossier & QR Resources */}
          <div className="lg:col-span-4 space-y-3">
            <p className="type-label font-medium uppercase tracking-[0.14em] text-bg-canvas/60">
              Hồ sơ đối tác & Ấn phẩm QR
            </p>
            <div className="divide-y divide-line-on-dark border-y border-line-on-dark type-ui">
              <a
                href="/doi-tac"
                className="flex min-h-12 w-full items-center justify-between py-2.5 text-bg-canvas transition-colors hover:text-brand-accent"
              >
                <span className="font-medium">
                  Hồ sơ Đối tác & Nhà đầu tư (/doi-tac)
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              </a>

              <button
                type="button"
                onClick={() => setSurveyQrOpen(true)}
                className="flex min-h-12 w-full items-center justify-between py-2.5 text-left text-bg-canvas/85 transition-colors hover:text-bg-canvas cursor-pointer"
              >
                <span>Biểu mẫu khảo sát 4 khu vực (3 phút)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={() => setWebsiteQrOpen(true)}
                className="flex min-h-12 w-full items-center justify-between py-2.5 text-left text-bg-canvas/85 transition-colors hover:text-bg-canvas cursor-pointer"
              >
                <span>Hiển thị Mã QR chia sẻ Website</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              </button>

              <a
                href="/qr"
                className="flex min-h-12 w-full items-center justify-between py-2.5 text-bg-canvas/85 transition-colors hover:text-bg-canvas"
              >
                <span>Trang trình chiếu hội trường (/qr)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              </a>

              <a
                href="/qr/gia-an-website-qr-card.png"
                download="gia-an-website-qr-card.png"
                className="flex min-h-12 w-full items-center justify-between py-2.5 text-bg-canvas/85 transition-colors hover:text-bg-canvas"
              >
                <span>Tải thẻ QR in ấn độ phân giải cao</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </div>

        {/* Concise Scope & Privacy Summary (No bloat repetition) */}
        <div className="grid grid-cols-1 gap-6 pt-8 md:grid-cols-2 type-label text-bg-canvas/68">
          <p>
            <strong className="font-medium text-bg-canvas/92">
              Phạm vi chuyên môn:
            </strong>{" "}
            GIA AN là dịch vụ tư vấn an toàn không gian sinh hoạt tại nhà; hệ
            thống P1–P2–P3 là thứ tự ưu tiên cải tạo nhà ở, không thay thế việc
            khám chữa bệnh chuyên khoa.
          </p>
          <p>
            <strong className="font-medium text-bg-canvas/92">
              Quyền riêng tư & Minh bạch:
            </strong>{" "}
            Dữ liệu và hình ảnh hộ gia đình chỉ được ghi nhận khi có sự đồng ý
            có hiểu biết theo Nghị định 13/2023/NĐ-CP. Liên hệ nhóm:{" "}
            <span className="text-bg-canvas/85">
              {SITE_CONFIG.contactTodo}
            </span>
            .
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-line-on-dark pt-6 type-label text-bg-canvas/58">
          <p>
            © 2026 Dự án GIA AN — Nhóm CIEN (Khoa Điều Dưỡng, Trường Đại học Văn
            Lang).
          </p>
          <p className="font-serif-editorial italic text-bg-canvas/78">
            {SITE_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
