"use client";

import type { HomeRiskZone } from "@/types/project";
import { SelectionTabs } from "./SelectionTabs";

export const ROOM_TABS: { id: HomeRiskZone["slug"]; label: string }[] = [
  { id: "bathroom", label: "Phòng tắm" },
  { id: "staircase", label: "Cầu thang" },
  { id: "kitchen-hallway", label: "Lối đi & bếp" },
  { id: "bedroom", label: "Phòng ngủ" },
];

interface RoomTabsProps {
  active: HomeRiskZone["slug"];
  onSelect: (slug: HomeRiskZone["slug"]) => void;
  idPrefix: string;
  panelId: string;
  label: string;
}

export function RoomTabs(props: RoomTabsProps) {
  return <SelectionTabs {...props} items={ROOM_TABS} compactGrid />;
}
