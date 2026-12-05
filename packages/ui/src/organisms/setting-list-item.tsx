"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { CaretLeft, CaretRight, GearSix } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Icon } from "../icons";
import { Switch } from "../molecules/switch";

/** Figma SettingListItem `79:167` / Overview slot `139:972` — Locale × Type. */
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

const DEFAULTS: Record<
  SettingListItemType,
  { title: string; titleAr: string; value?: string; valueAr?: string }
> = {
  toggle: {
    title: "Push notifications",
    titleAr: "الإشعارات الفورية",
  },
  value: {
    title: "Language",
    titleAr: "اللغة",
    value: "English",
    valueAr: "العربية",
  },
  chevron: {
    title: "Billing & plans",
    titleAr: "الفوترة والخطط",
  },
  badge: {
    title: "Security status",
    titleAr: "حالة الأمان",
  },
};

/**
 * Settings row — icon chip + label + trailing control.
 * Figma: SettingListItem `79:167` · Slot `139:972`.
 */
export function SettingListItem({
  locale = "en",
  type = "toggle",
  title,
  titleAr,
  value,
  valueAr,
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
  const defaults = DEFAULTS[type];
  const label = isAr
    ? (titleAr ?? defaults.titleAr)
    : (title ?? defaults.title);
  const valueText = isAr
    ? (valueAr ?? defaults.valueAr)
    : (value ?? defaults.value);
  const Chevron = isAr ? CaretLeft : CaretRight;
  const interactive = type === "chevron" || type === "value";

  return (
    <div
      data-slot="setting-list-item"
      data-type={type}
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? onClick : undefined}
      onKeyDown={
        interactive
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
          aria-label={label}
          className={cn(
            "h-5 w-9 shrink-0 border-0 data-[state=checked]:bg-primary-main data-[state=unchecked]:bg-input",
            "[&>span]:size-4 data-[state=checked]:[&>span]:translate-x-4 data-[state=unchecked]:[&>span]:translate-x-0.5",
          )}
        />
      ) : null}
      {type === "value" ? (
        <span className="shrink-0 text-xs font-medium text-text-secondary">
          {valueText}
        </span>
      ) : null}
      {type === "chevron" ? (
        <Icon
          icon={Chevron}
          size={24}
          weight="regular"
          className="shrink-0 text-foreground"
        />
      ) : null}
      {type === "badge" ? (
        <span className="shrink-0 rounded-full border border-success-border bg-success-lighter px-2 py-0.5 text-[11px] font-semibold text-success-darker">
          {isAr ? badgeLabelAr : badgeLabel}
        </span>
      ) : null}
    </div>
  );
}
