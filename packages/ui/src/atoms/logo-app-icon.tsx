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
 * Figma LogoAppIcon `69:89` — rounded tile with nested plate + 2 horizontal bars.
 */
export function LogoAppIcon({
  tone,
  size = "sm",
  className,
  style,
  ...props
}: LogoAppIconProps) {
  const px = sizePx[size ?? "sm"];
  const plate =
    tone === "onDark" || tone === "mono"
      ? "bg-transparent"
      : "bg-primary-contrast";
  const bar =
    tone === "onDark" || tone === "mono" ? "bg-current" : "bg-primary-main";

  return (
    <span
      data-slot="logo-app-icon"
      className={cn(logoAppIconVariants({ tone, size }), "relative", className)}
      style={{ width: px, height: px, ...style }}
      aria-hidden
      {...props}
    >
      <span
        className={cn(
          "absolute inset-[18%] flex flex-col items-start justify-center gap-[14%] rounded-[22%]",
          plate,
        )}
      >
        <span className={cn("h-[22%] w-[58%] rounded-[1.5px]", bar)} />
        <span className={cn("h-[22%] w-full rounded-[1.5px]", bar)} />
      </span>
    </span>
  );
}

export { logoAppIconVariants };
