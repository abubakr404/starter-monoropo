"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/utils";
import { EnvelopeSimple, Icon } from "../icons";

const authIconBadgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border",
  {
    variants: {
      kind: {
        mail: "border-primary-border bg-primary-lighter text-primary-main",
        error: "border-error-border bg-error-lighter text-error-main",
      },
      size: {
        sm: "size-12",
        md: "size-14",
        lg: "size-16",
      },
    },
    defaultVariants: {
      kind: "mail",
      size: "md",
    },
  },
);

export type AuthIconBadgeKind = "mail" | "error";

export interface AuthIconBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof authIconBadgeVariants> {
  /** Figma AuthIconBadge `86:30` — mail envelope or error exclamation. */
  kind?: AuthIconBadgeKind;
}

/**
 * Figma AuthIconBadge `86:30` — soft circular mail / error marks.
 */
export function AuthIconBadge({
  kind = "mail",
  size = "md",
  className,
  ...props
}: AuthIconBadgeProps) {
  const iconPx = size === "lg" ? 28 : size === "sm" ? 22 : 26;

  return (
    <span
      data-slot="auth-icon-badge"
      data-kind={kind}
      className={cn(authIconBadgeVariants({ kind, size }), className)}
      aria-hidden
      {...props}
    >
      {kind === "error" ? (
        <span
          className="font-bold leading-none"
          style={{ fontSize: Math.round(iconPx * 0.95) }}
        >
          !
        </span>
      ) : (
        <Icon icon={EnvelopeSimple} size={iconPx} weight="regular" />
      )}
    </span>
  );
}

export { authIconBadgeVariants };
