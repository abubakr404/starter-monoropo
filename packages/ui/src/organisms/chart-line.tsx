"use client";

import * as React from "react";
import {
  ChartContainer3D,
  LineChart3D,
  type ChartConfig,
  type ChartContainer3DProps,
  type LineChart3DProps,
} from "chart3dcn";
import { cn } from "../lib/utils";
import { ChartShell, type ChartLegendItem } from "./chart-shell";

export type ChartLineDatum = Record<string, string | number>;

export interface ChartLineProps<T extends ChartLineDatum = ChartLineDatum>
  extends Omit<LineChart3DProps<T>, "data" | "x" | "y" | "z"> {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  data: T[];
  x?: keyof T & string;
  y?: keyof T & string;
  z?: keyof T & string;
  config?: ChartConfig;
  className?: string;
  height?: number;
  width?: number;
  showLegend?: boolean;
  interactive?: boolean;
  containerProps?: Omit<
    ChartContainer3DProps,
    "config" | "children" | "width" | "height" | "legend"
  >;
}

const DEFAULT_CONFIG = {
  seriesA: { label: "Series A", color: "var(--chart-1)" },
  seriesB: { label: "Series B", color: "var(--chart-2)" },
} satisfies ChartConfig;

export const chartLineDemoData = [
  { x: 0, y: 40, z: 0, series: "seriesA", id: "a0" },
  { x: 1, y: 55, z: 0, series: "seriesA", id: "a1" },
  { x: 2, y: 48, z: 0, series: "seriesA", id: "a2" },
  { x: 3, y: 72, z: 0, series: "seriesA", id: "a3" },
  { x: 4, y: 66, z: 0, series: "seriesA", id: "a4" },
  { x: 5, y: 90, z: 0, series: "seriesA", id: "a5" },
  { x: 0, y: 30, z: 1, series: "seriesB", id: "b0" },
  { x: 1, y: 42, z: 1, series: "seriesB", id: "b1" },
  { x: 2, y: 58, z: 1, series: "seriesB", id: "b2" },
  { x: 3, y: 50, z: 1, series: "seriesB", id: "b3" },
  { x: 4, y: 70, z: 1, series: "seriesB", id: "b4" },
  { x: 5, y: 62, z: 1, series: "seriesB", id: "b5" },
] as const;

/**
 * Optional 3D line chart wrapper (Tour DS ChartLine) via chart3dcn `LineChart3D`.
 * Not on Figma Charts section `41:318` (Column + Bar only).
 */
export function ChartLine<T extends ChartLineDatum = ChartLineDatum>({
  title = "Trend",
  titleAr = "الاتجاه",
  locale,
  data,
  config = DEFAULT_CONFIG,
  className,
  height = 180,
  width = 288,
  showLegend = true,
  interactive = true,
  containerProps,
  x = "x" as keyof T & string,
  y = "y" as keyof T & string,
  z = "z" as keyof T & string,
  series = "series" as keyof T & string,
  id = "id" as keyof T & string,
  ...lineProps
}: ChartLineProps<T>) {
  const isAr =
    locale === "ar" ||
    (typeof document !== "undefined" &&
      document.documentElement.dir === "rtl");
  const heading = isAr ? titleAr : title;
  const legend: ChartLegendItem[] = Object.entries(config).map(([key, entry]) => ({
    key,
    label: entry.label ?? key,
    color: entry.color ?? `var(--color-${key})`,
  }));

  return (
    <ChartShell
      title={heading}
      legend={showLegend ? legend : undefined}
      className={cn(className)}
    >
      <ChartContainer3D
        config={config}
        width={width}
        height={height}
        legend={false}
        shortcuts={interactive}
        gizmo={interactive ? "bottom-left" : false}
        keymap={interactive ? undefined : false}
        animationDuration={interactive ? 600 : 0}
        aria-label={typeof heading === "string" ? heading : "Line chart"}
        {...containerProps}
      >
        <LineChart3D
          data={data}
          x={x}
          y={y}
          z={z}
          series={series}
          id={id}
          {...lineProps}
        />
      </ChartContainer3D>
    </ChartShell>
  );
}
