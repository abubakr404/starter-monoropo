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
}

/**
 * Figma AppTabBar `85:91` — bottom primary tabs for AppShell.
 */
export function AppTabBar({
  locale,
  tabs = DEFAULT_APP_TABS,
  activeTab,
  onTabChange,
  className,
  ...props
}: AppTabBarProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const cols = Math.min(Math.max(tabs.length, 1), 6);

  return (
    <nav
      data-slot="app-tab-bar"
      aria-label={isAr ? "التنقل" : "Primary"}
      className={cn(
        "grid shrink-0 border-t border-border bg-card px-1 pt-1",
        "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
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
            className={cn(
              "flex flex-col items-center gap-0.5 rounded-md px-1 py-1.5 text-[11px]",
              selected
                ? "font-semibold text-primary-main"
                : "font-normal text-text-secondary hover:text-foreground",
            )}
          >
            <Icon
              icon={tab.icon}
              size={24}
              weight={selected ? "fill" : "regular"}
            />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
