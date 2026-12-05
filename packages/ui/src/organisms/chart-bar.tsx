"use client";

import * as React from "react";
import { Bar } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import { cn } from "../lib/utils";
import {
  CHART_TOKEN_FALLBACKS,
  ensureChartJsRegistered,
  resolveCssColor,
  isArabicLocale,
} from "../lib/chartjs";
import { ChartShell } from "./chart-shell";

export type ChartBarTone =
  | "primary"
  | "info"
  | "success"
  | "warning"
  | "secondary";

export type ChartBarItem = {
  key: string;
  label: React.ReactNode;
  labelAr?: React.ReactNode;
  value: number;
  tone?: ChartBarTone;
};

export interface ChartBarProps {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  items: ChartBarItem[];
  /** Domain max for the track; defaults to the largest item value. */
  max?: number;
  className?: string;
  height?: number;
  interactive?: boolean;
}

const TONE_VAR: Record<ChartBarTone, string> = {
  primary: "var(--chart-1)",
  info: "var(--chart-2)",
  success: "var(--chart-3)",
  warning: "var(--chart-4)",
  secondary: "var(--chart-5)",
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
 * Figma ChartBar (`40:187`) — Chart.js horizontal `bar` (`indexAxis: "y"`)
 * with a stacked muted track dataset to approximate the pill track + fill.
 * RTL: `scales.y.reverse` keeps first category at the top reading order.
 */
export function ChartBar({
  title = "Top categories",
  titleAr = "أعلى الفئات",
  locale,
  items,
  max,
  className,
  height = 220,
  interactive = true,
}: ChartBarProps) {
  ensureChartJsRegistered();
  const isAr = isArabicLocale(locale);
  const heading = isAr ? titleAr : title;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const domain = max ?? Math.max(...items.map((item) => item.value), 1);

  const [colors, setColors] = React.useState({
    fills: items.map(() => CHART_TOKEN_FALLBACKS.chart1),
    track: CHART_TOKEN_FALLBACKS.muted,
    muted: CHART_TOKEN_FALLBACKS.mutedForeground,
    foreground: CHART_TOKEN_FALLBACKS.foreground,
  });

  React.useLayoutEffect(() => {
    const el = rootRef.current;
    setColors({
      fills: items.map((item) =>
        resolveCssColor(
          TONE_VAR[item.tone ?? "primary"],
          CHART_TOKEN_FALLBACKS.chart1,
          el,
        ),
      ),
      track: resolveCssColor("var(--muted)", CHART_TOKEN_FALLBACKS.muted, el),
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
  }, [items, locale]);

  const labels = items.map((item) => {
    const label = isAr && item.labelAr != null ? item.labelAr : item.label;
    return typeof label === "string" ? label : item.key;
  });

  const chartData: ChartData<"bar"> = {
    labels,
    datasets: [
      {
        label: "value",
        data: items.map((item) => item.value),
        backgroundColor: colors.fills,
        borderSkipped: false,
        borderRadius: Number.MAX_VALUE,
        barThickness: 12,
        stack: "track",
      },
      {
        label: "remainder",
        data: items.map((item) => Math.max(0, domain - item.value)),
        backgroundColor: colors.track,
        borderSkipped: false,
        borderRadius: Number.MAX_VALUE,
        barThickness: 12,
        stack: "track",
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    animation: interactive ? undefined : false,
    locale: isAr ? "ar" : "en-US",
    plugins: {
      legend: { display: false },
      tooltip: {
        rtl: isAr,
        filter: (item) => item.datasetIndex === 0,
        callbacks: {
          label: (ctx) => `${ctx.parsed.x}`,
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        min: 0,
        max: domain,
        reverse: isAr,
        display: false,
        border: { display: false },
        grid: { display: false },
      },
      y: {
        stacked: true,
        reverse: false,
        border: { display: false },
        grid: { display: false },
        ticks: {
          color: colors.foreground,
          font: { size: 12, family: "inherit", weight: 500 },
          crossAlign: isAr ? "far" : "near",
        },
      },
    },
  };

  return (
    <ChartShell title={heading} className={cn("gap-3.5", className)}>
      <div
        ref={rootRef}
        data-slot="chart-bar-canvas"
        className="relative w-full"
        style={{ height }}
        dir={isAr ? "rtl" : "ltr"}
      >
        <Bar
          data={chartData}
          options={options}
          aria-label={typeof heading === "string" ? heading : "Bar chart"}
        />
      </div>
    </ChartShell>
  );
}
