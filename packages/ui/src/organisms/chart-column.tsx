"use client";

import * as React from "react";
import {
  BarChart3D,
  ChartContainer3D,
  type BarChart3DProps,
  type ChartConfig,
  type ChartContainer3DProps,
} from "chart3dcn";
import { cn } from "../lib/utils";
import { ChartShell, type ChartLegendItem } from "./chart-shell";

export type ChartColumnDatum = Record<string, string | number>;

export interface ChartColumnProps<T extends ChartColumnDatum = ChartColumnDatum>
  extends Omit<BarChart3DProps<T>, "data" | "index"> {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  data: T[];
  index: keyof T & string;
  config?: ChartConfig;
  className?: string;
  height?: number;
  width?: number;
  /** When false, hide the Figma-style legend above the plot (default true). */
  showLegend?: boolean;
  /** Disable orbit/shortcuts for static QA captures. */
  interactive?: boolean;
  containerProps?: Omit<
    ChartContainer3DProps,
    "config" | "children" | "width" | "height" | "legend"
  >;
}

const DEFAULT_CONFIG = {
  seriesA: {
    label: "Series A",
    color: "var(--chart-1)",
  },
  seriesB: {
    label: "Series B",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

/** Demo data aligned with Figma ChartColumn specimen (`40:152`). */
export const chartColumnDemoData = [
  { period: "Jan", seriesA: 48, seriesB: 36 },
  { period: "Feb", seriesA: 64, seriesB: 72 },
  { period: "Mar", seriesA: 96, seriesB: 58 },
  { period: "Apr", seriesA: 72, seriesB: 64 },
  { period: "May", seriesA: 112, seriesB: 80 },
  { period: "Jun", seriesA: 88, seriesB: 70 },
] as const;

/**
 * Figma ChartColumn (`40:152` / section `41:318`) — 3D column chart via chart3dcn
 * (`BarChart3D`), bound to starter chart tokens. Near-flat camera approximates
 * the Figma 2D specimen while keeping real 3D depth from the library.
 */
export function ChartColumn<T extends ChartColumnDatum = ChartColumnDatum>({
  title = "Series by period",
  titleAr = "السلاسل حسب الفترة",
  locale,
  data,
  index,
  config = DEFAULT_CONFIG,
  keys,
  className,
  height = 180,
  width = 288,
  showLegend = true,
  interactive = true,
  containerProps,
  ...barProps
}: ChartColumnProps<T>) {
  const isAr =
    locale === "ar" ||
    (typeof document !== "undefined" &&
      document.documentElement.dir === "rtl");
  const heading = isAr ? titleAr : title;

  const seriesKeys = keys ?? Object.keys(config);
  const legend: ChartLegendItem[] = seriesKeys.map((key) => {
    const entry = config[key];
    return {
      key,
      label: entry?.label ?? key,
      color: entry?.color ?? `var(--color-${key})`,
    };
  });

  const format = barProps.format ?? {
    x: (label: string) => label,
  };

  return (
    <ChartShell
      title={heading}
      legend={showLegend ? legend : undefined}
      className={cn("gap-3", className)}
    >
      <ChartContainer3D
        config={config}
        width={width}
        height={height}
        legend={false}
        shortcuts={interactive}
        gizmo={interactive ? "bottom-left" : false}
        keymap={interactive ? undefined : false}
        defaultView={{ yaw: Math.PI / 14, tilt: Math.PI / 10, zoom: 1.05 }}
        animationDuration={interactive ? 600 : 0}
        className="w-full [&_[data-slot=chart-3d]]:min-h-0"
        aria-label={typeof heading === "string" ? heading : "Column chart"}
        {...containerProps}
      >
        <BarChart3D
          data={data}
          index={index}
          keys={seriesKeys}
          format={format}
          {...barProps}
        />
      </ChartContainer3D>
    </ChartShell>
  );
}
