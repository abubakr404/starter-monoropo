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

/** Default glass pill tabs — structure from Mobile App `9275:16047`. */
export const DEFAULT_GLASS_NAV_TABS: GlassFloatingNavItem[] = [
  { id: "home", label: "Home", labelAr: "الرئيسية", icon: SquaresFour },
  { id: "orders", label: "Orders", labelAr: "الطلبات", icon: Cards },
  { id: "more", label: "More", labelAr: "المزيد", icon: DotsThree },
];

/**
 * Real glassmorphism: translucent Starter fill + backdrop-filter blur/saturate
 * on the surface itself (see `.ui-glass-surface` in theme.css). Do not put blur
 * on a clipped ::before — that kills the effect.
 */
const GLASS_SURFACE = cn(
  "ui-glass-surface relative rounded-full",
  /* no overflow-hidden — it breaks backdrop-filter sampling */
);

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
 * Shape ref: Mobile App `9275:16047` · Starter DS `GlassFloatingNav` `274:466`.
 * Colors: Starter theme tokens only (`--ui-glass-*`, primary/secondary).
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
      // Chrome stays LTR (action left) to match Figma shape; pill flips for AR.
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
            "flex size-[54px] shrink-0 items-center justify-center",
            "text-primary-main transition-transform active:scale-[0.97]",
          )}
        >
          <Icon icon={actionIcon} size={32} weight="regular" />
        </button>
      ) : null}

      <div
        data-slot="glass-floating-nav-pill"
        dir={isAr ? "rtl" : "ltr"}
        className={cn(
          GLASS_SURFACE,
          "flex min-w-0 flex-1 items-center gap-0 px-0.5 py-0.5",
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
                  ? "bg-primary-lighter font-bold text-primary-main"
                  : "font-semibold text-text-secondary hover:bg-background-paper/40 hover:text-foreground",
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
