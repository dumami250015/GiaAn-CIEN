"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckSquare,
  Map,
  ShieldCheck,
  Square,
  UserCheck2,
} from "lucide-react";
import {
  PRIORITY_MEDICAL_DISCLAIMER,
  PRIORITY_SYSTEM_SPECS,
} from "@/data/cien-project-data";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const PRIORITY_CARD_STYLES = {
  P1: {
    badge: "bg-[#C53030] text-white",
    card: "border-[#F8B4B4] bg-[#FFF0F0]/75",
    accent: "text-[#C53030]",
  },
  P2: {
    badge: "bg-[#B76E12] text-white",
    card: "border-[#F6D59E] bg-[#FEF7EC]/80",
    accent: "text-[#B76E12]",
  },
  P3: {
    badge: "bg-[#18795B] text-white",
    card: "border-[#A4DFCE] bg-[#ECF8F4]/80",
    accent: "text-[#18795B]",
  },
};

type SampleTab = "map" | "checklist" | "assignee" | "followup";

export function DeliverablePreviewSection() {
  const [activeTab, setActiveTab] = useState<SampleTab>("checklist");
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({
    "P1-0": true,
    "P1-1": false,
    "P2-0": false,
    "P2-1": false,
    "P3-0": true,
    "P3-1": false,
  });

  const allTasks = PRIORITY_SYSTEM_SPECS.flatMap((spec) =>
    spec.concreteChecklist.map((item, idx) => ({
      id: `${spec.code}-${idx}`,
      code: spec.code,
      ...item,
    }))
  );

  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const safetyScore = Math.round(45 + (completedCount / allTasks.length) * 55);

  const toggleTask = (id: string) => {
    setCompletedTasks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="border-b border-border-warm bg-bg-subtle py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeading
          eyebrow="SẢN PHẨM BÀN GIAO CỐT LÕI"
          title="Bản đồ an toàn theo phòng & Hệ thống ưu tiên P1–P2–P3"
          description="Thay vì giao một tài liệu lý thuyết dài dòng, GIA AN bàn giao bộ hồ sơ hành động trực quan gồm 4 cấu phần rõ ràng, giúp cả ông bà và con cháu biết chính xác việc nào cần xử lý trước."
        />

        {/* Slide 15: 3 Priority Tiers P1 - P2 - P3 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRIORITY_SYSTEM_SPECS.map((spec, idx) => {
            const style = PRIORITY_CARD_STYLES[spec.code];
            return (
              <Reveal key={spec.code} delay={idx * 0.08}>
                <div
                  className={cn(
                    "flex h-full flex-col justify-between rounded-3xl border p-6 sm:p-7 shadow-warm-sm",
                    style.card
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded-xl px-3.5 py-1.5 font-serif-editorial text-lg font-bold shadow-sm",
                          style.badge
                        )}
                      >
                        {spec.code}
                      </span>
                      <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-secondary">
                        {spec.badgeText}
                      </span>
                    </div>

                    <h3
                      className={cn(
                        "mt-4 font-serif-editorial text-xl font-bold",
                        style.accent
                      )}
                    >
                      {spec.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-ink-primary">
                      {spec.slideExample}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {spec.expandedObjective}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Sample Handover Kit Preview */}
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-border-warm bg-bg-card shadow-warm-md">
            {/* Mockup Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-warm bg-[#132A2E] px-6 py-5 text-white">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#A4DFCE]">
                  BẢN XEM THỬ HỒ SƠ BÀN GIAO MẪU • HỘ GIA ĐÌNH CÔ CHÚ NGUYỄN (Q. BÌNH THẠNH)
                </span>
                <h3 className="mt-1 font-serif-editorial text-xl sm:text-2xl font-semibold">
                  Hồ sơ An toàn Môi trường Sống GIA AN (Đã duyệt bởi Cố vấn Điều dưỡng)
                </h3>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-2.5">
                <ShieldCheck className="h-6 w-6 text-[#A4DFCE]" />
                <div>
                  <p className="text-[11px] text-white/75">
                    Mức độ hoàn thành cải thiện mẫu
                  </p>
                  <p className="tabular-nums text-lg font-bold text-[#A4DFCE]">
                    {completedCount}/{allTasks.length} hạng mục ({safetyScore}% chỉ số an tâm)
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Deliverable Component Tabs (Slide 13 Deliverables) */}
            <div className="flex flex-wrap gap-2 border-b border-border-warm bg-bg-canvas px-6 py-3.5">
              {[
                {
                  id: "checklist" as const,
                  label: "1. Danh sách việc cần làm (P1–P3)",
                  icon: CheckSquare,
                },
                {
                  id: "map" as const,
                  label: "2. Bản đồ theo phòng",
                  icon: Map,
                },
                {
                  id: "assignee" as const,
                  label: "3. Người phụ trách & Ngân sách",
                  icon: UserCheck2,
                },
                {
                  id: "followup" as const,
                  label: "4. Lịch kiểm tra lại (7–14 ngày)",
                  icon: CalendarClock,
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                      active
                        ? "bg-brand-primary text-white shadow-sm"
                        : "bg-white text-ink-secondary border border-border-warm hover:bg-bg-subtle"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Body */}
            <div className="p-6 sm:p-8">
              {activeTab === "checklist" && (
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm text-ink-muted mb-3">
                    💡 Bấm tick thử vào từng hạng mục để trải nghiệm cách gia
                    đình theo dõi tiến độ cải thiện ngôi nhà:
                  </p>
                  {allTasks.map((item) => {
                    const checked = !!completedTasks[item.id];
                    const style = PRIORITY_CARD_STYLES[item.code];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleTask(item.id)}
                        className={cn(
                          "flex w-full items-start sm:items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer",
                          checked
                            ? "border-brand-primary/30 bg-brand-primary-soft/35"
                            : "border-border-warm bg-bg-canvas hover:bg-white"
                        )}
                      >
                        <div className="flex items-start gap-3.5">
                          {checked ? (
                            <CheckSquare className="h-5 w-5 shrink-0 text-brand-primary mt-0.5" />
                          ) : (
                            <Square className="h-5 w-5 shrink-0 text-ink-muted mt-0.5" />
                          )}
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={cn(
                                  "rounded-md px-2 py-0.5 text-xs font-bold",
                                  style.badge
                                )}
                              >
                                {item.code}
                              </span>
                              <span className="text-xs font-semibold text-ink-muted">
                                {item.room}
                              </span>
                            </div>
                            <p
                              className={cn(
                                "mt-1 text-sm sm:text-base font-medium",
                                checked
                                  ? "line-through text-ink-muted"
                                  : "text-ink-primary"
                              )}
                            >
                              {item.task}
                            </p>
                          </div>
                        </div>

                        <span className="hidden sm:inline-block shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-secondary border border-border-warm">
                          {item.estimatedBudget}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {activeTab === "map" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#F8B4B4] bg-[#FFF0F0]/70 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-ink-primary">
                        Phòng 01: Nhà tắm & WC tầng trệt
                      </span>
                      <span className="rounded-lg bg-[#C53030] px-2.5 py-1 text-xs font-bold text-white">
                        Ghim P1 • Xử lý sớm
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-secondary">
                      Vị trí nguy cơ: Gạch men bóng vùng vòi sen & khoảng trống
                      bên phải bồn cầu chưa có điểm tỳ tay khi đứng dậy.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#F6D59E] bg-[#FEF7EC]/80 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-ink-primary">
                        Phòng 02: Cầu thang & Lối đi bếp
                      </span>
                      <span className="rounded-lg bg-[#B76E12] px-2.5 py-1 text-xs font-bold text-white">
                        Ghim P2 • Kế tiếp
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-secondary">
                      Vị trí nguy cơ: 3 bậc thang cuối thiếu ánh sáng đêm & dây
                      ấm siêu tốc vắt ngang lối vào bàn ăn.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#A4DFCE] bg-[#ECF8F4]/80 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-ink-primary">
                        Phòng 03: Phòng ngủ Ông Bà lầu 1
                      </span>
                      <span className="rounded-lg bg-[#18795B] px-2.5 py-1 text-xs font-bold text-white">
                        Ghim P3 • Tối ưu
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-secondary">
                      Vị trí tối ưu: Bố trí lại kệ đầu giường ngang tầm tay với,
                      bổ sung đèn cảm ứng chân giường dẫn hướng ban đêm.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-brand-primary/25 bg-brand-primary-soft/50 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-ink-primary">
                        Phòng 04: Phòng khách chính
                      </span>
                      <span className="rounded-lg bg-brand-primary px-2.5 py-1 text-xs font-bold text-white">
                        Đạt chuẩn An toàn
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-secondary">
                      Lối đi thông thoáng ≥ 90cm, đủ ánh sáng tự nhiên ban ngày,
                      ghế ngồi có tay vịn vững chắc.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "assignee" && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border-warm text-xs uppercase text-ink-muted">
                        <th className="py-3 pr-4">Ưu tiên</th>
                        <th className="py-3 pr-4">Hạng mục cụ thể</th>
                        <th className="py-3 pr-4">Người phụ trách trong nhà</th>
                        <th className="py-3">Chi phí tham khảo minh bạch</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-warm">
                      {allTasks.map((item) => (
                        <tr key={item.id}>
                          <td className="py-3.5 pr-4 font-bold text-brand-primary">
                            {item.code}
                          </td>
                          <td className="py-3.5 pr-4 font-medium text-ink-primary">
                            {item.task}
                          </td>
                          <td className="py-3.5 pr-4 text-ink-secondary">
                            {item.assignee}
                          </td>
                          <td className="py-3.5 tabular-nums font-semibold text-ink-primary">
                            {item.estimatedBudget}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "followup" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-border-warm bg-bg-canvas p-5">
                    <span className="text-xs font-bold uppercase text-brand-primary">
                      Ngày 01 • Bàn giao
                    </span>
                    <h4 className="mt-1.5 font-semibold text-ink-primary">
                      Gửi Hồ sơ P1–P3 đã duyệt
                    </h4>
                    <p className="mt-1 text-sm text-ink-secondary">
                      Giải thích cặn kẽ qua Zalo để cả con cháu và ông bà đồng
                      thuận hạng mục P1 trước tiên.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-brand-primary/30 bg-brand-primary-soft/50 p-5">
                    <span className="text-xs font-bold uppercase text-brand-primary">
                      Ngày 07 • Nhắc & Gỡ vướng
                    </span>
                    <h4 className="mt-1.5 font-semibold text-ink-primary">
                      Kiểm tra tiến độ lắp đặt P1
                    </h4>
                    <p className="mt-1 text-sm text-ink-secondary">
                      Hỗ trợ hướng dẫn chọn đúng độ cao lắp tay vịn phù hợp tầm
                      vóc thực tế của ông/bà.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-brand-accent/30 bg-brand-accent-soft/50 p-5">
                    <span className="text-xs font-bold uppercase text-brand-accent">
                      Ngày 14 • Đánh giá chuyển đổi
                    </span>
                    <h4 className="mt-1.5 font-semibold text-ink-primary">
                      Ghi nhận hoàn thành ≥1 cải thiện
                    </h4>
                    <p className="mt-1 text-sm text-ink-secondary">
                      Cập nhật hồ sơ an toàn hộ gia đình và lắng nghe mức độ tự
                      tin của ông bà sau cải tạo.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Mandatory Medical Disclaimer Footnote from Slide 15 */}
        <Reveal>
          <div className="flex items-start sm:items-center gap-3.5 rounded-2xl border border-[#F6D59E] bg-white px-5 py-4 text-xs sm:text-sm text-ink-primary shadow-warm-sm">
            <AlertTriangle className="h-5 w-5 shrink-0 text-[#B76E12]" />
            <p>
              <strong>Lưu ý chuyên môn bắt buộc:</strong>{" "}
              {PRIORITY_MEDICAL_DISCLAIMER}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
