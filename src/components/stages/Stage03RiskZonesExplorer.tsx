"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { HOME_RISK_ZONES } from "@/data/cien-project-data";
import type { HomeRiskZone } from "@/types/project";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { RoomTabs, ROOM_TABS } from "@/components/ui/RoomTabs";
import { InlineDisclosure } from "@/components/ui/InlineDisclosure";
import { useProjectActions } from "@/components/layout/ActionContext";
import { cn } from "@/lib/utils";

const ZONE_TO_FORM_RISK: Record<HomeRiskZone["slug"], string> = {
  bathroom: "wet-bathroom",
  staircase: "steep-stairs",
  "kitchen-hallway": "cluttered-walkway",
  bedroom: "night-toileting",
};

function ZoneDetails({ zone, onRegister }: { zone: HomeRiskZone; onRegister: () => void }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge tone={zone.recommendedPriority}>{zone.priorityLabel}</Badge>
        <span className="type-label text-ink-muted">{zone.concernLabel} ({zone.sampleNote})</span>
      </div>
      <div className="overflow-hidden bg-bg-sand">
        <img src={zone.imageSrc} alt={`Minh họa giải pháp tại ${zone.name}`} width={1000} height={750}
          loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
      </div>
      <div className="space-y-2">
        <h4 className="font-serif-editorial type-h3 text-ink-primary">Điểm cần lưu ý</h4>
        <p className="type-body text-ink-secondary">{zone.everydayCause}</p>
      </div>
      <div className="space-y-3 border-t border-line-hair pt-4">
        <h4 className="font-serif-editorial type-h3 text-ink-primary">Gợi ý cho không gian</h4>
        <ul className="space-y-2">
          {zone.aestheticSolutions.map((solution) => (
            <li key={solution} className="flex items-start gap-2.5 type-ui text-ink-primary">
              <Check className="mt-1 h-4 w-4 shrink-0 text-brand-primary" strokeWidth={1.6} aria-hidden="true" />
              <span>{solution}</span>
            </li>
          ))}
        </ul>
      </div>
      <Button variant="ghost" onClick={onRegister} className="text-left justify-start">
        <span>Chọn khu vực này khi đăng ký</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Button>
    </div>
  );
}

export function Stage03RiskZonesExplorer() {
  const [activeSlug, setActiveSlug] = useState<HomeRiskZone["slug"]>(HOME_RISK_ZONES[0].slug);
  const { scrollToPilotForm } = useProjectActions();
  const activeZone = HOME_RISK_ZONES.find((zone) => zone.slug === activeSlug) ?? HOME_RISK_ZONES[0];
  const registerZone = (zone: HomeRiskZone) => scrollToPilotForm(ZONE_TO_FORM_RISK[zone.slug]);

  return (
    <section id="khu-vuc-nguy-co" className="scroll-mt-20 bg-bg-canvas py-20 lg:py-28">
      <div className="editorial-container space-y-10 lg:space-y-12">
        <SectionHeader eyebrow="Chặng 03 — Bốn khu vực trong nhà"
          title="Nhận diện điểm cần lưu ý trong từng khu vực."
          description="Xem những tình huống thường gặp và gợi ý cải thiện phù hợp với không gian sống của gia đình." />

        <Reveal className="lg:hidden">
          {HOME_RISK_ZONES.map((zone, index) => (
            <InlineDisclosure key={zone.slug} number={zone.order} title={ROOM_TABS.find((room) => room.id === zone.slug)?.label ?? zone.name} initiallyOpen={index === 0}>
              <ZoneDetails zone={zone} onRegister={() => registerZone(zone)} />
            </InlineDisclosure>
          ))}
        </Reveal>

        <div className="hidden space-y-8 lg:block">
          <Reveal>
            <RoomTabs active={activeSlug} onSelect={setActiveSlug} idPrefix="zone-tab"
              panelId="zone-detail-panel" label="Chọn khu vực trong nhà" />
          </Reveal>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            <Reveal className="space-y-3">
              <div className="relative overflow-hidden border border-line-hair bg-bg-sand/55 p-5">
                <div className="relative aspect-[16/10] w-full">
                  <img src="/images/editorial/vietnamese-house-4zones-cutaway.webp"
                    alt="Sơ đồ mặt cắt ngôi nhà phố với bốn khu vực" width={1344} height={756}
                    loading="lazy" decoding="async" className="h-full w-full object-contain mix-blend-multiply" />
                  {HOME_RISK_ZONES.map((zone) => (
                    <button key={zone.slug} type="button" aria-label={`Xem ${zone.name}`}
                      aria-pressed={zone.slug === activeSlug} onClick={() => setActiveSlug(zone.slug)}
                      style={{ left: `${zone.hotspotCoords.xPercent}%`, top: `${zone.hotspotCoords.yPercent}%` }}
                      className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full">
                      <span data-selected={zone.slug === activeSlug} className={cn("zone-marker flex h-9 w-9 items-center justify-center rounded-full border-2 border-bg-canvas type-label font-semibold text-bg-canvas",
                        zone.slug === activeSlug ? "bg-brand-cta" : "bg-brand-primary")}>{zone.order}</span>
                    </button>
                  ))}
                </div>
                <p className="border-t border-line-hair pt-3 type-label text-ink-muted">Chọn một điểm trên sơ đồ để xem khu vực tương ứng.</p>
              </div>
            </Reveal>
            <Reveal>
              <Card id="zone-detail-panel" role="tabpanel" aria-labelledby={`zone-tab-${activeZone.slug}`} tabIndex={0} className="space-y-4">
                <h3 className="font-serif-editorial type-h3 text-ink-primary">{activeZone.order}. {activeZone.name}</h3>
                <div key={activeZone.slug} className="content-enter">
                  <ZoneDetails zone={activeZone} onRegister={() => registerZone(activeZone)} />
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
