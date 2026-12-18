"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SelectionTabsProps<T extends string> {
  items: { id: T; label: string; index?: string }[];
  active: T;
  onSelect: (id: T) => void;
  idPrefix: string;
  panelId: string | ((id: T) => string);
  label: string;
  compactGrid?: boolean;
}

/** Shared underline treatment for switching between related content panels. */
export function SelectionTabs<T extends string>({
  items, active, onSelect, idPrefix, panelId, label, compactGrid = false,
}: SelectionTabsProps<T>) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % items.length; break;
      case "ArrowLeft": next = (index - 1 + items.length) % items.length; break;
      case "Home": next = 0; break;
      case "End": next = items.length - 1; break;
      default: return;
    }
    event.preventDefault();
    onSelect(items[next].id);
    document.getElementById(`${idPrefix}-${items[next].id}`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(
        "gap-x-4 sm:gap-x-6",
        compactGrid ? "grid grid-cols-2 sm:grid-cols-4" : "flex flex-wrap"
      )}
    >
      {items.map((item, index) => {
        const selected = item.id === active;
        return (
          <button
            key={item.id}
            id={`${idPrefix}-${item.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={typeof panelId === "string" ? panelId : panelId(item.id)}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelect(item.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              "selection-tab flex min-h-14 items-center gap-2.5 px-1 text-left type-ui cursor-pointer",
              selected
                ? "font-medium text-brand-primary"
                : "text-ink-secondary hover:text-ink-primary"
            )}
          >
            <span aria-hidden="true" className="type-label tabular-nums">{item.index ?? String(index + 1).padStart(2, "0")}</span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
