"use client";

import * as React from "react";
import { Bar } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import { cn } from "../lib/utils";
import {
  CHART_TOKEN_FALLBACKS,
  baseChartOptions,
  ensureChartJsRegistered,
  resolveCssColor,
  isArabicLocale,
  type ChartSeriesMap,
} from "../lib/chartjs";
import { ChartShell, type ChartLegendItem } from "./chart-shell";

export type ChartColumnDatum = Record<string, string | number>;

export interface ChartColumnProps<T extends ChartColumnDatum = ChartColumnDatum> {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  data: T[];
  /** Category field (x-axis labels). */
  index: keyof T & string;
  /** Series keys; defaults to keys of `config`. */
  keys?: string[];
  config?: ChartSeriesMap;
  className?: string;
  height?: number;
  showLegend?: boolean;
  /** When false, disable Chart.js animations (QA screenshots). */
  interactive?: boolean;
}

const DEFAULT_CONFIG: ChartSeriesMap = {
  seriesA: { label: "Series A", color: "var(--chart-1)" },
  seriesB: { label: "Series B", color: "var(--chart-2)" },
};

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
 * Figma ChartColumn (`40:152` / section `41:318`) — Chart.js vertical `bar`
 * (grouped columns), token colors, RTL-aware axis via `scales.x.reverse`.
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
  height = 160,
  showLegend = true,
  interactive = true,
}: ChartColumnProps<T>) {
  ensureChartJsRegistered();
  const isAr = isArabicLocale(locale);
  const heading = isAr ? titleAr : title;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const seriesKeys = React.useMemo(
    () => keys ?? Object.keys(config),
    [keys, config],
  );

  const [palette, setPalette] = React.useState<{
    series: string[];
    muted: string;
    foreground: string;
  }>(() => ({
    series: seriesKeys.map(() => CHART_TOKEN_FALLBACKS.chart1),
    muted: CHART_TOKEN_FALLBACKS.mutedForeground,
    foreground: CHART_TOKEN_FALLBACKS.foreground,
  }));

  React.useLayoutEffect(() => {
    const el = rootRef.current;
    setPalette({
      series: seriesKeys.map((key, i) =>
        resolveCssColor(
          config[key]?.color ?? `var(--chart-${(i % 5) + 1})`,
          i === 0 ? CHART_TOKEN_FALLBACKS.chart1 : CHART_TOKEN_FALLBACKS.chart2,
          el,
        ),
      ),
      muted: resolveCssColor(
        "var(--muted-foreground)",
        CHART_TOKEN_FALLBACKS.mutedForeground,
        el,
      ),
      foreground: resolveCssColor(
        "var(--foreground)",
        CHART_TOKEN_FALLBACKS.foreground,
        el,
      ),
    });
  }, [config, seriesKeys, locale]);

  const legend: ChartLegendItem[] = seriesKeys.map((key, i) => ({
    key,
    label: config[key]?.label ?? key,
    color: palette.series[i],
  }));

  const labels = data.map((row) => String(row[index] ?? ""));
  const chartData: ChartData<"bar"> = {
    labels,
    datasets: seriesKeys.map((key, i) => ({
      label: config[key]?.label ?? key,
      data: data.map((row) => Number(row[key] ?? 0)),
      backgroundColor: palette.series[i],
      borderRadius: 4,
      borderSkipped: false,
      maxBarThickness: 28,
      categoryPercentage: 0.7,
      barPercentage: 0.85,
    })),
  };

  const options: ChartOptions<"bar"> = {
    ...baseChartOptions({
      rtl: isAr,
      muted: palette.muted,
      foreground: palette.foreground,
      animation: interactive,
    }),
    scales: {
      ...baseChartOptions({
        rtl: isAr,
        muted: palette.muted,
        foreground: palette.foreground,
      }).scales,
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: { display: false },
        ticks: { display: false },
      },
    },
  };

  return (
    <ChartShell
      title={heading}
      legend={showLegend ? legend : undefined}
      className={cn("gap-3", className)}
    >
      <div
        ref={rootRef}
        data-slot="chart-column-canvas"
        className="relative w-full"
        style={{ height }}
        dir={isAr ? "rtl" : "ltr"}
      >
        <Bar
          data={chartData}
          options={options}
          aria-label={typeof heading === "string" ? heading : "Column chart"}
        />
      </div>
    </ChartShell>
  );
}
