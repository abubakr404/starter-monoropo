"use client";

import {
  Globe,
  MagnifyingGlass,
  Moon,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { LogoMark } from "../atoms/logo-mark";
import { Button } from "../atoms/button";
import { ButtonIcon } from "../atoms/button-icon";

export type WebTopNavAuth = "guest" | "signedIn";

export interface WebTopNavItem {
  label: string;
  labelAr?: string;
  href?: string;
}

export interface WebTopNavProps extends React.HTMLAttributes<HTMLElement> {
  locale?: "en" | "ar";
  /** Figma WebTopNav `85:127` Auth axis. */
  auth?: WebTopNavAuth;
  brand?: string;
  brandAr?: string;
  navItems?: WebTopNavItem[];
  ctaLabel?: string;
  ctaLabelAr?: string;
  onCtaClick?: () => void;
  showUtilityActions?: boolean;
}

/**
 * Figma WebTopNav `85:127` — brand · links · utilities · CTA.
 * Used by WebShell as the public/dashboard top chrome.
 */
export function WebTopNav({
  locale,
  auth = "guest",
  brand = "Starter",
  brandAr = "مبتدئ",
  navItems = [
    { label: "Product", labelAr: "المنتج" },
    { label: "Pricing", labelAr: "الأسعار" },
    { label: "Docs", labelAr: "الوثائق" },
  ],
  ctaLabel,
  ctaLabelAr,
  onCtaClick,
  showUtilityActions = true,
  className,
  ...props
}: WebTopNavProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const resolvedCta =
    ctaLabel ??
    (auth === "signedIn" ? "Account" : "Sign in");
  const resolvedCtaAr =
    ctaLabelAr ?? (auth === "signedIn" ? "الحساب" : "تسجيل الدخول");

  return (
    <header
      data-slot="web-top-nav"
      data-auth={auth}
      className={cn(
        "flex h-header shrink-0 items-center gap-6 border-b border-border bg-card px-6",
        isAr && "flex-row-reverse",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex shrink-0 items-center gap-2",
          isAr && "flex-row-reverse",
        )}
      >
        <LogoMark size="sm" />
        <span className="text-[15px] font-bold">
          {isAr ? brandAr : brand}
        </span>
      </div>
      <nav
        className={cn(
          "flex flex-1 items-center gap-5 text-[13px] font-medium text-text-secondary",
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
      <div
        className={cn(
          "flex shrink-0 items-center gap-2",
          isAr && "flex-row-reverse",
        )}
      >
        {showUtilityActions ? (
          <>
            <ButtonIcon
              icon={MagnifyingGlass}
              aria-label={isAr ? "بحث" : "Search"}
              tone="soft"
              className="size-8 bg-background-neutral"
            />
            <ButtonIcon
              icon={Globe}
              aria-label={isAr ? "اللغة" : "Language"}
              tone="soft"
              className="size-8 bg-background-neutral"
            />
            <ButtonIcon
              icon={Moon}
              aria-label={isAr ? "المظهر" : "Theme"}
              tone="soft"
              className="size-8 bg-background-neutral"
            />
          </>
        ) : null}
        <Button
          size="sm"
          onClick={onCtaClick}
          className="bg-primary-main text-primary-contrast hover:bg-primary-darker dark:bg-white dark:text-primary-lighter dark:hover:bg-white/90"
        >
          {isAr ? resolvedCtaAr : resolvedCta}
        </Button>
      </div>
    </header>
  );
}
