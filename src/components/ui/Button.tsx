"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "on-dark";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "rounded-full bg-brand-cta px-6 py-3 text-bg-canvas font-medium shadow-xs hover:bg-brand-cta-hover active:translate-y-[0.5px]",
  secondary:
    "rounded-full border border-brand-primary/45 bg-transparent px-6 py-3 text-brand-primary font-medium hover:bg-bg-subtle/75 hover:border-brand-primary",
  ghost:
    "px-1 py-2.5 text-ink-primary font-medium underline decoration-line-strong underline-offset-[6px] hover:text-brand-primary hover:decoration-brand-primary",
  "on-dark":
    "rounded-full border border-bg-canvas/35 bg-bg-canvas/10 px-6 py-3 text-bg-canvas font-medium hover:bg-bg-canvas/18 hover:border-bg-canvas/65",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", className, children, ...rest } = props;
  const shared = cn(
    "action-control inline-flex min-h-11 items-center justify-center gap-2 type-ui cursor-pointer select-none",
    VARIANT_CLASSES[variant],
    className
  );

  if ("href" in props && typeof props.href === "string") {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={shared} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={shared}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
