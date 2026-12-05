"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/utils";

const logoAppIconVariants = cva(
  "inline-flex items-center justify-center rounded-[7px]",
  {
    variants: {
      tone: {
        primary: "bg-primary-main text-primary-contrast",
        onDark: "bg-white text-primary-main",
        mono: "bg-foreground text-background",
      },
      size: {
        sm: "size-7",
        md: "size-10",
        lg: "size-12",
      },
    },
    defaultVariants: {
      tone: "primary",
      size: "sm",
    },
  },
);

export interface LogoAppIconProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof logoAppIconVariants> {}

const sizePx = { sm: 28, md: 40, lg: 48 } as const;

/**
 * Figma LogoAppIcon `69:89` — 2×2 square mark on rounded tile.
 */
export function LogoAppIcon({
  tone,
  size = "sm",
  className,
  style,
  ...props
}: LogoAppIconProps) {
  const px = sizePx[size ?? "sm"];
  return (
    <span
      data-slot="logo-app-icon"
      className={cn(logoAppIconVariants({ tone, size }), "relative", className)}
      style={{ width: px, height: px, ...style }}
      aria-hidden
      {...props}
    >
      <span className="absolute inset-[22%] grid grid-cols-2 grid-rows-2 gap-[12%]">
        <span className="rounded-[2px] bg-current" />
        <span className="rounded-[2px] bg-current" />
        <span className="rounded-[2px] bg-current" />
        <span className="rounded-[2px] bg-current" />
      </span>
    </span>
  );
}

export { logoAppIconVariants };
