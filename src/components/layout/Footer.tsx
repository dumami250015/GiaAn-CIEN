"use client";

import React from "react";
import {
  ArrowUpRight,
  Download,
  Heart,
  QrCode,
  Scale,
  ShieldAlert,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { useProjectActions } from "./ActionContext";

export function Footer() {
  const { setWebsiteQrOpen, setSurveyQrOpen } = useProjectActions();

  return (
    <footer className="border-t border-border-warm bg-[#132A2E] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Column 1: Academic & Brand Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-block rounded-2xl bg-white px-4 py-2.5 shadow-sm">
              <img
                src="/images/original/vlu-nursing-logo.png"
                alt="Trường Đại học Văn Lang - Khoa Điều Dưỡng"
                width={250}
                height={48}
                className="h-9 w-auto object-contain"
              />
            </div>

            <div>
              <h3 className="font-serif-editorial text-2xl font-semibold text-white">
                Dự án {SITE_CONFIG.projectName} — Nhóm {SITE_CONFIG.teamName}
              </h3>
              <p className="mt-1 text-sm text-[#A4DFCE] font-medium">
                {SITE_CONFIG.fullTitle}
              </p>
              <p className="mt-1 text-xs text-white/65">
                {SITE_CONFIG.locationAndDate}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-white/80">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A4DFCE]">
              Cấu trúc Hồ sơ Dự án
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#thuc-trang" className="hover:text-white transition-colors">
                  01. Bằng chứng Y khoa & Đô thị
                </a>
              </li>
              <li>
                <a href="#nguy-co" className="hover:text-white transition-colors">
                  02. Mô hình 4 Khu vực Nguy cơ
                </a>
              </li>
              <li>
                <a href="#giai-phap" className="hover:text-white transition-colors">
                  03. Quy trình 4 Bước & Hồ sơ P1–P3
                </a>
              </li>
              <li>
                <a href="#phap-ly" className="hover:text-white transition-colors">
                  04. Giám sát Điều dưỡng & Pháp lý
                </a>
              </li>
              <li>
                <a href="#bang-gia" className="hover:text-white transition-colors">
                  05. Gói Dịch vụ 99k / 199k / 299k
                </a>
              </li>
              <li>
                <a href="#tai-chinh" className="hover:text-white transition-colors">
                  06. Thí điểm 15 Hộ & Tài chính 3 Năm
                </a>
              </li>
              <li>
                <a href="/qr" className="inline-flex items-center gap-1 text-[#F6D59E] hover:underline">
                  07. Trang Trình chiếu & Tải QR Website
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Dual QR Cards (Website Entry QR vs Survey Form QR) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="flex flex-col items-center rounded-2xl border border-white/15 bg-white/5 p-3.5 text-center">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#A4DFCE]">
                QR #1 • Mở Trang Web
              </span>
              <button
                type="button"
                onClick={() => setWebsiteQrOpen(true)}
                className="mt-2 rounded-xl bg-white p-2 shadow-sm hover:scale-[1.02] transition-transform cursor-pointer"
                title="Phóng lớn Mã QR Trang Web"
              >
                <img
                  src="/qr/gia-an-website-qr.svg"
                  alt="Mã QR truy cập trực tiếp Website GIA AN"
                  width={116}
                  height={116}
                  className="h-28 w-28 object-contain"
                />
              </button>
              <a
                href="/qr/gia-an-website-qr-card.png"
                download="gia-an-website-qr-card.png"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-white/85 hover:text-white"
              >
                <Download className="h-3.5 w-3.5 text-[#A4DFCE]" />
                Tải Thẻ QR In Ấn
              </a>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-white/15 bg-white/5 p-3.5 text-center">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#F6D59E]">
                QR #2 • Form Khảo Sát
              </span>
              <button
                type="button"
                onClick={() => setSurveyQrOpen(true)}
                className="mt-2 rounded-xl bg-white p-1.5 shadow-sm hover:scale-[1.02] transition-transform cursor-pointer"
                title="Mở biểu mẫu khảo sát 4 khu vực"
              >
                <img
                  src="/images/original/cien-survey-qr.jpg"
                  alt="Mã QR biểu mẫu khảo sát 4 khu vực GIA AN"
                  width={116}
                  height={116}
                  className="h-28 w-28 rounded-lg object-contain"
                />
              </button>
              <a
                href={SITE_CONFIG.surveyFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#F6D59E] hover:underline"
              >
                <QrCode className="h-3.5 w-3.5" />
                Mở Form Trực Tiếp
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Medical Disclaimer Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 md:grid-cols-2 text-xs text-white/75">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#F6D59E] mt-0.5" />
            <p>
              <strong className="text-white">Tuyên bố phạm vi chuyên môn:</strong>{" "}
              GIA AN là dịch vụ tư vấn cải thiện môi trường sống tại nhà theo
              Luật Khám bệnh, chữa bệnh 2023; hệ thống P1–P2–P3 là thứ tự ưu tiên
              cải tạo không gian, không phải phân loại cấp cứu y khoa và không
              thay thế khám chữa bệnh.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <Scale className="h-4 w-4 shrink-0 text-[#A4DFCE] mt-0.5" />
            <p>
              <strong className="text-white">Cam kết bảo mật & Minh bạch:</strong>{" "}
              100% hộ gia đình có văn bản đồng thuận và được bảo vệ dữ liệu cá
              nhân theo Nghị định 13/2023/NĐ-CP. Đăng ký pháp nhân kinh doanh
              trước thu phí; công khai 100% hoa hồng đối tác thiết bị (5–10%).
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60">
          <p>
            © 2026 Dự án GIA AN • Nhóm thực hiện: CIEN (Khoa Điều Dưỡng – Trường
            Đại học Văn Lang).
          </p>
          <p className="inline-flex items-center gap-1">
            Khởi đầu từ trái tim người Điều dưỡng{" "}
            <Heart className="h-3.5 w-3.5 text-[#C85A32] fill-[#C85A32]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
