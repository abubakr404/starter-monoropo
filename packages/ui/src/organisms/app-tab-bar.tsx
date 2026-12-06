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
import { useDirection } from "../lib/direction";
import { Icon } from "../icons";

export interface AppTabBarItem {
  id: string;
  label: string;
  labelAr?: string;
  icon: PhosphorIcon;
}

export const DEFAULT_APP_TABS: AppTabBarItem[] = [
  { id: "home", label: "Home", labelAr: "الرئيسية", icon: House },
  {
    id: "bookings",
    label: "Bookings",
    labelAr: "الحجوزات",
    icon: CalendarBlank,
  },
  {
    id: "messages",
    label: "Messages",
    labelAr: "الرسائل",
    icon: ChatCircle,
  },
  { id: "profile", label: "Profile", labelAr: "حسابي", icon: UserCircle },
];

export interface AppTabBarProps extends React.HTMLAttributes<HTMLElement> {
  locale?: "en" | "ar";
  tabs?: AppTabBarItem[];
  activeTab?: string;
  onTabChange?: (id: string) => void;
  /** Solid classic bar (default) vs reserved for shell chrome parity. */
  variant?: "classic" | "solid";
}

/**
 * Classic / solid bottom nav — Figma AppTabBar `85:91`.
 * Alias: {@link BottomNav}.
 */
export function AppTabBar({
  locale,
  tabs = DEFAULT_APP_TABS,
  activeTab,
  onTabChange,
  variant = "classic",
  className,
  ...props
}: AppTabBarProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";

  return (
    <nav
      data-slot="app-tab-bar"
      data-variant={variant === "solid" ? "solid" : "classic"}
      aria-label={isAr ? "التنقل" : "Primary"}
      className={cn(
        "flex h-16 w-full shrink-0 items-center justify-between border-t border-border",
        "bg-background-paper px-5 py-2",
        "pb-[max(0.5rem,env(safe-area-inset-bottom))]",
        className,
      )}
      {...props}
    >
      {tabs.map((tab) => {
        const selected = tab.id === activeTab;
        const label = isAr && tab.labelAr ? tab.labelAr : tab.label;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange?.(tab.id)}
            aria-current={selected ? "page" : undefined}
            className={cn(
              "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 overflow-hidden",
              "px-1 text-[11px] leading-none",
              selected
                ? "font-semibold text-primary-main"
                : "font-normal text-text-secondary hover:text-foreground",
            )}
          >
            <Icon
              icon={tab.icon}
              size={24}
              weight={selected ? "regular" : "regular"}
            />
            <span className="truncate">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/** Classic solid bottom navigation — same as {@link AppTabBar}. */
export const BottomNav = AppTabBar;
export type BottomNavProps = AppTabBarProps;
export type BottomNavItem = AppTabBarItem;
