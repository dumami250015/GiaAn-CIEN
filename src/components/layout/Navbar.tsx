"use client";

import React, { useState } from "react";
import { Menu, QrCode, ShieldCheck, Sparkles, Type, X } from "lucide-react";
import { useSeniorTextScale } from "@/hooks/useSeniorTextScale";
import { useProjectActions } from "./ActionContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Thực trạng", href: "#thuc-trang" },
  { label: "4 Khu vực", href: "#nguy-co" },
  { label: "Giải pháp P1–P3", href: "#giai-phap" },
  { label: "Bảng giá", href: "#bang-gia" },
  { label: "Tài chính", href: "#tai-chinh" },
  { label: "Đội ngũ", href: "#doi-ngu" },
];

export function Navbar() {
  const { isSeniorScale, toggleSeniorScale } = useSeniorTextScale();
  const { setWebsiteQrOpen, setSurveyQrOpen, navigateToForm } =
    useProjectActions();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-warm bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2 sm:gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white shadow-sm group-hover:bg-brand-primary-hover transition-colors">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="font-serif-editorial text-lg sm:text-xl font-bold tracking-tight text-brand-primary whitespace-nowrap">
                GIA AN
              </span>
              <span className="rounded-md bg-brand-accent-soft px-1.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-brand-accent">
                CIEN
              </span>
            </div>
            <p className="whitespace-nowrap text-[10px] sm:text-[11px] font-medium text-ink-muted">
              Khoa Điều Dưỡng • ĐH Văn Lang
            </p>
          </div>
        </a>

        {/* Desktop Anchor Links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden xl:flex items-center gap-4 2xl:gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] 2xl:text-sm font-medium text-ink-secondary hover:text-brand-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Senior Mode A+ | Website QR | Pilot | Survey */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleSeniorScale}
            title="Chế độ chữ lớn dễ đọc cho Ông Bà"
            aria-pressed={isSeniorScale}
            className={cn(
              "inline-flex items-center gap-1 rounded-xl border px-2.5 py-2 sm:px-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap",
              isSeniorScale
                ? "border-brand-primary bg-brand-primary text-white"
                : "border-border-warm bg-white text-ink-primary hover:bg-bg-subtle"
            )}
          >
            <Type className="h-3.5 w-3.5 shrink-0" />
            <span className="sm:hidden">{isSeniorScale ? "A+" : "A+"}</span>
            <span className="hidden sm:inline">
              {isSeniorScale ? "A+ Đang bật" : "A / A+"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setWebsiteQrOpen(true)}
            title="Hiển thị Mã QR truy cập trực tiếp Trang Web"
            aria-label="Mã QR truy cập trang web"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-brand-primary/25 bg-brand-primary-soft/70 p-2 sm:px-3 sm:py-2 text-xs font-semibold text-brand-primary hover:bg-brand-primary-soft transition-colors cursor-pointer"
          >
            <QrCode className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Mã QR Web</span>
          </button>

          <button
            type="button"
            onClick={() =>
              navigateToForm("family", "Đăng ký 15 hộ thí điểm miễn phí TP.HCM")
            }
            className="hidden md:inline-flex xl:hidden 2xl:inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-border-warm bg-white px-3 py-2 text-xs font-semibold text-ink-primary hover:border-brand-accent/40 hover:text-brand-accent transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand-accent" />
            Đăng ký Thí điểm
          </button>

          <button
            type="button"
            onClick={() => setSurveyQrOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-brand-primary px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-brand-primary-hover transition-colors cursor-pointer"
          >
            Khảo sát Nhà Ngay
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex xl:hidden items-center justify-center rounded-xl border border-border-warm bg-white p-2 text-ink-primary"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-border-warm bg-bg-card px-4 py-4 shadow-warm-md">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-primary hover:bg-bg-subtle"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-border-warm pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSurveyQrOpen(true);
              }}
              className="w-full rounded-xl bg-brand-primary px-4 py-3 text-sm font-semibold text-white"
            >
              Mở Biểu Mẫu Khảo Sát (3 phút)
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigateToForm(
                  "family",
                  "Đăng ký 15 hộ thí điểm miễn phí TP.HCM"
                );
              }}
              className="w-full rounded-xl border border-brand-accent/30 bg-brand-accent-soft px-4 py-3 text-sm font-semibold text-brand-accent"
            >
              Đăng ký Thí điểm 15 Hộ TP.HCM
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
