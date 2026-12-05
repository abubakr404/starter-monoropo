"use client";

import * as React from "react";
import { Line } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import { cn } from "../lib/utils";
import {
  CHART_TOKEN_FALLBACKS,
  baseChartOptions,
  ensureChartJsRegistered,
  resolveCssColor,
  isArabicLocale,
  useDocumentThemeKey,
  type ChartSeriesMap,
} from "../lib/chartjs";
import { ChartShell, type ChartLegendItem } from "./chart-shell";

export type ChartLinePoint = {
  label: string;
  seriesA: number;
  seriesB: number;
};

export interface ChartLineProps {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  data: ChartLinePoint[];
  config?: ChartSeriesMap;
  className?: string;
  height?: number;
  showLegend?: boolean;
  interactive?: boolean;
}

const DEFAULT_CONFIG: ChartSeriesMap = {
  seriesA: { label: "Series A", color: "var(--chart-1)" },
  seriesB: { label: "Series B", color: "var(--chart-2)" },
};

export const chartLineDemoData: ChartLinePoint[] = [
  { label: "Jan", seriesA: 40, seriesB: 30 },
  { label: "Feb", seriesA: 55, seriesB: 42 },
  { label: "Mar", seriesA: 48, seriesB: 58 },
  { label: "Apr", seriesA: 72, seriesB: 50 },
  { label: "May", seriesA: 66, seriesB: 70 },
  { label: "Jun", seriesA: 90, seriesB: 62 },
];

/**
 * Optional Chart.js `line` wrapper (Tour DS ChartLine).
 * Not on Figma Charts section `41:318` (Column + Bar only).
 */
export function ChartLine({
  title = "Trend",
  titleAr = "الاتجاه",
  locale,
  data,
  config = DEFAULT_CONFIG,
  className,
  height = 160,
  showLegend = true,
  interactive = true,
}: ChartLineProps) {
  ensureChartJsRegistered();
  const isAr = isArabicLocale(locale);
  const heading = isAr ? titleAr : title;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const themeKey = useDocumentThemeKey();
  const seriesKeys = ["seriesA", "seriesB"] as const;

  const [palette, setPalette] = React.useState({
    seriesA: CHART_TOKEN_FALLBACKS.chart1,
    seriesB: CHART_TOKEN_FALLBACKS.chart2,
    muted: CHART_TOKEN_FALLBACKS.mutedForeground,
    foreground: CHART_TOKEN_FALLBACKS.foreground,
  });

  React.useLayoutEffect(() => {
    const el = rootRef.current;
    setPalette({
      seriesA: resolveCssColor(
        config.seriesA?.color ?? "var(--chart-1)",
        CHART_TOKEN_FALLBACKS.chart1,
        el,
      ),
      seriesB: resolveCssColor(
        config.seriesB?.color ?? "var(--chart-2)",
        CHART_TOKEN_FALLBACKS.chart2,
        el,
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
  }, [config, locale, themeKey]);

  const legend: ChartLegendItem[] = seriesKeys.map((key) => ({
    key,
    label: config[key]?.label ?? key,
    color: key === "seriesA" ? palette.seriesA : palette.seriesB,
  }));

  const chartData: ChartData<"line"> = {
    labels: data.map((row) => row.label),
    datasets: [
      {
        label: config.seriesA?.label ?? "Series A",
        data: data.map((row) => row.seriesA),
        borderColor: palette.seriesA,
        backgroundColor: palette.seriesA,
        tension: 0.35,
        pointRadius: 3,
        borderWidth: 2,
      },
      {
        label: config.seriesB?.label ?? "Series B",
        data: data.map((row) => row.seriesB),
        borderColor: palette.seriesB,
        backgroundColor: palette.seriesB,
        tension: 0.35,
        pointRadius: 3,
        borderWidth: 2,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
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
      className={cn(className)}
    >
      <div
        ref={rootRef}
        data-slot="chart-line-canvas"
        className="relative w-full"
        style={{ height }}
        dir={isAr ? "rtl" : "ltr"}
      >
        <Line
          data={chartData}
          options={options}
          aria-label={typeof heading === "string" ? heading : "Line chart"}
        />
      </div>
    </ChartShell>
  );
}
