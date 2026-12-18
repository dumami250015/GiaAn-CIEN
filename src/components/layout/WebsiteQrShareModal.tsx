"use client";

import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { QRCodeSVG } from "qrcode.react";
import { ArrowUpRight, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { useProjectActions } from "./ActionContext";
import { Button } from "@/components/ui/Button";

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
      // Ignore clipboard permission errors
    }
  };

  return (
    <Dialog.Root open={isWebsiteQrOpen} onOpenChange={setWebsiteQrOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-bg-footer/72 backdrop-blur-xs" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-lg)] border border-line-hair bg-bg-canvas p-6 sm:p-8 shadow-[var(--shadow-editorial)] focus:outline-none">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="type-label font-medium uppercase tracking-[0.14em] text-ink-muted">
                Chia sẻ cho người thân
              </p>
              <Dialog.Title className="mt-1.5 font-serif-editorial type-h3 text-ink-primary">
                Mã QR truy cập Website GIA AN
              </Dialog.Title>
              <Dialog.Description className="mt-1.5 type-ui text-ink-secondary">
                Quét bằng Camera điện thoại hoặc Zalo để xem Bản đồ an toàn mẫu
                và đăng ký 15 hộ thí điểm miễn phí tại TP.HCM.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Đóng hộp thoại mã QR"
              className="inline-flex min-h-11 min-w-11 -mr-2 -mt-2 items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:bg-bg-subtle/70 hover:text-ink-primary cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </Dialog.Close>
          </div>

          <div className="my-5 flex flex-col items-center border-y border-line-hair py-5">
            <div className="rounded-[var(--radius-md)] border border-line-hair bg-white p-4">
              <QRCodeSVG
                value={liveUrl}
                size={224}
                level="H"
                marginSize={2}
                fgColor="#1E2421"
                bgColor="#FFFFFF"
              />
            </div>
            <p className="mt-3 type-label text-ink-muted">
              {liveUrl.replace(/^https?:\/\//, "")}
            </p>
          </div>

          <div className="space-y-3">
            <Button variant="secondary" onClick={handleCopy} className="w-full">
              {copied ? "Đã sao chép đường dẫn!" : "Sao chép đường dẫn Website"}
            </Button>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <Button
                variant="ghost"
                href="/qr/gia-an-website-qr-2048.png"
                download="gia-an-website-qr-2048.png"
              >
                Tải PNG 2048px
              </Button>
              <Button
                variant="ghost"
                href="/qr/gia-an-website-qr.svg"
                download="gia-an-website-qr.svg"
              >
                Tải Vector SVG
              </Button>
              <Button
                variant="ghost"
                href="/qr"
                onClick={() => setWebsiteQrOpen(false)}
              >
                <span>Trình chiếu (/qr)</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </Button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
