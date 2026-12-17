"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, ClipboardCheck, Smartphone, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { useProjectActions } from "./ActionContext";

export function QrSurveyModal() {
  const { isSurveyQrOpen, setSurveyQrOpen } = useProjectActions();

  return (
    <Dialog.Root open={isSurveyQrOpen} onOpenChange={setSurveyQrOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#132A2E]/70 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border-warm bg-bg-card p-6 sm:p-7 shadow-warm-md focus:outline-none">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent-soft px-3 py-1 text-xs font-semibold text-brand-accent">
                <ClipboardCheck className="h-3.5 w-3.5" />
                BIỂU MẪU KHẢO SÁT 4 KHU VỰC (3 PHÚT)
              </span>
              <Dialog.Title className="mt-2 font-serif-editorial text-2xl font-semibold text-ink-primary">
                Trải nghiệm Khảo sát Thông minh
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-ink-secondary">
                Quét mã QR gốc của nhóm CIEN hoặc bấm nút bên dưới nếu bạn đang
                xem trang web trực tiếp trên điện thoại.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Đóng"
              className="rounded-full p-2 text-ink-muted hover:bg-bg-subtle hover:text-ink-primary transition-colors"
            >
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>

          <div className="mt-5 flex flex-col items-center rounded-2xl border border-border-warm bg-[#FAF8F5] p-5">
            <img
              src="/images/original/cien-survey-qr.jpg"
              alt="Mã QR biểu mẫu khảo sát thực tế dự án GIA AN - Nhóm CIEN"
              width={240}
              height={240}
              className="h-56 w-56 rounded-2xl border border-border-warm bg-white object-contain p-2 shadow-warm-sm"
            />
            <p className="mt-3 text-center text-xs text-ink-muted">
              Mã QR chính thức từ Slide 14 • Ghi nhận thực tế 4 khu vực trong nhà
            </p>
          </div>

          <div className="mt-5 space-y-2.5">
            <a
              href={SITE_CONFIG.surveyFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3.5 text-sm font-semibold text-white hover:bg-brand-primary-hover transition-colors shadow-sm"
            >
              <Smartphone className="h-4 w-4" />
              Điền Biểu Mẫu Ngay Trên Thiết Bị Này
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="text-center text-xs text-ink-muted">
              100% thông tin khảo sát được đồng thuận & bảo mật theo Nghị định
              13/2023/NĐ-CP.
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
