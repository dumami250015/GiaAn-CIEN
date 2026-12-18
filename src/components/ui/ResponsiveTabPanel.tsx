"use client";

import React, { useSyncExternalStore } from "react";

const query = "(min-width: 1024px)";
function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
function getSnapshot() { return window.matchMedia(query).matches; }
function getServerSnapshot() { return false; }

interface ResponsiveTabPanelProps {
  id: string;
  tabId: string;
  selected: boolean;
  title: string;
  children: React.ReactNode;
}

/** On small screens all sections are readable in document order. */
export function ResponsiveTabPanel({ id, tabId, selected, title, children }: ResponsiveTabPanelProps) {
  const wide = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <div id={id} data-selected={selected} className="responsive-tab-panel space-y-14 text-left"
      role={wide ? "tabpanel" : undefined} aria-labelledby={wide ? tabId : undefined} tabIndex={wide ? 0 : undefined}>
      <h2 className="border-t border-line-strong pt-6 font-serif-editorial type-h2 text-ink-primary lg:hidden">{title}</h2>
      {children}
    </div>
  );
}
