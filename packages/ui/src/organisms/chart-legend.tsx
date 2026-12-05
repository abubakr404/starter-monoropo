"use client";

import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export type ChartLegendItem = {
  key: string;
  label: ReactNode;
  color?: string;
};

export interface ChartLegendProps {
  items: ChartLegendItem[];
  className?: string;
}

/**
 * Figma ChartLegend `83:231` — series key swatches for chart cards.
 */
export function ChartLegend({ items, className }: ChartLegendProps) {
  if (items.length === 0) return null;
  return (
    <ul
      data-slot="chart-legend"
      className={cn("flex flex-wrap items-center gap-3", className)}
    >
      {items.map((item) => (
        <li key={item.key} className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="size-2.5 shrink-0 rounded-[2px]"
            style={{
              backgroundColor: item.color ?? `var(--color-${item.key})`,
            }}
          />
          <span className="text-[11px] text-muted-foreground">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
