"use client";

import React, { useState } from "react";
import { AlertCircle, Check } from "lucide-react";
import {
  CLINICAL_GLOSSARY,
  DELIVERABLE_TASKS,
  SAMPLE_ROOM_DOSSIERS,
} from "@/data/cien-project-data";
import type { PriorityCode, SampleRoomDossier } from "@/types/project";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { TermTooltip } from "@/components/ui/TermTooltip";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { RoomTabs, ROOM_TABS } from "@/components/ui/RoomTabs";
import { InlineDisclosure } from "@/components/ui/InlineDisclosure";
import { cn } from "@/lib/utils";

type FilterValue = "ALL" | PriorityCode;

const FILTER_TABS: { value: FilterValue; label: string; count: number }[] = [
  { value: "ALL", label: "Tất cả hạng mục", count: DELIVERABLE_TASKS.length },
  {
    value: "P1",
    label: "P1 Khẩn cấp",
    count: DELIVERABLE_TASKS.filter((t) => t.priority === "P1").length,
  },
  {
    value: "P2",
    label: "P2 Quan trọng",
    count: DELIVERABLE_TASKS.filter((t) => t.priority === "P2").length,
  },
  {
    value: "P3",
    label: "P3 Bổ sung",
    count: DELIVERABLE_TASKS.filter((t) => t.priority === "P3").length,
  },
];

function RoomDossierContent({ room: activeRoom }: { room: SampleRoomDossier }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
            {/* Left 5 Cols: After Renovation Illustration & Budget Meta */}
            <div className="lg:col-span-5 space-y-4">
              <div className="overflow-hidden rounded-[var(--radius-md)] border border-line-hair bg-bg-sand">
                <img
                  src={activeRoom.imageSrc}
                  alt={`Hồ sơ mẫu ${activeRoom.roomName} sau khi bố trí điểm tựa thẩm mỹ`}
                  width={1000}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="space-y-2 border-t border-line-hair pt-3">
                <p className="type-label italic font-serif-editorial text-ink-secondary">
                  “{activeRoom.aestheticNote}”
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 type-label">
                  <span className="font-semibold text-brand-primary tabular-nums">
                    Dự trù vật tư: {activeRoom.estimatedRoomBudget}
                  </span>
                  <span className="text-ink-muted">
                    {activeRoom.suggestedAssignee}
                  </span>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Side-by-Side / Stacked Before vs After Comparison */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-hair pb-3">
                <div>
                  <p className="type-label uppercase tracking-[0.12em] text-ink-muted">
                    Trích lục phiếu bàn giao mẫu
                  </p>
                  <h4 className="font-serif-editorial type-h3 text-ink-primary">
                    Không gian: {activeRoom.roomName}
                  </h4>
                </div>
                <Badge tone={activeRoom.priority}>
                  Mức ưu tiên {activeRoom.priority}
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Before Column */}
                <div className="space-y-3 border-t-2 border-p1 pt-3">
                  <div className="flex items-center gap-2 type-ui font-medium text-p1-ink">
                    <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                    <span>Trước cải tạo (Nguy cơ dễ gặp)</span>
                  </div>
                  <ul className="space-y-2.5 type-ui text-ink-secondary">
                    {activeRoom.beforeHazards.map((h) => (
                      <li key={h} className="leading-relaxed">
                        — {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* After Column */}
                <div className="space-y-3 border-t-2 border-p3 pt-3">
                  <div className="flex items-center gap-2 type-ui font-medium text-p3-ink">
                    <Check className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                    <span>Sau cải tạo (Chuẩn Gia An)</span>
                  </div>
                  <ul className="space-y-2.5 type-ui text-ink-primary">
                    {activeRoom.afterSolutions.map((s) => (
                      <li key={s} className="leading-relaxed">
                        + {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="type-label text-ink-muted">
                * Lưu ý phạm vi: Hệ thống P1–P2–P3 là thứ tự ưu tiên sửa sang
                không gian sống gia đình, không phải phân loại cấp cứu y khoa.
              </p>
            </div>
    </div>
  );
}

export function Stage05DeliverablesPreview() {
  const [filter, setFilter] = useState<FilterValue>("ALL");
  const [activeRoomSlug, setActiveRoomSlug] = useState<
    SampleRoomDossier["slug"]
  >(SAMPLE_ROOM_DOSSIERS[0].slug);

  const visibleTasks =
    filter === "ALL"
      ? DELIVERABLE_TASKS
      : DELIVERABLE_TASKS.filter((t) => t.priority === filter);

  const activeRoom =
    SAMPLE_ROOM_DOSSIERS.find((r) => r.slug === activeRoomSlug) ??
    SAMPLE_ROOM_DOSSIERS[0];

  return (
    <section
      id="ban-nhan-duoc-gi"
      className="scroll-mt-20 bg-bg-canvas py-20 lg:py-28"
    >
      <div className="editorial-container space-y-16 lg:space-y-20">
        <SectionHeader
          eyebrow="Chặng 05 — Bạn nhận được gì sau khảo sát?"
          title="Không còn loay hoay đoán việc cần sửa — mọi hạng mục được chia rõ theo phòng, người làm và ngân sách."
          description="Trải nghiệm trực tiếp bản mẫu Hồ sơ an toàn mà gia đình bạn sẽ nhận được khi tham gia chương trình thí điểm miễn phí."
        />

        {/* Part 1: Interactive Filterable P1 - P2 - P3 Action Ledger (Editorial Hairlines, Zero Card Clutter) */}
        <Reveal className="space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1.5">
              <h3 className="font-serif-editorial type-h3 text-ink-primary">
                1. Bảng việc cần làm theo{" "}
                <TermTooltip
                  term={CLINICAL_GLOSSARY.P1_P3.term}
                  explanation={CLINICAL_GLOSSARY.P1_P3.explanation}
                />
              </h3>
              <p className="type-ui text-ink-secondary">
                Cá thể hóa từ hiện trạng nhà phố kết hợp{" "}
                <TermTooltip
                  term={CLINICAL_GLOSSARY.STEADI.term}
                  explanation={CLINICAL_GLOSSARY.STEADI.explanation}
                />{" "}
                của từng ông bà.
              </p>
            </div>

            {/* Filter Controls (>= 44px touch targets) */}
            <div
              role="group"
              aria-label="Lọc danh sách việc cần làm theo mức ưu tiên"
              className="hidden flex-wrap gap-x-5 border-b border-line-hair lg:flex"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(tab.value)}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 border-b-2 px-1 py-2 type-ui transition-colors duration-200 cursor-pointer",
                      isActive
                        ? "border-brand-primary text-ink-primary font-medium"
                        : "border-transparent text-ink-secondary hover:border-line-strong hover:text-ink-primary"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "text-[0.75rem] tabular-nums",
                        isActive
                          ? "text-brand-primary"
                          : "text-ink-muted"
                      )}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hairline Checklist Ledger */}
          <div className="hidden divide-y divide-line-hair border-y border-line-strong lg:block">
            {visibleTasks.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-4 py-5 lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                <div className="lg:col-span-3 flex flex-wrap items-center gap-2.5">
                  <Badge tone={item.priority}>{item.priorityLabel}</Badge>
                  <span className="type-label font-medium text-ink-muted">
                    {item.room} • {item.timeframe}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-1">
                  <p className="type-ui font-medium text-ink-primary">
                    {item.task}
                  </p>
                  <p className="type-label text-ink-secondary">
                    {item.whyItMatters}{" "}
                    {item.glossaryKey === "ERGONOMIC_REACH" ? (
                      <TermTooltip
                        term={CLINICAL_GLOSSARY.ERGONOMIC_REACH.term}
                        explanation={
                          CLINICAL_GLOSSARY.ERGONOMIC_REACH.explanation
                        }
                      />
                    ) : null}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-wrap items-baseline justify-between gap-2 lg:flex-col lg:items-end">
                  <span className="type-ui font-semibold text-brand-primary tabular-nums">
                    {item.estimatedBudget}
                  </span>
                  <span className="type-label text-ink-muted">
                    Phụ trách: {item.assignee}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-7 lg:hidden">
            {FILTER_TABS.filter((group) => group.value !== "ALL").map((group) => (
              <section key={group.value} className="space-y-3" aria-label={group.label}>
                <h4 className="border-b border-line-strong pb-2 font-serif-editorial type-h3 text-ink-primary">{group.label}</h4>
                <div className="divide-y divide-line-hair">
                  {DELIVERABLE_TASKS.filter((item) => item.priority === group.value).map((item) => (
                    <article key={item.id} className="space-y-2 py-3">
                      <p className="type-label text-ink-muted">{item.room} · {item.timeframe}</p>
                      <h5 className="type-body font-medium text-ink-primary">{item.task}</h5>
                      <p className="type-ui text-ink-secondary">{item.whyItMatters}{" "}
                        {item.glossaryKey === "ERGONOMIC_REACH" ? (
                          <TermTooltip term={CLINICAL_GLOSSARY.ERGONOMIC_REACH.term} explanation={CLINICAL_GLOSSARY.ERGONOMIC_REACH.explanation} />
                        ) : null}
                      </p>
                      <p className="type-ui text-ink-secondary"><span className="font-medium text-brand-primary">{item.estimatedBudget}</span> · {item.assignee}</p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Reveal>

        {/* Part 2: Visual Sample Dossier Preview (Room Tabs contrasting Before vs After) */}
        <Reveal className="space-y-6">
          <div className="space-y-1.5">
            <h3 className="font-serif-editorial type-h3 text-ink-primary">
              2. Hồ sơ mẫu trực quan — Đối chiếu trước & sau cải tạo theo từng
              phòng
            </h3>
            <p className="type-ui text-ink-secondary">
              Chọn từng phòng bên dưới để xem cách Gia An chuyển đổi góc nhà tiềm
              ẩn rủi ro thành không gian an toàn, ấm cúng.
            </p>
          </div>

          <div className="lg:hidden">
            {SAMPLE_ROOM_DOSSIERS.map((room, index) => (
              <InlineDisclosure key={room.slug} number={String(index + 1).padStart(2, "0")} title={ROOM_TABS.find((tab) => tab.id === room.slug)?.label ?? room.roomName} initiallyOpen={index === 0}>
                <RoomDossierContent room={room} />
              </InlineDisclosure>
            ))}
          </div>
          <div className="hidden lg:block">
          <RoomTabs
            active={activeRoomSlug}
            onSelect={setActiveRoomSlug}
            idPrefix="dossier-room-tab"
            panelId="dossier-room-panel"
            label="Xem hồ sơ mẫu theo phòng"
          />
          </div>

          <Card className="hidden lg:block" id="dossier-room-panel" role="tabpanel" aria-labelledby={"dossier-room-tab-" + activeRoom.slug} tabIndex={0}>
            <div key={activeRoom.slug} className="content-enter">
              <RoomDossierContent room={activeRoom} />
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
