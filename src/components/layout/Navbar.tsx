"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandWordmark } from "./BrandWordmark";
import { useProjectActions } from "./ActionContext";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { id: "khu-vuc-nguy-co", label: "4 khu vực nguy cơ", href: "#khu-vuc-nguy-co" },
  { id: "quy-trinh", label: "Quy trình", href: "#quy-trinh" },
  { id: "ban-nhan-duoc-gi", label: "Hồ sơ mẫu", href: "#ban-nhan-duoc-gi" },
  { id: "bang-gia", label: "Chi phí", href: "#bang-gia" },
  { id: "hoi-dap", label: "Hỏi đáp", href: "#hoi-dap" },
];

const SCROLLSPY_IDS = [
  "thuc-trang",
  "khu-vuc-nguy-co",
  "quy-trinh",
  "ban-nhan-duoc-gi",
  "bang-gia",
  "uy-tin-phap-ly",
  "hoi-dap",
  "dang-ky-thi-diem",
];

export function Navbar() {
  const { scrollToPilotForm } = useProjectActions();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setIsCompact(scrollY > 36);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setScrollProgress(ratio);

      // Determine active section via viewport offset
      let current = "";
      const probeY = scrollY + 160;
      for (const id of SCROLLSPY_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      // Map adjacent sections cleanly onto the 5 primary nav links
      if (current === "thuc-trang") current = "khu-vuc-nguy-co";
      if (current === "uy-tin-phap-ly") current = "hoi-dap";
      setActiveId(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "site-header sticky top-0 z-40 w-full border-b border-line-hair bg-bg-canvas/95 backdrop-blur-md",
        isCompact ? "py-2" : "py-3.5"
      )}
    >
      <div className="editorial-container flex items-center justify-between gap-3">
        <a
          href="#top"
          aria-label="GIA AN — Mái Ấm Bình Yên (Về đầu trang)"
          className="shrink-0 transition-opacity duration-200 hover:opacity-85"
        >
          <BrandWordmark />
        </a>

        {/* Desktop 5-Link Scrollspy Navigation */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center whitespace-nowrap type-ui transition-colors duration-200",
                  isActive
                    ? "font-medium text-brand-primary"
                    : "font-normal text-ink-secondary hover:text-ink-primary"
                )}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-1.5 h-[1.5px] origin-left bg-brand-primary transition-transform duration-250",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Always-Visible Primary CTA + Mobile Menu Trigger (Fits 360px cleanly, >= 44x44px) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Button
            variant="primary"
            onClick={() => scrollToPilotForm()}
            className="px-3.5 sm:px-5 py-2 text-[0.8125rem] sm:text-[0.9375rem]"
          >
            <span className="sm:hidden">Đăng ký</span>
            <span className="hidden sm:inline">Đăng ký thí điểm miễn phí</span>
          </Button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex lg:hidden min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-ink-primary transition-colors hover:bg-bg-subtle/70 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" strokeWidth={1.6} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (CSS-driven, instantaneous & reliable) */}
      {mobileMenuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="nav-drawer-enter lg:hidden border-t border-line-hair bg-bg-canvas mt-2"
        >
          <div className="editorial-container py-4">
            <nav aria-label="Điều hướng di động" className="divide-y divide-line-hair">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center justify-between py-2.5 type-body",
                      isActive
                        ? "font-medium text-brand-primary"
                        : "text-ink-primary"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="type-label text-ink-muted tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}

              <a
                href="/doi-tac"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-12 items-center justify-between py-2.5 type-ui text-ink-secondary"
              >
                <span>Hồ sơ Đối tác & Nhà đầu tư</span>
                <span className="type-label text-brand-primary">/doi-tac →</span>
              </a>
            </nav>
          </div>
        </div>
      ) : null}

      {/* Ultra-thin 2px Reading Progress Bar at Bottom Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-brand-accent"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
