"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FooterLegalBarLocale = "en" | "ar";
export type FooterLegalBarTheme = "light" | "dark";

export interface FooterLegalBarProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma FooterLegalBar `85:53` / WebFooter legal row. */
  locale?: FooterLegalBarLocale;
  theme?: FooterLegalBarTheme;
  copyright?: string;
  copyrightAr?: string;
  linksLabel?: string;
  linksLabelAr?: string;
  year?: number;
  brand?: string;
  brandAr?: string;
}

/**
 * Figma FooterLegalBar — copyright + privacy/terms strip.
 */
export function FooterLegalBar({
  locale = "en",
  theme = "light",
  copyright,
  copyrightAr,
  linksLabel,
  linksLabelAr,
  year = new Date().getFullYear(),
  brand = "Starter",
  brandAr = "ستارتر",
  className,
  ...props
}: FooterLegalBarProps) {
  const isAr = locale === "ar";
  const isDark = theme === "dark";

  const left = isAr
    ? (linksLabelAr ?? "الخصوصية · الشروط")
    : (copyright ?? `© ${year} ${brand}`);
  const right = isAr
    ? (copyrightAr ?? `© ${year} ${brandAr}`)
    : (linksLabel ?? "Privacy · Terms");

  return (
    <div
      data-slot="footer-legal-bar"
      data-theme={theme}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex h-10 w-full shrink-0 items-center justify-between px-4 text-[12px] whitespace-nowrap",
        isDark
          ? "bg-[#0d0d12] text-[#8c8c99]"
          : "bg-[#f2f2f5] text-text-secondary",
        className,
      )}
      {...props}
    >
      <p className={cn(isAr ? "font-medium" : "font-normal")}>{left}</p>
      <p className={cn(isAr ? "font-normal" : "font-medium")}>{right}</p>
    </div>
  );
}
