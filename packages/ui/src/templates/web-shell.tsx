"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DirectionProvider, type UiDirection } from "../lib/direction";
import { LogoMark } from "../atoms/logo-mark";
import { Button } from "../atoms/button";

export interface WebShellProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: UiDirection;
  locale?: "en" | "ar";
  brand?: string;
  brandAr?: string;
  navItems?: { label: string; labelAr?: string; href?: string }[];
  ctaLabel?: string;
  ctaLabelAr?: string;
  footer?: React.ReactNode;
}

/**
 * Marketing / public web chrome with top nav + footer slot (EN/AR × light/dark).
 */
export function WebShell({
  direction = "ltr",
  locale,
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

  return (
    <DirectionProvider direction={direction}>
      <div
        className={cn("flex min-h-svh flex-col bg-background text-foreground", className)}
        {...props}
      >
        <header
          className={cn(
            "flex h-header items-center gap-6 border-b border-border bg-card px-6",
            isAr && "flex-row-reverse",
          )}
        >
          <div className={cn("flex items-center gap-2", isAr && "flex-row-reverse")}>
            <LogoMark size="sm" />
            <span className="text-ui-base font-semibold">
              {isAr ? brandAr : brand}
            </span>
          </div>
          <nav
            className={cn(
              "ms-4 hidden items-center gap-4 text-ui-sm text-text-secondary md:flex",
              isAr && "ms-0 me-4 flex-row-reverse",
            )}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href ?? "#"}
                className="hover:text-foreground"
              >
                {isAr && item.labelAr ? item.labelAr : item.label}
              </a>
            ))}
          </nav>
          <div className={cn("ms-auto", isAr && "ms-0 me-auto")}>
            <Button size="sm">{isAr ? ctaLabelAr : ctaLabel}</Button>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        {footer ?? (
          <footer className="border-t border-border bg-card px-6 py-8 text-ui-sm text-text-secondary">
            <div className={cn("flex items-center gap-2", isAr && "flex-row-reverse")}>
              <LogoMark size="sm" />
              <span>{isAr ? brandAr : brand}</span>
            </div>
          </footer>
        )}
      </div>
    </DirectionProvider>
  );
}
