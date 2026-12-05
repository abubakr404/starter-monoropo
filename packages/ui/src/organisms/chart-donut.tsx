"use client";

import * as React from "react";
import { Doughnut } from "react-chartjs-2";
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
import { ChartLegend } from "./chart-legend";

export type ChartDonutSlice = {
  key: string;
  label: string;
  labelAr?: string;
  value: number;
  color?: string;
};

export interface ChartDonutProps {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  slices: ChartDonutSlice[];
  /** Center label (e.g. "2.8k"); Arabic override via `centerLabelAr`. */
  centerLabel?: string;
  centerLabelAr?: string;
  className?: string;
  size?: number;
  cutout?: string | number;
  showLegend?: boolean;
  interactive?: boolean;
}

const DEFAULT_COLORS = [
  "var(--chart-1)",
  "var(--chart-3)",
  "var(--chart-5)",
] as const;

const FALLBACKS = [
  CHART_TOKEN_FALLBACKS.chart1,
  CHART_TOKEN_FALLBACKS.chart3,
  CHART_TOKEN_FALLBACKS.chart5,
] as const;

/** Demo aligned with Figma ChartDonut `83:205`. */
export const chartDonutDemoSlices: ChartDonutSlice[] = [
  { key: "completed", label: "Completed", labelAr: "مكتمل", value: 62 },
  { key: "active", label: "Active", labelAr: "قيد التنفيذ", value: 24 },
  { key: "remaining", label: "Remaining", labelAr: "متبقي", value: 14 },
];

/**
 * Figma ChartDonut `83:205` — ring chart with center total + side legend.
 */
export function ChartDonut({
  title = "Total volume",
  titleAr = "إجمالي الحجوزات",
  locale,
  slices,
  centerLabel = "2.8k",
  centerLabelAr = "٢.٨ ألف",
  className,
  size = 112,
  cutout = "68%",
  showLegend = true,
  interactive = true,
}: ChartDonutProps) {
  ensureChartJsRegistered();
  const isAr = isArabicLocale(locale);
  const heading = isAr ? titleAr : title;
  const center = isAr ? centerLabelAr : centerLabel;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const themeKey = useDocumentThemeKey();

  const [colors, setColors] = React.useState<string[]>(() =>
    slices.map((_, i) => FALLBACKS[i % FALLBACKS.length]!),
  );

  React.useLayoutEffect(() => {
    const el = rootRef.current;
    setColors(
      slices.map((slice, i) =>
        resolveCssColor(
          slice.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length],
          FALLBACKS[i % FALLBACKS.length]!,
          el,
        ),
      ),
    );
  }, [slices, themeKey]);

  const chartData: ChartData<"doughnut"> = {
    labels: slices.map((s) => (isAr && s.labelAr ? s.labelAr : s.label)),
    datasets: [
      {
        data: slices.map((s) => s.value),
        backgroundColor: colors,
        borderWidth: 0,
        hoverOffset: interactive ? 4 : 0,
      },
    ],
  };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout,
    animation: interactive ? undefined : false,
    plugins: {
      legend: { display: false },
      tooltip: { rtl: isAr },
    },
  };

  const legendItems = slices.map((slice, i) => ({
    key: slice.key,
    label: isAr && slice.labelAr ? slice.labelAr : slice.label,
    color: colors[i],
  }));

  return (
    <ChartShell title={heading} className={cn(className)}>
      <div
        ref={rootRef}
        data-slot="chart-donut"
        className={cn(
          "flex w-full items-center gap-[18px]",
          isAr && "flex-row-reverse",
        )}
        dir={isAr ? "rtl" : "ltr"}
      >
        <div
          className="relative shrink-0"
          style={{ width: size, height: size }}
        >
          <Doughnut
            data={chartData}
            options={options}
            aria-label={typeof heading === "string" ? heading : "Donut chart"}
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="text-[16px] font-bold text-foreground">
              {center}
            </span>
          </div>
        </div>
        {showLegend ? (
          <ChartLegend
            items={legendItems}
            className={cn(
              "flex-col items-start gap-2",
              isAr && "items-end",
            )}
          />
        ) : null}
      </div>
    </ChartShell>
  );
}
