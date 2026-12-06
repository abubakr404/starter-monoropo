"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  Bell,
  CreditCard,
  Key,
  ShareNetwork,
  User,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Icon } from "../icons";

export interface SettingsTabItem {
  id: string;
  label: string;
  labelAr?: string;
  icon?: PhosphorIcon;
}

export interface SettingsTabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  locale?: "en" | "ar";
  items?: SettingsTabItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
}

export const DEFAULT_SETTINGS_TABS: SettingsTabItem[] = [
  { id: "general", label: "General", labelAr: "عام", icon: User },
  { id: "billing", label: "Billing", labelAr: "الفوترة", icon: CreditCard },
  {
    id: "notifications",
    label: "Notifications",
    labelAr: "الإشعارات",
    icon: Bell,
  },
  {
    id: "social",
    label: "Social links",
    labelAr: "روابط اجتماعية",
    icon: ShareNetwork,
  },
  { id: "security", label: "Security", labelAr: "الأمان", icon: Key },
];

/**
 * Underline account tabs — Minimal_Web Account Settings pattern.
 */
export function SettingsTabs({
  locale = "en",
  items = DEFAULT_SETTINGS_TABS,
  activeId,
  onSelect,
  className,
  ...props
}: SettingsTabsProps) {
  const isAr = locale === "ar";

  return (
    <div
      data-slot="settings-tabs"
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      role="tablist"
      className={cn(
        "flex w-full gap-1 overflow-x-auto border-b border-border",
        className,
      )}
      {...props}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        const label = isAr ? (item.labelAr ?? item.label) : item.label;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect?.(item.id)}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition-colors",
              active
                ? "border-foreground text-foreground"
                : "border-transparent text-text-secondary hover:text-foreground",
            )}
          >
            {item.icon ? (
              <Icon
                icon={item.icon}
                size={18}
                weight={active ? "fill" : "regular"}
                className="shrink-0"
              />
            ) : null}
            <span className="whitespace-nowrap">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
