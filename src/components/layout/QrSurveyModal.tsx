"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { useProjectActions } from "./ActionContext";

export function QrSurveyModal() {
  const { isSurveyQrOpen, setSurveyQrOpen } = useProjectActions();

  return (
    <Dialog.Root open={isSurveyQrOpen} onOpenChange={setSurveyQrOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-bg-footer/70 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-line-hair bg-bg-canvas p-7 sm:p-9 focus:outline-none">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                Biểu mẫu khảo sát 4 khu vực
              </p>
              <Dialog.Title className="mt-2 font-serif-editorial text-2xl font-normal text-ink-primary">
                Khảo sát không gian sống trong 3 phút
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Quét mã QR chính thức của nhóm CIEN hoặc mở trực tiếp biểu mẫu
                nếu bạn đang sử dụng điện thoại.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Đóng"
              className="p-1 text-ink-muted transition-colors hover:text-ink-primary cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </Dialog.Close>
          </div>

          <div className="my-6 flex flex-col items-center border-y border-line-hair py-6">
            <img
              src="/images/original/cien-survey-qr.jpg"
              alt="Mã QR biểu mẫu khảo sát thực tế dự án GIA AN - Nhóm CIEN"
              width={232}
              height={232}
              className="h-52 w-52 bg-bg-elevated object-contain p-2.5"
            />
            <p className="mt-3 text-center text-xs text-ink-muted">
              Ghi nhận thực trạng Nhà tắm, Cầu thang, Bếp & Lối đi, Phòng ngủ
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={SITE_CONFIG.surveyFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-5 py-3.5 text-sm font-medium text-bg-canvas transition-colors hover:bg-brand-primary-hover"
            >
              <span>Điền biểu mẫu trực tiếp trên thiết bị này</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <p className="text-center text-xs leading-relaxed text-ink-muted">
              Thông tin được đồng thuận & bảo mật theo Nghị định 13/2023/NĐ-CP.
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
