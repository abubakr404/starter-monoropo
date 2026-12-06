"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  Cards,
  DotsThree,
  Handbag,
  SquaresFour,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { Icon } from "../icons";

export interface GlassFloatingNavItem {
  id: string;
  label: string;
  labelAr?: string;
  icon: PhosphorIcon;
}

/** Default glass pill tabs — matches Mobile App `9275:16047` structure. */
export const DEFAULT_GLASS_NAV_TABS: GlassFloatingNavItem[] = [
  { id: "home", label: "Home", labelAr: "الرئيسية", icon: SquaresFour },
  { id: "orders", label: "Orders", labelAr: "الطلبات", icon: Cards },
  { id: "more", label: "More", labelAr: "المزيد", icon: DotsThree },
];

const GLASS_SURFACE =
  "relative overflow-hidden rounded-full shadow-[0_8px_40px_rgba(0,0,0,0.12)] " +
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-full " +
  "before:bg-[rgba(255,255,255,0.65)] before:backdrop-blur-[20px] " +
  "after:pointer-events-none after:absolute after:inset-0 after:rounded-full " +
  "after:bg-[#f7f7f7]/40 after:mix-blend-darken";

export interface GlassFloatingNavProps
  extends React.HTMLAttributes<HTMLElement> {
  locale?: "en" | "ar";
  tabs?: GlassFloatingNavItem[];
  activeTab?: string;
  onTabChange?: (id: string) => void;
  /** Circular glass action (cart / quick action). Defaults on. */
  showAction?: boolean;
  actionIcon?: PhosphorIcon;
  actionLabel?: string;
  actionLabelAr?: string;
  onActionClick?: () => void;
}

/**
 * Modern glassmorphism + circular/pill floating bottom nav.
 * Visual source: Mobile App `9275:16047` · Starter DS `GlassFloatingNav` `274:466`.
 */
export function GlassFloatingNav({
  locale,
  tabs = DEFAULT_GLASS_NAV_TABS,
  activeTab,
  onTabChange,
  showAction = true,
  actionIcon = Handbag,
  actionLabel = "Cart",
  actionLabelAr = "السلة",
  onActionClick,
  className,
  ...props
}: GlassFloatingNavProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";

  return (
    <nav
      data-slot="glass-floating-nav"
      data-locale={isAr ? "ar" : "en"}
      // Chrome stays LTR (action left) to match Figma 9275:16047 / 274:466;
      // only the pill uses locale direction for tab order.
      dir="ltr"
      aria-label={isAr ? "التنقل العائم" : "Floating navigation"}
      className={cn(
        "flex w-full items-center gap-4 px-6 pt-4",
        "pb-[max(1.5rem,env(safe-area-inset-bottom))]",
        className,
      )}
      {...props}
    >
      {showAction ? (
        <button
          type="button"
          data-slot="glass-floating-nav-action"
          aria-label={isAr ? actionLabelAr : actionLabel}
          onClick={onActionClick}
          className={cn(
            GLASS_SURFACE,
            "relative z-0 flex size-[54px] shrink-0 items-center justify-center",
            "text-foreground transition-transform active:scale-[0.97]",
          )}
        >
          <Icon
            icon={actionIcon}
            size={32}
            weight="regular"
            className="relative z-10"
          />
        </button>
      ) : null}

      <div
        data-slot="glass-floating-nav-pill"
        dir={isAr ? "rtl" : "ltr"}
        className={cn(
          GLASS_SURFACE,
          "relative z-0 flex min-w-0 flex-1 items-center gap-0 px-0.5",
        )}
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
                "relative z-10 flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5",
                "rounded-full px-2 py-1.5 text-[10px] leading-[1.2]",
                selected
                  ? "bg-secondary-lighter font-bold text-foreground"
                  : "font-bold text-foreground/90 hover:bg-white/30",
              )}
            >
              <Icon
                icon={tab.icon}
                size={24}
                weight={selected ? "fill" : "regular"}
              />
              <span className="w-full truncate text-center">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
