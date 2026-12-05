"use client";

import * as React from "react";
import { Pie } from "react-chartjs-2";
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

export type ChartPieSlice = {
  key: string;
  label: string;
  labelAr?: string;
  value: number;
  /** CSS color or token var — defaults cycle chart-1…3 */
  color?: string;
};

export interface ChartPieProps {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  slices: ChartPieSlice[];
  className?: string;
  size?: number;
  showLegend?: boolean;
  interactive?: boolean;
}

const DEFAULT_COLORS = [
  "var(--chart-1)",
  "var(--chart-3)",
  "var(--chart-4)",
] as const;

const FALLBACKS = [
  CHART_TOKEN_FALLBACKS.chart1,
  CHART_TOKEN_FALLBACKS.chart3,
  CHART_TOKEN_FALLBACKS.chart4,
] as const;

/** Demo aligned with Figma ChartPie `83:169` — Core 55 / Growth 30 / Other 15. */
export const chartPieDemoSlices: ChartPieSlice[] = [
  { key: "core", label: "Core", labelAr: "أساسي", value: 55 },
  { key: "growth", label: "Growth", labelAr: "نمو", value: 30 },
  { key: "other", label: "Other", labelAr: "أخرى", value: 15 },
];

function toEasternDigits(n: number): string {
  return String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]!);
}

/**
 * Figma ChartPie `83:169` — category share pie + side legend (EN/AR).
 */
export function ChartPie({
  title = "Category share",
  titleAr = "توزيع الفئات",
  locale,
  slices,
  className,
  size = 112,
  showLegend = true,
  interactive = true,
}: ChartPieProps) {
  ensureChartJsRegistered();
  const isAr = isArabicLocale(locale);
  const heading = isAr ? titleAr : title;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const themeKey = useDocumentThemeKey();
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;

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

  const chartData: ChartData<"pie"> = {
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

  const options: ChartOptions<"pie"> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: interactive ? undefined : false,
    plugins: {
      legend: { display: false },
      tooltip: {
        rtl: isAr,
        callbacks: {
          label: (ctx) => {
            const v = Number(ctx.raw ?? 0);
            const pct = Math.round((v / total) * 100);
            return isAr
              ? `${ctx.label} ${toEasternDigits(pct)}٪`
              : `${ctx.label} ${pct}%`;
          },
        },
      },
    },
  };

  const legendItems = slices.map((slice, i) => {
    const pct = Math.round((slice.value / total) * 100);
    const name = isAr && slice.labelAr ? slice.labelAr : slice.label;
    const pctLabel = isAr ? `${toEasternDigits(pct)}٪` : `${pct}%`;
    return {
      key: slice.key,
      label: `${name} ${pctLabel}`,
      color: colors[i],
    };
  });

  return (
    <ChartShell title={heading} className={cn(className)}>
      <div
        ref={rootRef}
        data-slot="chart-pie"
        className={cn(
          "flex w-full items-center gap-[18px]",
          isAr && "flex-row-reverse",
        )}
        dir={isAr ? "rtl" : "ltr"}
      >
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <Pie
            data={chartData}
            options={options}
            aria-label={typeof heading === "string" ? heading : "Pie chart"}
          />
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
