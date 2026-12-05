"use client";

import * as React from "react";
import { Line } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import { cn } from "../lib/utils";
import {
  CHART_TOKEN_FALLBACKS,
  ensureChartJsRegistered,
  resolveCssColor,
  useDocumentThemeKey,
} from "../lib/chartjs";

export type ChartSparklineTone = "primary" | "positive" | "negative";

export interface ChartSparklineProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Series values (left → right). */
  values: number[];
  tone?: ChartSparklineTone;
  width?: number;
  height?: number;
  interactive?: boolean;
  fill?: boolean;
}

const TONE_VAR: Record<ChartSparklineTone, string> = {
  primary: "var(--chart-1)",
  positive: "var(--chart-3)",
  /** Raw `--ui-error-main` is HSL components only — wrap for canvas resolve. */
  negative: "hsl(var(--ui-error-main))",
};

const TONE_FALLBACK: Record<ChartSparklineTone, string> = {
  primary: CHART_TOKEN_FALLBACKS.chart1,
  positive: CHART_TOKEN_FALLBACKS.chart3,
  negative: "hsl(0 72.2% 50.6%)",
};

/** Demo series for Figma ChartSparkline `83:211` tones. */
export const chartSparklineDemoValues: Record<ChartSparklineTone, number[]> = {
  primary: [12, 18, 14, 22, 19, 28, 24, 32, 30, 36],
  positive: [8, 10, 9, 14, 16, 15, 20, 22, 26, 30],
  negative: [34, 30, 28, 24, 22, 18, 16, 12, 10, 8],
};

/**
 * Figma ChartSparkline `83:211` — compact trend line (Primary / Positive / Negative).
 */
export function ChartSparkline({
  values,
  tone = "primary",
  width = 136,
  height = 44,
  interactive = false,
  fill = true,
  className,
  ...props
}: ChartSparklineProps) {
  ensureChartJsRegistered();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const themeKey = useDocumentThemeKey();
  const [stroke, setStroke] = React.useState(TONE_FALLBACK[tone]);

  React.useLayoutEffect(() => {
    setStroke(
      resolveCssColor(TONE_VAR[tone], TONE_FALLBACK[tone], rootRef.current),
    );
  }, [tone, themeKey]);

  const fillColor = fill
    ? stroke.startsWith("rgb(")
      ? stroke.replace("rgb(", "rgba(").replace(")", ", 0.18)")
      : stroke
    : "transparent";

  const chartData: ChartData<"line"> = {
    labels: values.map((_, i) => String(i)),
    datasets: [
      {
        data: values,
        borderColor: stroke,
        backgroundColor: fillColor,
        borderWidth: 2,
        tension: 0.35,
        pointRadius: 0,
        pointHoverRadius: interactive ? 3 : 0,
        fill: fill ? "origin" : false,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: interactive ? undefined : false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: interactive },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
    elements: {
      line: { borderCapStyle: "round", borderJoinStyle: "round" },
    },
  };

  return (
    <div
      ref={rootRef}
      data-slot="chart-sparkline"
      data-tone={tone}
      className={cn("relative overflow-hidden", className)}
      style={{ width, height }}
      {...props}
    >
      <Line
        data={chartData}
        options={options}
        aria-label={`Sparkline ${tone}`}
      />
    </div>
  );
}
