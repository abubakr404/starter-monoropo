"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DirectionProvider, type UiDirection } from "../lib/direction";
import { LogoMark } from "../atoms/logo-mark";
import { Button } from "../atoms/button";

export type WebShellLayout = "public" | "dashboard";

export interface WebShellProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: UiDirection;
  locale?: "en" | "ar";
  /** Figma WebShell `47:46` Layout axis — Public vs Dashboard. */
  layout?: WebShellLayout;
  brand?: string;
  brandAr?: string;
  navItems?: { label: string; labelAr?: string; href?: string }[];
  ctaLabel?: string;
  ctaLabelAr?: string;
  footer?: React.ReactNode;
}

/**
 * Figma WebShell `47:46`: top nav + main (+ optional footer).
 * Layout=Dashboard is composed with a sidebar via ProductLayout.
 */
export function WebShell({
  direction = "ltr",
  locale,
  layout = "public",
  brand = "Starter",
  brandAr = "مبتدئ",
  navItems = [
    { label: "Product", labelAr: "المنتج" },
    { label: "Pricing", labelAr: "الأسعار" },
    { label: "Docs", labelAr: "الوثائق" },
  ],
  ctaLabel = "Get started",
  ctaLabelAr = "ابدأ الآن",
  footer,
  className,
  children,
  ...props
}: WebShellProps) {
  const isAr = (locale ?? (direction === "rtl" ? "ar" : "en")) === "ar";
  const isDashboard = layout === "dashboard";

  const defaultFooter = isDashboard ? (
    <footer className="flex h-11 shrink-0 items-center justify-between border-t border-border bg-card px-4 text-ui-xs text-text-secondary">
      <span>
        {isAr
          ? "© 2026 مبتدئ. جميع الحقوق محفوظة."
          : "© 2026 Starter. All rights reserved."}
      </span>
      <span>
        {isAr ? "الخصوصية · الشروط · الأمان" : "Privacy · Terms · Security"}
      </span>
    </footer>
  ) : (
    <footer className="border-t border-border bg-card px-6 py-8 text-ui-sm text-text-secondary">
      <div
        className={cn(
          "flex items-center gap-2",
          isAr && "flex-row-reverse",
        )}
      >
        <LogoMark size="sm" />
        <span>{isAr ? brandAr : brand}</span>
      </div>
    </footer>
  );

  return (
    <DirectionProvider direction={direction}>
      <div
        data-shell="web"
        data-shell-layout={layout}
        className={cn(
          "flex min-h-svh flex-col bg-background text-foreground",
          className,
        )}
        {...props}
      >
        <header
          className={cn(
            "flex h-header shrink-0 items-center gap-6 border-b border-border bg-card px-6",
            isAr && "flex-row-reverse",
          )}
        >
          <div
            className={cn(
              "flex shrink-0 items-center gap-2",
              isAr && "flex-row-reverse",
            )}
          >
            <LogoMark size="sm" />
            <span className="text-ui-base font-semibold">
              {isAr ? brandAr : brand}
            </span>
          </div>
          <nav
            className={cn(
              "flex flex-1 items-center gap-5 text-ui-sm text-text-secondary",
              isAr && "flex-row-reverse",
            )}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href ?? "#"}
                className="whitespace-nowrap hover:text-foreground"
              >
                {isAr && item.labelAr ? item.labelAr : item.label}
              </a>
            ))}
          </nav>
          <div className="shrink-0">
            <Button
              size="sm"
              className="bg-primary-darker text-primary-contrast hover:bg-primary-darker/90 dark:bg-white dark:text-primary-lighter dark:hover:bg-white/90"
            >
              {isAr ? ctaLabelAr : ctaLabel}
            </Button>
          </div>
        </header>
        <main
          className={cn(
            "flex min-h-0 flex-1 flex-col",
            isDashboard && "bg-background-neutral",
          )}
        >
          {children}
        </main>
        {footer ?? defaultFooter}
      </div>
    </DirectionProvider>
  );
}
