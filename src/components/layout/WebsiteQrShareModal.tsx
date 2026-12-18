"use client";

import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { QRCodeSVG } from "qrcode.react";
import { ArrowUpRight, X } from "lucide-react";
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
        <Dialog.Overlay className="fixed inset-0 z-50 bg-bg-footer/70 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg border border-line-hair bg-bg-canvas p-7 sm:p-9 focus:outline-none">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Truy cập trực tiếp Website
              </p>
              <Dialog.Title className="mt-2 font-serif-editorial text-2xl font-normal text-ink-primary">
                Mã QR Dự án GIA AN
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Quét bằng Camera điện thoại hoặc Zalo để mở nhanh hồ sơ dự án
                của Nhóm CIEN – Khoa Điều Dưỡng ĐH Văn Lang.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Đóng hộp thoại"
              className="p-1 text-ink-muted transition-colors hover:text-ink-primary cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </Dialog.Close>
          </div>

          <div className="my-6 flex flex-col items-center border-y border-line-hair py-6">
            <div className="bg-bg-elevated p-4">
              <QRCodeSVG
                value={liveUrl}
                size={236}
                level="H"
                marginSize={2}
                fgColor="#1E2421"
                bgColor="#FFFFFF"
              />
            </div>
            <p className="mt-3 text-xs tracking-wide text-ink-muted">
              {liveUrl.replace(/^https?:\/\//, "")}
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleCopy}
              className="w-full rounded-full bg-brand-primary px-5 py-3 text-sm font-medium text-bg-canvas transition-colors hover:bg-brand-primary-hover cursor-pointer"
            >
              {copied ? "Đã sao chép đường dẫn!" : "Sao chép đường dẫn Website"}
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-medium text-ink-secondary">
              <a
                href="/qr/gia-an-website-qr-2048.png"
                download="gia-an-website-qr-2048.png"
                className="underline underline-offset-4 hover:text-ink-primary"
              >
                Tải PNG 2048px
              </a>
              <a
                href="/qr/gia-an-website-qr.svg"
                download="gia-an-website-qr.svg"
                className="underline underline-offset-4 hover:text-ink-primary"
              >
                Tải Vector SVG
              </a>
              <a
                href="/qr"
                onClick={() => setWebsiteQrOpen(false)}
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-ink-primary"
              >
                Chế độ trình chiếu (/qr)
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
