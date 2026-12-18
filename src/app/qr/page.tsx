"use client";

import React, { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { BrandWordmark } from "@/components/layout/BrandWordmark";

export default function WebsiteQrPresentationPage() {
  const [liveUrl, setLiveUrl] = useState(SITE_CONFIG.defaultSiteUrl);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.location.origin &&
      !window.location.origin.includes("localhost")
    ) {
      setLiveUrl(window.location.origin);
    }
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(liveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <main className="min-h-screen bg-bg-canvas text-ink-primary flex flex-col justify-between">
      {/* Top Minimal Header */}
      <header className="border-b border-line-hair">
        <div className="editorial-container flex h-20 items-center justify-between gap-4">
          <a href="/" className="focus:outline-none">
            <BrandWordmark />
          </a>

          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Quay lại trang chủ</span>
          </a>
        </div>
      </header>

      {/* Center Unboxed Editorial Auditorium Split */}
      <div className="editorial-container py-16 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col items-start sm:items-center lg:items-start">
            <div className="bg-bg-elevated p-5 border border-line-hair">
              <QRCodeSVG
                value={liveUrl}
                size={288}
                level="H"
                marginSize={2}
                fgColor="#1E2421"
                bgColor="#FFFFFF"
                className="h-64 w-64 sm:h-72 sm:w-72"
              />
            </div>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              {liveUrl.replace(/^https?:\/\//, "")}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6 text-left">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
              Mã QR trình chiếu • Nhóm CIEN (Khoa Điều Dưỡng ĐH Văn Lang)
            </p>

            <h1 className="font-serif-editorial text-3xl sm:text-5xl font-normal leading-[1.15] tracking-[-0.015em] text-ink-primary">
              Quét mã để truy cập trực tiếp hồ sơ dự án Gia An.
            </h1>

            <p className="max-w-[56ch] text-base sm:text-[17px] leading-[1.76] text-ink-secondary">
              Mở Camera điện thoại hoặc trình quét QR trên Zalo hướng lên màn
              hình để xem đầy đủ phân tích 4 khu vực nguy cơ, Bản đồ ưu tiên
              P1–P2–P3, hồ sơ minh bạch tài chính và đăng ký 15 hộ thí điểm miễn
              phí tại TP.HCM.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-full bg-brand-accent px-7 py-3.5 text-sm sm:text-[15px] font-medium text-white transition-colors hover:bg-brand-accent-hover cursor-pointer"
              >
                {copied ? `Đã sao chép: ${liveUrl}` : "Sao chép đường dẫn Website"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line-hair pt-6 text-sm font-medium text-ink-secondary">
              <a
                href="/qr/gia-an-website-qr-2048.png"
                download="gia-an-website-qr-2048.png"
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-ink-primary"
              >
                Tải PNG 2048px
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="/qr/gia-an-website-qr.svg"
                download="gia-an-website-qr.svg"
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-ink-primary"
              >
                Tải Vector SVG
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="/qr/gia-an-website-qr-card.png"
                download="gia-an-website-qr-card.png"
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-ink-primary"
              >
                Tải Thẻ QR In Ấn
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Minimal Attribution */}
      <footer className="border-t border-line-hair py-6">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
          <span>{SITE_CONFIG.tagline}</span>
          <span>{SITE_CONFIG.locationAndDate}</span>
        </div>
      </footer>
    </main>
  );
}
