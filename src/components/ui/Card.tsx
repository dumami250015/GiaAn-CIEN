import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  highlighted?: boolean;
  subtle?: boolean;
}

/**
 * Restricted Card Primitive:
 * Only used for the 3 Pricing Tiers (Stage 6) and bounded Interactive Panels (Stages 3, 5, 9).
 */
export function Card({
  highlighted = false,
  subtle = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-md)] p-5 sm:p-7 transition-colors duration-200",
        subtle
          ? "bg-bg-sand/55 border-y border-line-hair"
          : "bg-bg-paper/55 border-y border-line-hair",
        highlighted &&
          "border-y border-brand-primary bg-bg-paper",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
