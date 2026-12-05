"use client";

import { ShieldCheck } from "@phosphor-icons/react";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/utils";
import { Icon } from "../icons";

const authIconBadgeVariants = cva(
  "inline-flex items-center justify-center rounded-full",
  {
    variants: {
      tone: {
        soft: "bg-primary-lighter text-primary-main",
        solid: "bg-primary-main text-primary-contrast",
      },
      size: {
        sm: "size-12",
        md: "size-14",
        lg: "size-16",
      },
    },
    defaultVariants: {
      tone: "soft",
      size: "md",
    },
  },
);

export interface AuthIconBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof authIconBadgeVariants> {}

/**
 * Figma AuthIconBadge `86:30` — soft circular shield mark for auth headers.
 */
export function AuthIconBadge({
  tone = "soft",
  size = "md",
  className,
  ...props
}: AuthIconBadgeProps) {
  const iconPx = size === "lg" ? 28 : size === "sm" ? 22 : 26;
  return (
    <span
      data-slot="auth-icon-badge"
      className={cn(authIconBadgeVariants({ tone, size }), className)}
      aria-hidden
      {...props}
    >
      <Icon icon={ShieldCheck} size={iconPx} weight="duotone" />
    </span>
  );
}

export { authIconBadgeVariants };
