"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { SignOut } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Icon } from "../icons";

export interface SettingsNavItem {
  id: string;
  label: string;
  labelAr?: string;
  icon?: PhosphorIcon;
}

export interface SettingsNavProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  locale?: "en" | "ar";
  items: SettingsNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  logoutLabel?: string;
  logoutLabelAr?: string;
  onLogout?: () => void;
  showLogout?: boolean;
}

/**
 * Vertical settings category nav — Tour Host Settings rail pattern.
 */
export function SettingsNav({
  locale = "en",
  items,
  activeId,
  onSelect,
  logoutLabel = "Logout",
  logoutLabelAr = "تسجيل الخروج",
  onLogout,
  showLogout = true,
  className,
  ...props
}: SettingsNavProps) {
  const isAr = locale === "ar";

  return (
    <nav
      data-slot="settings-nav"
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-full max-w-[280px] flex-col gap-1 rounded-xl border border-border bg-card p-2 shadow-sm",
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
            data-active={active ? "true" : undefined}
            onClick={() => onSelect?.(item.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm font-medium transition-colors",
              active
                ? "bg-primary-main/10 text-primary-main"
                : "text-text-secondary hover:bg-background-neutral hover:text-foreground",
            )}
          >
            {item.icon ? (
              <Icon
                icon={item.icon}
                size={20}
                weight={active ? "fill" : "regular"}
                className="shrink-0"
              />
            ) : null}
            <span className="min-w-0 flex-1 truncate">{label}</span>
          </button>
        );
      })}
      {showLogout ? (
        <button
          type="button"
          onClick={onLogout}
          className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm font-medium text-error-main transition-colors hover:bg-error-lighter"
        >
          <Icon icon={SignOut} size={20} weight="regular" className="shrink-0" />
          <span className="min-w-0 flex-1 truncate">
            {isAr ? logoutLabelAr : logoutLabel}
          </span>
        </button>
      ) : null}
    </nav>
  );
}
