"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/utils";

const navLinkVariants = cva(
  "inline-flex items-center text-[13px] font-medium transition-colors",
  {
    variants: {
      active: {
        true: "text-foreground underline decoration-2 underline-offset-8",
        false: "text-text-secondary hover:text-foreground",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

export interface NavLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof navLinkVariants> {
  label?: string;
  labelAr?: string;
  locale?: "en" | "ar";
}

/**
 * Figma NavLink `47:481` — text nav item with Default / Active.
 */
export function NavLink({
  active = false,
  label = "Overview",
  labelAr = "نظرة عامة",
  locale = "en",
  className,
  children,
  ...props
}: NavLinkProps) {
  const isAr = locale === "ar";
  return (
    <a
      data-slot="nav-link"
      data-active={active ? "true" : "false"}
      className={cn(navLinkVariants({ active }), className)}
      {...props}
    >
      {children ?? (isAr ? labelAr : label)}
    </a>
  );
}

export { navLinkVariants };
