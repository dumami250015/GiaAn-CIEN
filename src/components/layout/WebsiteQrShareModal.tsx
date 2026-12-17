"use client";

import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  QrCode,
  Sparkles,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { useProjectActions } from "./ActionContext";

export function WebsiteQrShareModal() {
  const { isWebsiteQrOpen, setWebsiteQrOpen } = useProjectActions();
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
      // Fallback ignored
    }
  };

  return (
    <Dialog.Root open={isWebsiteQrOpen} onOpenChange={setWebsiteQrOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#132A2E]/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-8 shadow-warm-md focus:outline-none">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary-soft px-3 py-1 text-xs font-semibold text-brand-primary">
                <QrCode className="h-3.5 w-3.5" />
                MÃ QR TRUY CẬP TRỰC TIẾP WEBSITE
              </span>
              <Dialog.Title className="mt-2 font-serif-editorial text-2xl font-semibold text-ink-primary">
                Quét mã để mở Trang Web GIA AN
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-ink-secondary">
                Dùng Zalo hoặc Camera điện thoại quét từ xa để truy cập ngay hồ
                sơ dự án của Nhóm CIEN – Khoa Điều Dưỡng ĐH Văn Lang.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Đóng hộp thoại"
              className="rounded-full p-2 text-ink-muted hover:bg-bg-subtle hover:text-ink-primary transition-colors"
            >
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>

          {/* High-contrast ISO Level-H QR Presentation Frame */}
          <div className="mt-6 flex flex-col items-center rounded-2xl border-2 border-brand-primary/25 bg-[#FAF8F5] p-6">
            <div className="relative rounded-2xl bg-white p-4 shadow-warm-sm border border-border-warm">
              <QRCodeSVG
                value={liveUrl}
                size={248}
                level="H"
                marginSize={2}
                fgColor="#0B3B36"
                bgColor="#FFFFFF"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="rounded-lg border-2 border-brand-primary bg-white px-2.5 py-0.5 text-xs font-bold tracking-wider text-brand-primary shadow-sm">
                  GIA AN
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-full bg-brand-primary-soft px-4 py-1.5 text-sm font-semibold text-brand-primary">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span className="truncate max-w-[260px] sm:max-w-xs">
                {liveUrl.replace(/^https?:\/\//, "")}
              </span>
            </div>
          </div>

          {/* Quick Actions: Copy Link + Download Print Assets */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-3 text-sm font-semibold text-white hover:bg-brand-primary-hover transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Đã sao chép Link!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Sao chép Link Website
                </>
              )}
            </button>

            <a
              href="/qr/gia-an-website-qr-2048.png"
              download="gia-an-website-qr-2048.png"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-warm bg-bg-canvas px-4 py-3 text-sm font-semibold text-ink-primary hover:bg-bg-subtle transition-colors"
            >
              <Download className="h-4 w-4 text-brand-primary" />
              Tải QR 2048px (PNG)
            </a>

            <a
              href="/qr/gia-an-website-qr.svg"
              download="gia-an-website-qr.svg"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-warm bg-bg-canvas px-4 py-3 text-sm font-semibold text-ink-primary hover:bg-bg-subtle transition-colors"
            >
              <Download className="h-4 w-4 text-brand-accent" />
              Tải QR In Ấn (SVG)
            </a>

            <a
              href="/qr"
              onClick={() => setWebsiteQrOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-primary/25 bg-brand-primary-soft/60 px-4 py-3 text-sm font-semibold text-brand-primary hover:bg-brand-primary-soft transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              Chế độ Trình chiếu (/qr)
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
