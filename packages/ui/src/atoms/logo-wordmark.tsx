"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/utils";
import { LogoAppIcon } from "./logo-app-icon";

const logoWordmarkVariants = cva("inline-flex items-center gap-2", {
  variants: {
    tone: {
      onLight: "text-foreground",
      onDark: "text-white",
      mono: "text-foreground",
    },
    size: {
      sm: "text-[15px]",
      md: "text-lg",
      lg: "text-xl",
    },
  },
  defaultVariants: {
    tone: "onLight",
    size: "sm",
  },
});

export type LogoWordmarkLocale = "en" | "ar";

export interface LogoWordmarkProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof logoWordmarkVariants> {
  /** Figma LogoWordmarkEN `69:59` / LogoWordmarkAR `69:78`. */
  locale?: LogoWordmarkLocale;
  brand?: string;
  brandAr?: string;
}

/**
 * Figma LogoWordmark EN/AR — app icon + wordmark (Starter / ستارتر).
 */
export function LogoWordmark({
  locale = "en",
  tone = "onLight",
  size = "sm",
  brand = "Starter",
  brandAr = "ستارتر",
  className,
  ...props
}: LogoWordmarkProps) {
  const isAr = locale === "ar";
  const iconTone =
    tone === "onDark" ? "onDark" : tone === "mono" ? "mono" : "primary";
  const iconSize = size === "lg" ? "md" : "sm";

  return (
    <span
      data-slot="logo-wordmark"
      data-locale={locale}
      data-tone={tone ?? "onLight"}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        logoWordmarkVariants({ tone, size }),
        isAr && "flex-row-reverse",
        className,
      )}
      {...props}
    >
      <LogoAppIcon tone={iconTone} size={iconSize} />
      <span className="font-bold leading-none">
        {isAr ? brandAr : brand}
      </span>
    </span>
  );
}

export { logoWordmarkVariants };
