"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useSeniorTextScale } from "@/hooks/useSeniorTextScale";
import { CALM_EASE } from "@/components/ui/MotionPrimitives";
import { BrandWordmark } from "./BrandWordmark";
import { useProjectActions } from "./ActionContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Thực trạng", href: "#thuc-trang" },
  { label: "Giải pháp", href: "#giai-phap" },
  { label: "Quy trình", href: "#quy-trinh" },
  { label: "FAQ", href: "#hoi-dap" },
  { label: "Hồ sơ minh bạch", href: "#ho-so-minh-bach" },
];

export function Navbar() {
  const { isSeniorScale, toggleSeniorScale } = useSeniorTextScale();
  const { setSurveyQrOpen, navigateToForm } = useProjectActions();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line-hair bg-bg-canvas/92 backdrop-blur-md">
      <div className="editorial-container flex h-20 items-center justify-between gap-4">
        {/* Pure Typographic Brand Wordmark */}
        <a
          href="#top"
          className="shrink-0 focus:outline-none transition-opacity duration-200 hover:opacity-80"
        >
          <BrandWordmark />
        </a>

        {/* Minimalist 5-Chapter Navigation */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-8 xl:gap-10"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap text-[14.5px] font-normal text-ink-secondary transition-colors duration-200 hover:text-ink-primary after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-ink-primary after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Subtle A+ Text Toggle + Single Primary CTA */}
        <div className="flex shrink-0 items-center gap-5">
          <button
            type="button"
            onClick={toggleSeniorScale}
            title="Chế độ chữ lớn dễ đọc cho Ông Bà"
            aria-pressed={isSeniorScale}
            className={cn(
              "text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap",
              isSeniorScale
                ? "text-brand-primary underline underline-offset-4"
                : "text-ink-muted hover:text-ink-primary"
            )}
          >
            {isSeniorScale ? "Cỡ chữ A+" : "A+"}
          </button>

          <button
            type="button"
            onClick={() =>
              navigateToForm("family", "Đăng ký 15 hộ thí điểm miễn phí TP.HCM")
            }
            className="hidden sm:inline-flex items-center whitespace-nowrap rounded-full bg-brand-primary px-5 py-2.5 text-sm font-medium text-bg-canvas transition-colors duration-300 hover:bg-brand-primary-hover cursor-pointer"
          >
            Đăng ký tư vấn
          </button>

          {/* Bare Mobile Hamburger (No Box Wrapper) */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex lg:hidden items-center justify-center p-1.5 text-ink-primary cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" strokeWidth={1.5} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Seamless Hairline Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: CALM_EASE }}
            className="lg:hidden overflow-hidden border-t border-line-hair bg-bg-canvas"
          >
            <div className="editorial-container py-6">
              <nav className="divide-y divide-line-hair">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-baseline justify-between py-3.5 text-base text-ink-primary"
                  >
                    <span>{item.label}</span>
                    <span className="font-serif-editorial text-xs italic text-ink-muted tabular-nums">
                      0{idx + 2}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 flex flex-col gap-3 border-t border-line-hair pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigateToForm(
                      "family",
                      "Đăng ký 15 hộ thí điểm miễn phí TP.HCM"
                    );
                  }}
                  className="w-full rounded-full bg-brand-primary px-5 py-3 text-sm font-medium text-bg-canvas cursor-pointer"
                >
                  Đăng ký tư vấn & Thí điểm 15 hộ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setSurveyQrOpen(true);
                  }}
                  className="w-full py-2 text-center text-sm font-medium text-ink-secondary underline underline-offset-4 cursor-pointer"
                >
                  Mở biểu mẫu khảo sát trực tuyến (3 phút)
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
