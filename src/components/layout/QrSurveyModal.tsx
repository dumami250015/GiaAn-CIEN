"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/cien-project-data";
import { useProjectActions } from "./ActionContext";
import { Button } from "@/components/ui/Button";

export function QrSurveyModal() {
  const { isSurveyQrOpen, setSurveyQrOpen } = useProjectActions();

  return (
    <Dialog.Root open={isSurveyQrOpen} onOpenChange={setSurveyQrOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-bg-footer/72 backdrop-blur-xs" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-lg)] border border-line-hair bg-bg-canvas p-6 sm:p-8 shadow-[var(--shadow-editorial)] focus:outline-none">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="type-label font-medium uppercase tracking-[0.14em] text-ink-muted">
                Biểu mẫu khảo sát 4 khu vực
              </p>
              <Dialog.Title className="mt-1.5 font-serif-editorial type-h3 text-ink-primary">
                Gửi hiện trạng ngôi nhà trong 3 phút
              </Dialog.Title>
              <Dialog.Description className="mt-1.5 type-ui text-ink-secondary">
                Quét mã QR của nhóm CIEN hoặc bấm mở trực tiếp nếu bạn đang xem
                trên điện thoại.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Đóng hộp thoại khảo sát"
              className="inline-flex min-h-11 min-w-11 -mr-2 -mt-2 items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:bg-bg-subtle/70 hover:text-ink-primary cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </Dialog.Close>
          </div>

          <div className="my-5 flex flex-col items-center border-y border-line-hair py-5">
            <img
              src="/images/original/cien-survey-qr.jpg"
              alt="Mã QR biểu mẫu khảo sát thực tế 4 khu vực dự án GIA AN — Nhóm CIEN"
              width={216}
              height={216}
              loading="lazy"
              decoding="async"
              className="h-48 w-48 rounded-[var(--radius-md)] border border-line-hair bg-white object-contain p-2"
            />
            <p className="mt-3 text-center type-label text-ink-muted">
              Khảo sát Nhà tắm, Cầu thang, Bếp & Lối đi, Phòng ngủ
            </p>
          </div>

          <div className="space-y-3">
            <Button
              variant="primary"
              href={SITE_CONFIG.surveyFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <span>Mở biểu mẫu trực tiếp trên điện thoại</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </Button>
            <p className="text-center type-label text-ink-muted">
              Dữ liệu được bảo mật theo quy trình Đồng ý có hiểu biết (Nghị định
              13/2023/NĐ-CP).
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
