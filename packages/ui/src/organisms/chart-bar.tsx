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
  useDocumentThemeKey,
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

type RowColors = { fill: string; track: string };

function ChartBarTrack({
  value,
  domain,
  fill,
  track,
  isAr,
  interactive,
  ariaLabel,
}: {
  value: number;
  domain: number;
  fill: string;
  track: string;
  isAr: boolean;
  interactive: boolean;
  ariaLabel: string;
}) {
  ensureChartJsRegistered();
  const chartData: ChartData<"bar"> = {
    labels: [""],
    datasets: [
      {
        label: "value",
        data: [value],
        backgroundColor: fill,
        borderSkipped: false,
        borderRadius: Number.MAX_VALUE,
        barThickness: 12,
        stack: "track",
      },
      {
        label: "remainder",
        data: [Math.max(0, domain - value)],
        backgroundColor: track,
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
    plugins: {
      legend: { display: false },
      tooltip: {
        rtl: isAr,
        filter: (item) => item.datasetIndex === 0,
        callbacks: { label: (ctx) => `${ctx.parsed.x}` },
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
        display: false,
        border: { display: false },
        grid: { display: false },
      },
    },
  };

  return (
    <div className="h-3 w-full" role="meter" aria-valuemin={0} aria-valuemax={domain} aria-valuenow={value} aria-label={ariaLabel}>
      <Bar data={chartData} options={options} />
    </div>
  );
}

/**
 * Figma ChartBar (`40:187`) — label above full-width pill track (HTML),
 * fill via Chart.js horizontal stacked bar (no Y-axis ticks → no clipping).
 */
export function ChartBar({
  title = "Top categories",
  titleAr = "أعلى الفئات",
  locale,
  items,
  max,
  className,
  interactive = true,
}: ChartBarProps) {
  const isAr = isArabicLocale(locale);
  const heading = isAr ? titleAr : title;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const themeKey = useDocumentThemeKey();
  const domain = max ?? Math.max(...items.map((item) => item.value), 1);

  const [rowColors, setRowColors] = React.useState<RowColors[]>(() =>
    items.map(() => ({
      fill: CHART_TOKEN_FALLBACKS.chart1,
      track: CHART_TOKEN_FALLBACKS.muted,
    })),
  );

  React.useLayoutEffect(() => {
    const el = rootRef.current;
    setRowColors(
      items.map((item) => ({
        fill: resolveCssColor(
          TONE_VAR[item.tone ?? "primary"],
          CHART_TOKEN_FALLBACKS.chart1,
          el,
        ),
        track: resolveCssColor("var(--muted)", CHART_TOKEN_FALLBACKS.muted, el),
      })),
    );
  }, [items, locale, themeKey]);

  return (
    <ChartShell title={heading} className={cn("gap-3.5", className)}>
      <div
        ref={rootRef}
        data-slot="chart-bar-list"
        className="flex w-full flex-col gap-3.5"
        dir={isAr ? "rtl" : "ltr"}
      >
        {items.map((item, i) => {
          const label =
            isAr && item.labelAr != null ? item.labelAr : item.label;
          const labelText = typeof label === "string" ? label : item.key;
          const colors = rowColors[i] ?? {
            fill: CHART_TOKEN_FALLBACKS.chart1,
            track: CHART_TOKEN_FALLBACKS.muted,
          };
          return (
            <div key={item.key} className="flex w-full flex-col gap-1">
              <span className="text-xs font-medium text-foreground">
                {label}
              </span>
              <ChartBarTrack
                value={item.value}
                domain={domain}
                fill={colors.fill}
                track={colors.track}
                isAr={isAr}
                interactive={interactive}
                ariaLabel={labelText}
              />
            </div>
          );
        })}
      </div>
    </ChartShell>
  );
}
