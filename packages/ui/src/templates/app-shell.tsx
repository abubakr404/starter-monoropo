"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  CalendarBlank,
  ChatCircle,
  House,
  UserCircle,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { DirectionProvider, type UiDirection } from "../lib/direction";
import { AppBar, type AppBarProps } from "../organisms/app-bar";
import { Icon } from "../icons";

export interface AppShellTab {
  id: string;
  label: string;
  labelAr?: string;
  icon: PhosphorIcon;
}

const DEFAULT_TABS: AppShellTab[] = [
  { id: "home", label: "Home", labelAr: "الرئيسية", icon: House },
  { id: "bookings", label: "Bookings", labelAr: "الحجوزات", icon: CalendarBlank },
  { id: "messages", label: "Messages", labelAr: "الرسائل", icon: ChatCircle },
  { id: "profile", label: "Profile", labelAr: "حسابي", icon: UserCircle },
];

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: UiDirection;
  locale?: "en" | "ar";
  tabs?: AppShellTab[];
  activeTab?: string;
  onTabChange?: (id: string) => void;
  appBarProps?: AppBarProps;
  topBar?: React.ReactNode;
  /**
   * Optional demo frame width (Figma sample ≈ 390).
   * Product / small-web mode omits this so the shell is **full viewport width**
   * (native phone chrome — no centered column / gutters).
   */
  maxWidth?: number;
  /** Hide bottom tab bar (e.g. nested gallery content). */
  hideTabs?: boolean;
}

/**
 * Figma AppShell `47:2`: AppBar + content + bottom tab bar.
 * Full-bleed by default (phone-first); pass `maxWidth` only for framed demos.
 */
export function AppShell({
  direction = "ltr",
  locale,
  tabs = DEFAULT_TABS,
  activeTab: activeTabProp,
  onTabChange,
  appBarProps,
  topBar,
  maxWidth,
  hideTabs = false,
  className,
  style,
  children,
  ...props
}: AppShellProps) {
  const resolvedLocale = locale ?? (direction === "rtl" ? "ar" : "en");
  const isAr = resolvedLocale === "ar";
  const [active, setActive] = React.useState(activeTabProp ?? tabs[0]?.id ?? "home");
  React.useEffect(() => {
    if (activeTabProp) setActive(activeTabProp);
  }, [activeTabProp]);

  const framed = typeof maxWidth === "number";

  return (
    <DirectionProvider direction={direction}>
      <div
        data-shell="app"
        className={cn(
          "flex h-dvh min-h-0 w-full flex-col bg-background text-foreground",
          "pt-[env(safe-area-inset-top)]",
          framed && "mx-auto min-h-[640px] shadow-ui-md",
          className,
        )}
        style={
          framed
            ? { maxWidth, width: "100%", ...(style as React.CSSProperties) }
            : style
        }
        {...props}
      >
        {topBar ?? (
          <AppBar
            locale={resolvedLocale}
            title={appBarProps?.title ?? "Home"}
            titleAr={appBarProps?.titleAr ?? "الرئيسية"}
            {...appBarProps}
          />
        )}
        <main className="min-h-0 flex-1 overflow-auto overscroll-contain px-4 py-3">
          {children}
        </main>
        {!hideTabs ? (
          <nav
            className={cn(
              "grid shrink-0 grid-cols-4 border-t border-border bg-card px-1 pt-1",
              "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
              isAr && "direction-rtl",
            )}
            aria-label={isAr ? "التنقل" : "Primary"}
          >
            {tabs.map((tab) => {
              const selected = tab.id === active;
              const label = isAr && tab.labelAr ? tab.labelAr : tab.label;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActive(tab.id);
                    onTabChange?.(tab.id);
                  }}
                  className={cn(
                    "flex flex-col items-center gap-0.5 rounded-md px-1 py-1.5 text-[10px] font-medium",
                    selected
                      ? "text-primary-main"
                      : "text-text-secondary hover:text-foreground",
                  )}
                >
                  <Icon
                    icon={tab.icon}
                    size={22}
                    weight={selected ? "fill" : "regular"}
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        ) : null}
      </div>
    </DirectionProvider>
  );
}
