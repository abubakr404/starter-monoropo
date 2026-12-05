"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChartShell } from "./chart-shell";

export type ChartBarTone = "primary" | "info" | "success" | "warning" | "secondary";

export type ChartBarItem = {
  key: string;
  label: React.ReactNode;
  labelAr?: React.ReactNode;
  /** Absolute value used for fill ratio against `max`. */
  value: number;
  tone?: ChartBarTone;
};

export interface ChartBarProps {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  items: ChartBarItem[];
  /** Domain max; defaults to the largest item value. */
  max?: number;
  className?: string;
}

const TONE_CLASS: Record<ChartBarTone, string> = {
  primary: "bg-primary",
  info: "bg-info",
  success: "bg-success",
  warning: "bg-warning",
  secondary: "bg-secondary",
};

/** Demo rows aligned with Figma ChartBar specimen (`40:187`). */
export const chartBarDemoItems: ChartBarItem[] = [
  { key: "a", label: "Category A", labelAr: "الفئة أ", value: 220, tone: "primary" },
  { key: "b", label: "Category B", labelAr: "الفئة ب", value: 180, tone: "info" },
  { key: "c", label: "Category C", labelAr: "الفئة ج", value: 140, tone: "success" },
  { key: "d", label: "Category D", labelAr: "الفئة د", value: 100, tone: "primary" },
  { key: "e", label: "Category E", labelAr: "الفئة هـ", value: 70, tone: "info" },
];

/**
 * Figma ChartBar (`40:187`) — horizontal ranked bars with track + fill.
 *
 * **2D fallback:** chart3dcn `BarChart3D` only draws vertical columns on a
 * floor; this Figma type is a flat progress-style ranking list, so it stays
 * CSS/HTML bound to design tokens (RTL via logical properties).
 */
export function ChartBar({
  title = "Top categories",
  titleAr = "أعلى الفئات",
  locale,
  items,
  max,
  className,
}: ChartBarProps) {
  const isAr =
    locale === "ar" ||
    (typeof document !== "undefined" &&
      document.documentElement.dir === "rtl");
  const heading = isAr ? titleAr : title;
  const domain = max ?? Math.max(...items.map((item) => item.value), 1);

  return (
    <ChartShell title={heading} className={cn("gap-3.5", className)}>
      <ul className="flex w-full flex-col gap-3.5" data-slot="chart-bar-list">
        {items.map((item) => {
          const label = isAr && item.labelAr != null ? item.labelAr : item.label;
          const pct = Math.max(0, Math.min(100, (item.value / domain) * 100));
          const tone = item.tone ?? "primary";
          return (
            <li key={item.key} className="flex w-full flex-col gap-1">
              <span className="text-xs font-medium text-foreground">{label}</span>
              <div
                className="flex h-3 w-full overflow-hidden rounded-full bg-muted"
                role="meter"
                aria-valuemin={0}
                aria-valuemax={domain}
                aria-valuenow={item.value}
                aria-label={typeof label === "string" ? label : item.key}
              >
                <div
                  className={cn("h-full rounded-full", TONE_CLASS[tone])}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </ChartShell>
  );
}
