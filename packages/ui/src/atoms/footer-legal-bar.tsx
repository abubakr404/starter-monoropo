"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FooterLegalBarLocale = "en" | "ar";
export type FooterLegalBarTheme = "light" | "dark";

export interface FooterLegalLink {
  href: string;
  label: string;
}

export interface FooterLegalBarProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma FooterLegalBar `85:53` / WebFooter legal row. */
  locale?: FooterLegalBarLocale;
  theme?: FooterLegalBarTheme;
  copyright?: string;
  copyrightAr?: string;
  /** @deprecated Prefer `legalLinks` — kept for callers that pass a single label. */
  linksLabel?: string;
  linksLabelAr?: string;
  year?: number;
  brand?: string;
  brandAr?: string;
  /** Privacy / Terms (and optional extras) — real routes, not placeholders. */
  legalLinks?: FooterLegalLink[];
  privacyHref?: string;
  termsHref?: string;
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
  legalLinks,
  privacyHref = "/privacy",
  termsHref = "/terms",
  className,
  ...props
}: FooterLegalBarProps) {
  const isAr = locale === "ar";
  const isDark = theme === "dark";

  const copyrightText = isAr
    ? (copyrightAr ?? `© ${year} ${brandAr}`)
    : (copyright ?? `© ${year} ${brand}`);

  const resolvedLinks: FooterLegalLink[] =
    legalLinks ??
    (isAr
      ? [
          { href: privacyHref, label: "الخصوصية" },
          { href: termsHref, label: "الشروط" },
        ]
      : [
          { href: privacyHref, label: "Privacy" },
          { href: termsHref, label: "Terms" },
        ]);

  const linksNode =
    linksLabel || linksLabelAr ? (
      <p className={cn(isAr ? "font-medium" : "font-medium")}>
        {isAr ? (linksLabelAr ?? linksLabel) : (linksLabel ?? linksLabelAr)}
      </p>
    ) : (
      <nav
        aria-label={isAr ? "روابط قانونية" : "Legal"}
        className={cn(
          "flex items-center gap-1.5 font-medium",
          isAr && "flex-row-reverse",
        )}
      >
        {resolvedLinks.map((link, index) => (
          <React.Fragment key={link.href}>
            {index > 0 ? (
              <span aria-hidden className="text-text-disabled">
                ·
              </span>
            ) : null}
            <a
              href={link.href}
              className="hover:text-foreground hover:underline"
            >
              {link.label}
            </a>
          </React.Fragment>
        ))}
      </nav>
    );

  return (
    <div
      data-slot="footer-legal-bar"
      data-theme={theme}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex min-h-10 w-full shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 text-[12px] sm:px-4 sm:whitespace-nowrap",
        isDark
          ? "bg-[#0d0d12] text-[#8c8c99]"
          : "bg-[#f2f2f5] text-text-secondary",
        className,
      )}
      {...props}
    >
      {isAr ? (
        <>
          {linksNode}
          <p className="font-normal">{copyrightText}</p>
        </>
      ) : (
        <>
          <p className="font-normal">{copyrightText}</p>
          {linksNode}
        </>
      )}
    </div>
  );
}
