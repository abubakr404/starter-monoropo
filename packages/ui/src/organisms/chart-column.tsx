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
  useDocumentThemeKey,
  type ChartSeriesMap,
} from "../lib/chartjs";
import { ChartShell, type ChartLegendItem } from "./chart-shell";

export type ChartColumnSeriesKey = "seriesA" | "seriesB";

/** One vertical bar — Figma ChartColumn uses alternating singles, not groups. */
export type ChartColumnBar = {
  period: string;
  value: number;
  series: ChartColumnSeriesKey;
};

export interface ChartColumnProps {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  data: ChartColumnBar[];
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

/**
 * Demo aligned with Figma `40:152`: six alternating single bars (A/B/A/B/A/B),
 * heights from the specimen. Labels Jan–Jun align under every bar (no
 * `justify-end` empty leading slots from the Figma layout quirk).
 */
export const chartColumnDemoData: ChartColumnBar[] = [
  { period: "Jan", value: 48, series: "seriesA" },
  { period: "Feb", value: 72, series: "seriesB" },
  { period: "Mar", value: 96, series: "seriesA" },
  { period: "Apr", value: 64, series: "seriesB" },
  { period: "May", value: 112, series: "seriesA" },
  { period: "Jun", value: 80, series: "seriesB" },
];

/**
 * Figma ChartColumn (`40:152` / section `41:318`) — Chart.js vertical `bar`
 * with one dataset of alternating series colors (not grouped 2×N).
 */
export function ChartColumn({
  title = "Series by period",
  titleAr = "السلاسل حسب الفترة",
  locale,
  data,
  config = DEFAULT_CONFIG,
  className,
  height = 160,
  showLegend = true,
  interactive = true,
}: ChartColumnProps) {
  ensureChartJsRegistered();
  const isAr = isArabicLocale(locale);
  const heading = isAr ? titleAr : title;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const themeKey = useDocumentThemeKey();

  const [palette, setPalette] = React.useState<{
    seriesA: string;
    seriesB: string;
    muted: string;
    foreground: string;
  }>(() => ({
    seriesA: CHART_TOKEN_FALLBACKS.chart1,
    seriesB: CHART_TOKEN_FALLBACKS.chart2,
    muted: CHART_TOKEN_FALLBACKS.mutedForeground,
    foreground: CHART_TOKEN_FALLBACKS.foreground,
  }));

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

  const legend: ChartLegendItem[] = [
    {
      key: "seriesA",
      label: config.seriesA?.label ?? "Series A",
      color: palette.seriesA,
    },
    {
      key: "seriesB",
      label: config.seriesB?.label ?? "Series B",
      color: palette.seriesB,
    },
  ];

  const barColors = data.map((row) =>
    row.series === "seriesA" ? palette.seriesA : palette.seriesB,
  );

  const chartData: ChartData<"bar"> = {
    labels: data.map((row) => row.period),
    datasets: [
      {
        label: "value",
        data: data.map((row) => row.value),
        backgroundColor: barColors,
        borderRadius: 4,
        borderSkipped: false,
        maxBarThickness: 28,
        categoryPercentage: 0.85,
        barPercentage: 0.9,
      },
    ],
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
