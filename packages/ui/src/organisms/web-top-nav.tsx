"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  Bell,
  CaretDown,
  Globe,
  MagnifyingGlass,
  Moon,
  SquaresFour,
  Sun,
  Tag,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { LogoWordmark } from "../atoms/logo-wordmark";
import { Button } from "../atoms/button";
import { ButtonIcon } from "../atoms/button-icon";
import { Icon } from "../icons";

export type WebTopNavAuth = "guest" | "signedIn";

export interface WebTopNavItem {
  label: string;
  labelAr?: string;
  href?: string;
  /** Optional Phosphor icon — Figma guest links use icon + label. */
  icon?: PhosphorIcon;
}

/** Figma WebTopNav `85:127` default links: Explore / Features / Pricing. */
export const DEFAULT_WEB_TOP_NAV_ITEMS: WebTopNavItem[] = [
  {
    label: "Explore",
    labelAr: "استكشف",
    icon: MagnifyingGlass,
  },
  {
    label: "Features",
    labelAr: "المزايا",
    icon: SquaresFour,
  },
  {
    label: "Pricing",
    labelAr: "الأسعار",
    icon: Tag,
  },
];

export interface WebTopNavProps extends React.HTMLAttributes<HTMLElement> {
  locale?: "en" | "ar";
  /** Figma WebTopNav `85:127` Auth axis. */
  auth?: WebTopNavAuth;
  brand?: string;
  /** Figma AR brand wordmark — `ستارتر` (not مبتدئ). */
  brandAr?: string;
  navItems?: WebTopNavItem[];
  ctaLabel?: string;
  ctaLabelAr?: string;
  onCtaClick?: () => void;
  /** Initials shown in SignedIn avatar (Figma: AK). */
  userInitials?: string;
  onUserMenuClick?: () => void;
  onNotificationsClick?: () => void;
  showUtilityActions?: boolean;
  /**
   * Theme toggle (moon/sun). When omitted, toggles `dark` on
   * `document.documentElement` (same pattern as gallery / ProductLayout hosts).
   */
  onThemeClick?: () => void;
  /**
   * Language toggle (globe). When omitted, flips `lang`/`dir` on
   * `document.documentElement` between `en` and `ar`.
   */
  onLocaleClick?: () => void;
  /** Optional controlled theme for sun/moon icon. */
  theme?: "light" | "dark";
  onSearchClick?: () => void;
}

function readDocumentTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function defaultToggleTheme() {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark");
}

function defaultToggleLocale() {
  if (typeof document === "undefined") return;
  const next = document.documentElement.lang === "ar" ? "en" : "ar";
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
}

/**
 * Figma WebTopNav `85:127` — brand · icon+label links · utilities · Guest CTA / SignedIn menu.
 * Used by WebShell as the public/dashboard top chrome.
 */
export function WebTopNav({
  locale,
  auth = "guest",
  brand = "Starter",
  brandAr = "ستارتر",
  navItems = DEFAULT_WEB_TOP_NAV_ITEMS,
  ctaLabel = "Sign in",
  ctaLabelAr = "تسجيل الدخول",
  onCtaClick,
  userInitials = "AK",
  onUserMenuClick,
  onNotificationsClick,
  showUtilityActions = true,
  onThemeClick,
  onLocaleClick,
  theme: themeProp,
  onSearchClick,
  className,
  ...props
}: WebTopNavProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const [themeTick, setThemeTick] = React.useState(0);
  const theme =
    themeProp ??
    (themeTick >= 0 ? readDocumentTheme() : "light");

  const handleTheme = () => {
    if (onThemeClick) {
      onThemeClick();
    } else {
      defaultToggleTheme();
    }
    setThemeTick((n) => n + 1);
  };

  const handleLocale = () => {
    if (onLocaleClick) {
      onLocaleClick();
    } else {
      defaultToggleLocale();
    }
  };

  return (
    <header
      data-slot="web-top-nav"
      data-auth={auth}
      className={cn(
        // Rely on ancestor `dir` for RTL — do not also flex-row-reverse (double-flip).
        "flex h-14 w-full min-w-0 shrink-0 items-center justify-between gap-2 overflow-x-clip border-b border-border bg-card px-3 sm:h-16 sm:gap-4 sm:px-6",
        className,
      )}
      {...props}
    >
      <LogoWordmark
        locale={isAr ? "ar" : "en"}
        tone="onLight"
        size="sm"
        brand={brand}
        brandAr={brandAr}
        className="min-w-0 shrink"
      />

      <nav
        className="hidden min-w-0 flex-1 items-center justify-center gap-3 text-[13px] font-medium text-text-secondary md:flex md:gap-5"
      >
        {navItems.map((item) => {
          const label = isAr && item.labelAr ? item.labelAr : item.label;
          return (
            <a
              key={item.label}
              href={item.href ?? "#"}
              className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-foreground"
            >
              {item.icon ? (
                <Icon icon={item.icon} size={24} weight="regular" />
              ) : null}
              <span>{label}</span>
            </a>
          );
        })}
      </nav>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        {showUtilityActions ? (
          <>
            <ButtonIcon
              icon={MagnifyingGlass}
              aria-label={isAr ? "بحث" : "Search"}
              tone="soft"
              className="hidden size-9 bg-background-neutral sm:inline-flex sm:size-8"
              onClick={onSearchClick}
            />
            <ButtonIcon
              icon={Globe}
              aria-label={isAr ? "اللغة" : "Language"}
              tone="soft"
              className="size-9 bg-background-neutral sm:size-8"
              onClick={handleLocale}
            />
            <ButtonIcon
              icon={theme === "dark" ? Sun : Moon}
              aria-label={isAr ? "المظهر" : "Theme"}
              tone="soft"
              className="size-9 bg-background-neutral sm:size-8"
              onClick={handleTheme}
            />
          </>
        ) : null}

        {auth === "signedIn" ? (
          <>
            <ButtonIcon
              icon={Bell}
              aria-label={isAr ? "الإشعارات" : "Notifications"}
              tone="soft"
              className="size-8 bg-background-neutral"
              onClick={onNotificationsClick}
            />
            <button
              type="button"
              data-slot="web-top-nav-user"
              onClick={onUserMenuClick ?? onCtaClick}
              aria-label={isAr ? "قائمة المستخدم" : "User menu"}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-background-neutral py-1 ps-1.5 pe-2"
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-primary-main text-[10px] font-semibold text-primary-contrast">
                {userInitials}
              </span>
              <Icon icon={CaretDown} size={18} weight="bold" />
            </button>
          </>
        ) : (
          <Button
            size="sm"
            onClick={onCtaClick}
            className="max-w-[9.5rem] truncate bg-primary-main px-2.5 text-primary-contrast hover:bg-primary-darker sm:max-w-none sm:px-px-sm dark:bg-white dark:text-primary-lighter dark:hover:bg-white/90"
          >
            {isAr ? ctaLabelAr : ctaLabel}
          </Button>
        )}
      </div>
    </header>
  );
}
