import React from "react";
import { ChevronDown } from "lucide-react";

interface InlineDisclosureProps {
  number: string;
  title: string;
  subtitle?: string;
  initiallyOpen?: boolean;
  children: React.ReactNode;
}

/** Keeps the content directly below its heading on small screens. */
export function InlineDisclosure({ number, title, subtitle, initiallyOpen, children }: InlineDisclosureProps) {
  return (
    <details className="inline-disclosure" open={initiallyOpen || undefined}>
      <summary className="inline-disclosure-heading">
        <span className="inline-disclosure-number" aria-hidden="true">{number}</span>
        <span className="min-w-0 flex-1 space-y-1">
          <span className="inline-disclosure-title">{title}</span>
          {subtitle ? <span className="inline-disclosure-subtitle">{subtitle}</span> : null}
        </span>
        <ChevronDown className="inline-disclosure-chevron" aria-hidden="true" />
      </summary>
      <div className="inline-disclosure-content">{children}</div>
    </details>
  );
}
