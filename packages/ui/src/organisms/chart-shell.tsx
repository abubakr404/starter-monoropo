"use client";

import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export type ChartLegendItem = {
  key: string;
  label: ReactNode;
  color?: string;
};

export interface ChartShellProps {
  title: ReactNode;
  legend?: ChartLegendItem[];
  className?: string;
  children: ReactNode;
  /** Extra content between title/legend and plot (e.g. controls) */
  toolbar?: ReactNode;
}

/**
 * Figma Charts card chrome (`41:318`): title, optional series legend, plot slot.
 * Hosts Chart.js canvases from ChartColumn / ChartBar / ChartLine.
 * Uses logical CSS so legend/title follow `dir` (RTL-safe).
 */
export function ChartShell({
  title,
  legend,
  className,
  children,
  toolbar,
}: ChartShellProps) {
  return (
    <section
      data-slot="chart-shell"
      className={cn(
        "flex w-full max-w-[320px] flex-col gap-3 rounded-md border border-border bg-background p-4 text-foreground",
        className,
      )}
    >
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {legend && legend.length > 0 ? (
        <ul
          data-slot="chart-legend"
          className="flex flex-wrap items-center gap-3"
        >
          {legend.map((item) => (
            <li key={item.key} className="flex items-center gap-1.5">
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-[2px]"
                style={{
                  backgroundColor: item.color ?? `var(--color-${item.key})`,
                }}
              />
              <span className="text-[11px] text-muted-foreground">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {toolbar}
      <div data-slot="chart-plot" className="w-full min-w-0">
        {children}
      </div>
    </section>
  );
}
