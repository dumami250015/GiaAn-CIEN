"use client";

import React, { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  QrCode,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";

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
    <main className="min-h-screen bg-[#132A2E] text-white flex flex-col justify-between px-4 py-8 sm:px-8">
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại Trang chủ GIA AN
        </a>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-3.5 py-1.5 text-xs font-semibold text-[#A4DFCE]">
          <ShieldCheck className="h-4 w-4" />
          Nhóm CIEN • Khoa Điều Dưỡng ĐH Văn Lang
        </span>
      </div>

      {/* Center Auditorium Presentation Card */}
      <div className="mx-auto my-10 w-full max-w-4xl rounded-3xl border border-white/15 bg-[#FAF8F5] p-6 sm:p-10 lg:p-12 text-ink-primary shadow-2xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Huge Scannable QR */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative rounded-3xl border-4 border-brand-primary bg-white p-5 shadow-warm-md">
              <QRCodeSVG
                value={liveUrl}
                size={296}
                level="H"
                marginSize={2}
                fgColor="#0B3B36"
                bgColor="#FFFFFF"
                className="h-64 w-64 sm:h-72 sm:w-72"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="rounded-xl border-2 border-brand-primary bg-white px-3 py-1 text-sm font-bold tracking-wider text-brand-primary shadow-sm">
                  GIA AN
                </span>
              </div>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-primary-soft px-4 py-1.5 text-sm font-bold text-brand-primary">
              <Sparkles className="h-4 w-4" />
              <span>{liveUrl.replace(/^https?:\/\//, "")}</span>
            </div>
          </div>

          {/* Right Instructions & Downloadable Print Assets */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-accent">
              <QrCode className="h-3.5 w-3.5" />
              MÃ QR TRUY CẬP TRỰC TIẾP TRANG WEB
            </span>

            <h1 className="font-serif-editorial text-3xl sm:text-4xl font-bold leading-tight text-ink-primary">
              Quét mã để truy cập Website Dự án GIA AN
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-ink-secondary">
              Mở <strong>Camera điện thoại</strong> hoặc trình quét QR của{" "}
              <strong>Zalo</strong> hướng lên màn hình để xem toàn bộ hồ sơ dự
              án, sơ đồ 4 khu vực nguy cơ, bản đồ mẫu P1–P2–P3 và đăng ký thí
              điểm 15 hộ miễn phí tại TP.HCM.
            </p>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-primary px-5 py-3.5 text-sm font-semibold text-white hover:bg-brand-primary-hover transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Đã sao chép: {liveUrl}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Sao chép Link Truy cập Website
                  </>
                )}
              </button>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <a
                  href="/qr/gia-an-website-qr-2048.png"
                  download="gia-an-website-qr-2048.png"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-border-warm bg-white px-3 py-3 text-xs font-semibold text-ink-primary hover:bg-bg-subtle"
                >
                  <Download className="h-3.5 w-3.5 text-brand-primary" />
                  PNG 2048px
                </a>
                <a
                  href="/qr/gia-an-website-qr.svg"
                  download="gia-an-website-qr.svg"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-border-warm bg-white px-3 py-3 text-xs font-semibold text-ink-primary hover:bg-bg-subtle"
                >
                  <Download className="h-3.5 w-3.5 text-brand-accent" />
                  Vector SVG
                </a>
                <a
                  href="/qr/gia-an-website-qr-card.png"
                  download="gia-an-website-qr-card.png"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-border-warm bg-white px-3 py-3 text-xs font-semibold text-ink-primary hover:bg-bg-subtle"
                >
                  <Download className="h-3.5 w-3.5 text-[#18795B]" />
                  Thẻ QR In Ấn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Caption */}
      <p className="text-center text-xs text-white/65">
        {SITE_CONFIG.tagline} • {SITE_CONFIG.locationAndDate}
      </p>
    </main>
  );
}
