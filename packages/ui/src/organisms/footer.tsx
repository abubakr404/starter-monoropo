"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FooterColumn, type FooterColumnLink } from "../atoms/footer-column";
import { FooterCta } from "../atoms/footer-cta";
import { FooterLegalBar } from "../atoms/footer-legal-bar";

export interface FooterLink {
  href: string;
  label: string;
}

export type FooterVariant = "full" | "simple";
export type FooterLocale = "en" | "ar";
export type FooterTheme = "light" | "dark";

export interface FooterColumnData {
  title: string;
  titleAr?: string;
  links: FooterColumnLink[];
  linksAr?: FooterColumnLink[];
}

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Figma WebFooter `52:119` — Full/Simple × locale × theme.
   * `full` = columns + subscribe CTA + legal bar; `simple` = legal bar only.
   */
  variant?: FooterVariant;
  locale?: FooterLocale;
  theme?: FooterTheme;
  brand?: string;
  brandAr?: string;
  /** @deprecated Prefer `columns` for Full; kept for MarketingLayout callers. */
  links?: FooterLink[];
  columns?: FooterColumnData[];
  ctaTitle?: string;
  ctaTitleAr?: string;
  ctaActionLabel?: string;
  ctaActionLabelAr?: string;
  onCta?: () => void;
  year?: number;
  privacyHref?: string;
  termsHref?: string;
}

const DEFAULT_COLUMNS: FooterColumnData[] = [
  {
    title: "Product",
    titleAr: "المنتج",
    links: [
      { href: "/about", label: "Features" },
      { href: "/coming-soon", label: "Pricing" },
      { href: "/faq", label: "FAQ" },
    ],
    linksAr: [
      { href: "/about", label: "المزايا" },
      { href: "/coming-soon", label: "الأسعار" },
      { href: "/faq", label: "أسئلة شائعة" },
    ],
  },
  {
    title: "Company",
    titleAr: "الشركة",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/coming-soon", label: "Coming soon" },
    ],
    linksAr: [
      { href: "/about", label: "من نحن" },
      { href: "/contact", label: "تواصل" },
      { href: "/coming-soon", label: "قريبًا" },
    ],
  },
  {
    title: "Support",
    titleAr: "الدعم",
    links: [
      { href: "/faq", label: "Help center" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
    linksAr: [
      { href: "/faq", label: "مركز المساعدة" },
      { href: "/privacy", label: "الخصوصية" },
      { href: "/terms", label: "الشروط" },
    ],
  },
];

/**
 * Figma WebFooter `52:119` — Full/Simple × EN/AR × Light/Dark.
 */
export function Footer({
  variant = "full",
  locale = "en",
  theme = "light",
  brand = "Starter",
  brandAr = "ستارتر",
  links,
  columns = DEFAULT_COLUMNS,
  ctaTitle,
  ctaTitleAr,
  ctaActionLabel,
  ctaActionLabelAr,
  onCta,
  year = new Date().getFullYear(),
  privacyHref = "/privacy",
  termsHref = "/terms",
  className,
  ...props
}: FooterProps) {
  const isAr = locale === "ar";
  const isDark = theme === "dark";
  const isFull = variant === "full";

  const resolvedColumns = React.useMemo(() => {
    if (links?.length) {
      return [
        {
          title: isAr ? "روابط" : "Links",
          links: links.map((l) => ({ href: l.href, label: l.label })),
        },
      ] satisfies FooterColumnData[];
    }
    return columns;
  }, [columns, links, isAr]);

  return (
    <footer
      data-slot="footer"
      data-variant={variant}
      data-locale={locale}
      data-theme={theme}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-full flex-col items-stretch",
        isDark ? "bg-[#121217] text-[#d9d9e0]" : "bg-[#fafafc] text-foreground",
        isFull ? "gap-6 px-4 pt-8" : "p-4",
        className,
      )}
      {...props}
    >
      {isFull ? (
        <div className="flex w-full items-start justify-between gap-4">
          {resolvedColumns.map((col) => (
            <FooterColumn
              key={col.title}
              title={isAr ? (col.titleAr ?? col.title) : col.title}
              links={
                isAr ? (col.linksAr ?? col.links) : col.links
              }
              className={cn(isDark && "[&_p]:text-[#d9d9e0] [&_a]:text-[#8c8c99]")}
            />
          ))}
          <FooterCta
            variant="subscribe"
            locale={locale}
            title={ctaTitle}
            titleAr={ctaTitleAr}
            actionLabel={ctaActionLabel}
            actionLabelAr={ctaActionLabelAr}
            onAction={onCta}
            className={cn(isDark && "[&_p]:text-[#d9d9e0]")}
          />
        </div>
      ) : null}

      <FooterLegalBar
        locale={locale}
        theme={theme}
        brand={brand}
        brandAr={brandAr}
        year={year}
        privacyHref={privacyHref}
        termsHref={termsHref}
      />
    </footer>
  );
}
