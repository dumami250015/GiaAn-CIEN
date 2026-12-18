"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { BrandWordmark } from "./BrandWordmark";
import { useProjectActions } from "./ActionContext";

export function Footer() {
  const { setWebsiteQrOpen, setSurveyQrOpen } = useProjectActions();

  return (
    <footer className="bg-bg-footer text-bg-canvas">
      <div className="editorial-container py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-14 border-b border-line-on-dark pb-16 lg:grid-cols-12">
          {/* Column 1: Brand Wordmark & Academic Provenance */}
          <div className="lg:col-span-5 space-y-6">
            <BrandWordmark variant="light-ink" />

            <p className="max-w-[44ch] text-[15px] leading-[1.78] text-bg-canvas/78">
              Dự án đánh giá và thiết kế lộ trình cải thiện không gian sống an
              toàn tại nhà cho người cao tuổi, khởi xướng bởi{" "}
              <strong className="font-medium text-bg-canvas">
                Nhóm {SITE_CONFIG.teamName}
              </strong>{" "}
              dưới sự giám sát chuyên môn 100% của cố vấn Điều dưỡng.
            </p>

            <div className="space-y-3 pt-2">
              <div className="inline-flex items-center rounded-sm bg-bg-canvas px-3.5 py-2">
                <img
                  src="/images/original/vlu-nursing-logo.png"
                  alt="Trường Đại học Văn Lang - Khoa Điều Dưỡng"
                  width={220}
                  height={42}
                  className="h-8 w-auto object-contain"
                />
              </div>
              <p className="text-xs tracking-wide text-bg-canvas/55">
                {SITE_CONFIG.faculty} • {SITE_CONFIG.university} —{" "}
                {SITE_CONFIG.locationAndDate}
              </p>
            </div>
          </div>

          {/* Column 2: 8-Chapter Index */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-bg-canvas/50">
              Cấu trúc trang
            </p>
            <ul className="space-y-2.5 text-[15px] text-bg-canvas/78">
              <li>
                <a
                  href="#thuc-trang"
                  className="transition-colors hover:text-bg-canvas"
                >
                  Thực trạng & Ý nghĩa
                </a>
              </li>
              <li>
                <a
                  href="#giai-phap"
                  className="transition-colors hover:text-bg-canvas"
                >
                  Giải pháp & Điểm khác biệt
                </a>
              </li>
              <li>
                <a
                  href="#quy-trinh"
                  className="transition-colors hover:text-bg-canvas"
                >
                  Quy trình đồng hành 4 bước
                </a>
              </li>
              <li>
                <a
                  href="#cong-dong"
                  className="transition-colors hover:text-bg-canvas"
                >
                  Thực tế cộng đồng & Khảo sát
                </a>
              </li>
              <li>
                <a
                  href="#hoi-dap"
                  className="transition-colors hover:text-bg-canvas"
                >
                  Câu hỏi thường gặp (FAQ)
                </a>
              </li>
              <li>
                <a
                  href="#ho-so-minh-bach"
                  className="transition-colors hover:text-bg-canvas"
                >
                  Hồ sơ minh bạch & Tài chính
                </a>
              </li>
              <li>
                <a
                  href="#dang-ky-dong-hanh"
                  className="transition-colors hover:text-bg-canvas"
                >
                  Đăng ký tư vấn & Hợp tác
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Access & Print QR Resources (Hairline List, Zero Cards) */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-bg-canvas/50">
              Truy cập nhanh & Ấn phẩm QR
            </p>
            <div className="divide-y divide-line-on-dark border-y border-line-on-dark text-[15px]">
              <button
                type="button"
                onClick={() => setSurveyQrOpen(true)}
                className="flex w-full items-center justify-between py-3.5 text-left text-bg-canvas/85 transition-colors hover:text-bg-canvas cursor-pointer"
              >
                <span>Biểu mẫu khảo sát 4 khu vực (3 phút)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => setWebsiteQrOpen(true)}
                className="flex w-full items-center justify-between py-3.5 text-left text-bg-canvas/85 transition-colors hover:text-bg-canvas cursor-pointer"
              >
                <span>Hiển thị Mã QR truy cập Website</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </button>

              <a
                href="/qr"
                className="flex w-full items-center justify-between py-3.5 text-bg-canvas/85 transition-colors hover:text-bg-canvas"
              >
                <span>Trang trình chiếu hội trường (/qr)</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </a>

              <a
                href="/qr/gia-an-website-qr-card.png"
                download="gia-an-website-qr-card.png"
                className="flex w-full items-center justify-between py-3.5 text-bg-canvas/85 transition-colors hover:text-bg-canvas"
              >
                <span>Tải thẻ QR in ấn độ phân giải cao</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Clinical Scope Notes — Pure Typography */}
        <div className="grid grid-cols-1 gap-8 pt-10 md:grid-cols-2 text-[13px] leading-[1.75] text-bg-canvas/62">
          <p>
            <strong className="font-medium text-bg-canvas/88">
              Tuyên bố phạm vi chuyên môn:
            </strong>{" "}
            GIA AN là dịch vụ tư vấn cải thiện môi trường sống tại nhà theo Luật
            Khám bệnh, chữa bệnh 2023. Hệ thống P1–P2–P3 là thứ tự ưu tiên cải
            tạo không gian sinh hoạt, không phải phân loại cấp cứu y khoa và
            không thay thế việc khám chữa bệnh chuyên khoa.
          </p>
          <p>
            <strong className="font-medium text-bg-canvas/88">
              Bảo mật dữ liệu & Minh bạch tài chính:
            </strong>{" "}
            100% hộ gia đình ký xác nhận đồng thuận và được bảo vệ dữ liệu cá
            nhân theo Nghị định 13/2023/NĐ-CP. Dự án hoàn tất đăng ký pháp nhân
            kinh doanh trước khi thu phí và công khai 100% mức hoa hồng liên kết
            thiết bị (5–10%).
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-line-on-dark pt-6 text-xs text-bg-canvas/50">
          <p>
            © 2026 Dự án GIA AN — Nhóm CIEN (Khoa Điều Dưỡng, Trường Đại học Văn
            Lang).
          </p>
          <p className="font-serif-editorial italic text-sm text-bg-canvas/70">
            {SITE_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
