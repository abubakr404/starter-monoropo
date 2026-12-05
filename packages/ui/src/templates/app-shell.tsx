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
}

/**
 * Figma AppShell `47:2`: mobile frame with AppBar + content + bottom tab bar
 * (Home / Bookings / Messages / Profile), EN/AR × Light/Dark.
 */
export function AppShell({
  direction = "ltr",
  locale,
  tabs = DEFAULT_TABS,
  activeTab: activeTabProp,
  onTabChange,
  appBarProps,
  topBar,
  className,
  children,
  ...props
}: AppShellProps) {
  const resolvedLocale = locale ?? (direction === "rtl" ? "ar" : "en");
  const isAr = resolvedLocale === "ar";
  const [active, setActive] = React.useState(activeTabProp ?? tabs[0]?.id ?? "home");
  React.useEffect(() => {
    if (activeTabProp) setActive(activeTabProp);
  }, [activeTabProp]);

  return (
    <DirectionProvider direction={direction}>
      <div
        className={cn(
          "mx-auto flex h-full min-h-[640px] w-full max-w-[390px] flex-col bg-background text-foreground shadow-ui-md",
          className,
        )}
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
        <main className="min-h-0 flex-1 overflow-auto p-4">{children}</main>
        <nav
          className={cn(
            "grid grid-cols-4 border-t border-border bg-card px-1 pb-3 pt-1",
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
      </div>
    </DirectionProvider>
  );
}
