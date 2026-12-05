"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  CalendarBlank,
  GearSix,
  House,
  SquaresFour,
  Wallet,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { LogoMark } from "../atoms/logo-mark";
import { Icon } from "../icons";
import { useDirection } from "../lib/direction";

export interface HostSidebarItem {
  id: string;
  label: string;
  labelAr?: string;
  icon: PhosphorIcon;
  active?: boolean;
  href?: string;
}

const DEFAULT_ITEMS: HostSidebarItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    labelAr: "لوحة التحكم",
    icon: SquaresFour,
    active: true,
  },
  { id: "listings", label: "Listings", labelAr: "القوائم", icon: House },
  {
    id: "bookings",
    label: "Bookings",
    labelAr: "الحجوزات",
    icon: CalendarBlank,
  },
  { id: "wallet", label: "Wallet", labelAr: "المحفظة", icon: Wallet },
  { id: "settings", label: "Settings", labelAr: "الإعدادات", icon: GearSix },
];

export interface HostSidebarProps extends React.HTMLAttributes<HTMLElement> {
  brand?: string;
  brandAr?: string;
  items?: HostSidebarItem[];
  locale?: "en" | "ar";
  onNavigate?: (id: string) => void;
}

/** Figma HostSidebar `52:9` — fixed 280px, brand + nav (EN/AR × Light/Dark). */
export function HostSidebar({
  brand = "Starter",
  brandAr = "مبتدئ",
  items = DEFAULT_ITEMS,
  locale,
  onNavigate,
  className,
  style,
  ...props
}: HostSidebarProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const title = isAr ? brandAr : brand;

  return (
    <aside
      className={cn(
        "flex w-[280px] min-w-[280px] shrink-0 flex-col gap-2 border border-border bg-card px-4 py-5 text-card-foreground",
        className,
      )}
      style={{ width: 280, minWidth: 280, ...style }}
      {...props}
    >
      <div
        className={cn(
          "flex h-10 items-center gap-2.5",
          isAr && "flex-row-reverse justify-end",
        )}
      >
        <LogoMark tone="primary" size="sm" className="dark:hidden" />
        <LogoMark tone="onDark" size="sm" className="hidden dark:inline-flex" />
        <span className="text-base font-semibold">{title}</span>
      </div>
      <nav className="flex flex-col gap-1">
        {items.map((item) => {
          const label = isAr && item.labelAr ? item.labelAr : item.label;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate?.(item.id)}
              className={cn(
                "flex h-10 w-full items-center gap-2.5 rounded-lg px-3 text-[13px] transition-colors",
                isAr && "flex-row-reverse justify-end text-right",
                item.active
                  ? "font-semibold text-primary-dark bg-primary-lighter dark:bg-[hsl(var(--ui-primary-500))] dark:text-white"
                  : "font-medium text-text-secondary hover:bg-background-neutral",
              )}
            >
              <Icon
                icon={item.icon}
                size={20}
                weight={item.active ? "bold" : "regular"}
                className={cn(
                  item.active
                    ? "text-primary-dark dark:text-white"
                    : "text-current",
                )}
              />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
