"use client";

import React, { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { BrandWordmark } from "@/components/layout/BrandWordmark";
import { Button } from "@/components/ui/Button";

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
      // Ignore clipboard permission errors
    }
  };

  return (
    <main className="min-h-screen bg-bg-canvas text-ink-primary flex flex-col justify-between">
      {/* Top Minimal Header */}
      <header className="border-b border-line-hair py-3">
        <div className="editorial-container flex items-center justify-between gap-4">
          <a href="/" aria-label="Về trang chủ Gia An">
            <BrandWordmark />
          </a>

          <Button variant="ghost" href="/">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            <span>Quay lại trang chủ</span>
          </Button>
        </div>
      </header>

      {/* Auditorium QR Presentation Split */}
      <div className="editorial-container py-14 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col items-start sm:items-center lg:items-start">
            <div className="rounded-[var(--radius-lg)] border border-line-strong bg-white p-5 shadow-[var(--shadow-editorial)]">
              <QRCodeSVG
                value={liveUrl}
                size={280}
                level="H"
                marginSize={2}
                fgColor="#1E2421"
                bgColor="#FFFFFF"
                className="h-64 w-64 sm:h-72 sm:w-72"
              />
            </div>
            <p className="mt-4 type-label font-medium uppercase tracking-[0.14em] text-ink-muted">
              {liveUrl.replace(/^https?:\/\//, "")}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6 text-left">
            <p className="type-label font-medium uppercase tracking-[0.14em] text-brand-primary">
              Mã QR trình chiếu • {SITE_CONFIG.teamAttribution}
            </p>

            <h1 className="font-serif-editorial type-display text-ink-primary">
              Quét mã để trải nghiệm Bản đồ an toàn & đăng ký 15 hộ thí điểm
              miễn phí.
            </h1>

            <p className="max-w-[58ch] type-body text-ink-secondary">
              Mở Camera điện thoại hoặc trình quét QR trên Zalo hướng lên màn
              hình để khám phá mô hình 4 khu vực nguy cơ trong nhà phố, xem mẫu
              hồ sơ P1–P2–P3 và đăng ký suất khảo sát miễn phí tại TP.HCM.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button variant="primary" onClick={handleCopy} className="px-7">
                {copied
                  ? `Đã sao chép: ${liveUrl}`
                  : "Sao chép đường dẫn Website"}
              </Button>

              <Button variant="secondary" href="/#dang-ky-thi-diem">
                {SITE_CONFIG.primaryCtaLabel}
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line-hair pt-5">
              <Button
                variant="ghost"
                href="/qr/gia-an-website-qr-2048.png"
                download="gia-an-website-qr-2048.png"
              >
                <span>Tải PNG 2048px</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Button>
              <Button
                variant="ghost"
                href="/qr/gia-an-website-qr.svg"
                download="gia-an-website-qr.svg"
              >
                <span>Tải Vector SVG</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Button>
              <Button
                variant="ghost"
                href="/qr/gia-an-website-qr-card.png"
                download="gia-an-website-qr-card.png"
              >
                <span>Tải Thẻ QR In Ấn</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Minimal Attribution */}
      <footer className="border-t border-line-hair py-5">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-3 type-label text-ink-muted">
          <span>{SITE_CONFIG.tagline}</span>
          <span>{SITE_CONFIG.teamAttribution}</span>
        </div>
      </footer>
    </main>
  );
}
