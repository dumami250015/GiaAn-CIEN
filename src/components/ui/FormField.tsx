import React from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={id}
        className="block type-label font-medium uppercase tracking-[0.09em] text-ink-secondary"
      >
        {label}
        {required ? (
          <span className="ml-1 text-p1-ink" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="type-label text-ink-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="type-label font-medium text-p1-ink"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const INPUT_UNDERLINE_CLASS =
  "min-h-12 w-full rounded-[var(--radius-sm)] border border-line-strong bg-bg-paper px-3.5 py-2.5 type-ui text-ink-primary placeholder:text-ink-muted/70 transition-colors duration-200 focus:border-brand-primary focus:outline-none";
