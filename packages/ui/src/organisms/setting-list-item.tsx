"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { CaretLeft, CaretRight, GearSix } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Icon } from "../icons";
import { Switch } from "../molecules/switch";

/** Figma SettingListItem `79:167` — Locale × Type. */
export type SettingListItemType = "toggle" | "value" | "chevron" | "badge";

export interface SettingListItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  locale?: "en" | "ar";
  type?: SettingListItemType;
  title?: string;
  titleAr?: string;
  value?: string;
  valueAr?: string;
  badgeLabel?: string;
  badgeLabelAr?: string;
  icon?: PhosphorIcon;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  onClick?: () => void;
}

/**
 * Settings row — icon + label + trailing control (toggle / value / chevron / badge).
 */
export function SettingListItem({
  locale = "en",
  type = "toggle",
  title = "Push notifications",
  titleAr = "الإشعارات الفورية",
  value = "English",
  valueAr = "العربية",
  badgeLabel = "Verified",
  badgeLabelAr = "موثق",
  icon = GearSix,
  checked = true,
  onCheckedChange,
  onClick,
  className,
  ...props
}: SettingListItemProps) {
  const isAr = locale === "ar";
  const label = isAr ? titleAr : title;
  const Chevron = isAr ? CaretLeft : CaretRight;

  return (
    <div
      data-slot="setting-list-item"
      data-type={type}
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      role={type === "chevron" || type === "value" ? "button" : undefined}
      tabIndex={type === "chevron" || type === "value" ? 0 : undefined}
      onClick={type === "chevron" || type === "value" ? onClick : undefined}
      onKeyDown={
        type === "chevron" || type === "value"
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      className={cn(
        "flex h-[52px] w-full max-w-[320px] items-center gap-3 rounded-[10px] border border-border bg-card px-3.5",
        className,
      )}
      {...props}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-background-neutral">
        <Icon icon={icon} size={24} weight="regular" />
      </span>
      <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">
        {label}
      </span>
      {type === "toggle" ? (
        <Switch
          checked={checked}
          onCheckedChange={onCheckedChange}
          className="h-5 w-9 shrink-0"
          aria-label={label}
        />
      ) : null}
      {type === "value" ? (
        <span className="shrink-0 text-xs font-medium text-text-secondary">
          {isAr ? valueAr : value}
        </span>
      ) : null}
      {type === "chevron" ? (
        <Icon icon={Chevron} size={24} weight="regular" className="shrink-0 text-text-secondary" />
      ) : null}
      {type === "badge" ? (
        <span className="shrink-0 rounded-full border border-success-border bg-success-lighter px-2 py-0.5 text-[11px] font-semibold text-success-darker">
          {isAr ? badgeLabelAr : badgeLabel}
        </span>
      ) : null}
    </div>
  );
}
