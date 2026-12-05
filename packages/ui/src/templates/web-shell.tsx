"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DirectionProvider, type UiDirection } from "../lib/direction";
import { LogoAppIcon } from "../atoms/logo-app-icon";
import {
  WebTopNav,
  type WebTopNavAuth,
  type WebTopNavItem,
} from "../organisms/web-top-nav";

export type WebShellLayout = "public" | "dashboard";

export interface WebShellProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: UiDirection;
  locale?: "en" | "ar";
  /** Figma WebShell `47:46` Layout axis — Public vs Dashboard. */
  layout?: WebShellLayout;
  brand?: string;
  brandAr?: string;
  navItems?: WebTopNavItem[];
  ctaLabel?: string;
  ctaLabelAr?: string;
  auth?: WebTopNavAuth;
  showUtilityActions?: boolean;
  onCtaClick?: () => void;
  onThemeClick?: () => void;
  onLocaleClick?: () => void;
  theme?: "light" | "dark";
  onSearchClick?: () => void;
  /** Override the extracted WebTopNav entirely. */
  topNav?: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * Figma WebShell `47:46`: WebTopNav + main (+ optional footer).
 * Layout=Dashboard is composed with a sidebar via ProductLayout.
 */
export function WebShell({
  direction = "ltr",
  locale,
  layout = "public",
  brand = "Starter",
  brandAr = "ستارتر",
  navItems,
  ctaLabel,
  ctaLabelAr,
  auth = "guest",
  showUtilityActions = true,
  onCtaClick,
  onThemeClick,
  onLocaleClick,
  theme,
  onSearchClick,
  topNav,
  footer,
  className,
  children,
  ...props
}: WebShellProps) {
  const isAr = (locale ?? (direction === "rtl" ? "ar" : "en")) === "ar";
  const isDashboard = layout === "dashboard";
  const resolvedLocale = locale ?? (direction === "rtl" ? "ar" : "en");

  const defaultFooter = isDashboard ? (
    <footer className="flex h-11 shrink-0 items-center justify-between border-t border-border bg-card px-4 text-ui-xs text-text-secondary">
      <span>
        {isAr
          ? "© 2026 ستارتر. جميع الحقوق محفوظة."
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
        <LogoAppIcon size="sm" tone="primary" />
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
        {topNav ?? (
          <WebTopNav
            locale={resolvedLocale}
            auth={auth}
            brand={brand}
            brandAr={brandAr}
            navItems={navItems}
            ctaLabel={ctaLabel}
            ctaLabelAr={ctaLabelAr}
            onCtaClick={onCtaClick}
            onThemeClick={onThemeClick}
            onLocaleClick={onLocaleClick}
            theme={theme}
            onSearchClick={onSearchClick}
            showUtilityActions={showUtilityActions}
          />
        )}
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
