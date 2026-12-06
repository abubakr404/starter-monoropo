"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Switch } from "./switch";

export interface SettingsToggleItem {
  id: string;
  label: string;
  labelAr?: string;
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export interface SettingsToggleGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  locale?: "en" | "ar";
  items: SettingsToggleItem[];
}

/**
 * Grouped toggle rows in a muted surface — Minimal_Web Notifications pattern.
 */
export function SettingsToggleGroup({
  locale = "en",
  items,
  className,
  ...props
}: SettingsToggleGroupProps) {
  const isAr = locale === "ar";

  return (
    <div
      data-slot="settings-toggle-group"
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "divide-y divide-border overflow-hidden rounded-xl bg-background-neutral",
        className,
      )}
      {...props}
    >
      {items.map((item) => {
        const label = isAr ? (item.labelAr ?? item.label) : item.label;
        return (
          <div
            key={item.id}
            className="flex min-h-12 items-center justify-between gap-4 px-4 py-3"
          >
            <span className="min-w-0 flex-1 text-sm font-medium text-foreground">
              {label}
            </span>
            <Switch
              checked={item.checked}
              onCheckedChange={item.onCheckedChange}
              aria-label={label}
              className={cn(
                "h-5 w-9 shrink-0 border-0 data-[state=checked]:bg-primary-main data-[state=unchecked]:bg-input",
                "[&>span]:size-4 data-[state=checked]:[&>span]:translate-x-4 data-[state=unchecked]:[&>span]:translate-x-0.5",
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
