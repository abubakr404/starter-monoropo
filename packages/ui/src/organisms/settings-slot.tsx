"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import {
  SettingListItem,
  type SettingListItemType,
} from "./setting-list-item";

/**
 * Figma Overview **Slot / SettingListItem** `139:972` —
 * labeled demo grid: EN then AR × Toggle / Value / Chevron / Badge.
 */
export interface SettingsSlotProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Controlled toggle for the EN Push notifications row. */
  enChecked?: boolean;
  onEnCheckedChange?: (checked: boolean) => void;
  /** Controlled toggle for the AR notifications row. */
  arChecked?: boolean;
  onArCheckedChange?: (checked: boolean) => void;
}

const EN_ORDER: SettingListItemType[] = [
  "toggle",
  "value",
  "chevron",
  "badge",
];
const AR_ORDER: SettingListItemType[] = [
  "toggle",
  "value",
  "chevron",
  "badge",
];

export function SettingsSlot({
  enChecked = true,
  onEnCheckedChange,
  arChecked = false,
  onArCheckedChange,
  className,
  ...props
}: SettingsSlotProps) {
  return (
    <div
      data-slot="settings-slot"
      data-figma-node="139:972"
      className={cn("flex w-full max-w-[686px] flex-col gap-0", className)}
      {...props}
    >
      <p className="text-xs font-semibold text-text-secondary">SettingListItem</p>
      <div className="mt-2 grid grid-cols-1 gap-x-[14px] gap-y-[14px] sm:grid-cols-2">
        {EN_ORDER.map((type) => (
          <SettingListItem
            key={`en-${type}`}
            locale="en"
            type={type}
            checked={type === "toggle" ? enChecked : undefined}
            onCheckedChange={
              type === "toggle" ? onEnCheckedChange : undefined
            }
          />
        ))}
        {AR_ORDER.map((type) => (
          <SettingListItem
            key={`ar-${type}`}
            locale="ar"
            type={type}
            checked={type === "toggle" ? arChecked : undefined}
            onCheckedChange={
              type === "toggle" ? onArCheckedChange : undefined
            }
          />
        ))}
      </div>
    </div>
  );
}
