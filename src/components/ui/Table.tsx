import React from "react";
import { cn } from "@/lib/utils";

interface EditorialTableProps {
  caption?: string;
  headers: { label: string; highlight?: boolean; className?: string }[];
  children: React.ReactNode;
  className?: string;
}

export function EditorialTable({
  caption,
  headers,
  children,
  className,
}: EditorialTableProps) {
  return (
    <div className={cn("hidden md:block", className)}>
      <table className="w-full border-collapse text-left type-ui">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-y border-line-strong type-label font-medium uppercase tracking-[0.1em] text-ink-muted">
            {headers.map((h) => (
              <th
                key={h.label}
                scope="col"
                className={cn(
                  "py-3.5 pr-5 last:pr-0 font-medium",
                  h.highlight &&
                    "bg-bg-subtle/65 px-4 text-brand-primary font-semibold",
                  h.className
                )}
              >
                {h.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line-hair border-b border-line-hair">
          {children}
        </tbody>
      </table>
    </div>
  );
}
