"use client";

import * as React from "react";
import type { ApexOptions } from "apexcharts";
import { cn } from "../lib/utils";
import {
  baseApexOptions,
  useApexPalette,
  type ApexPalette,
} from "../lib/apexcharts";
import { ChartShell, type ChartLegendItem } from "./chart-shell";

type ApexChartComponent = React.ComponentType<{
  type: string;
  series: ApexOptions["series"];
  options: ApexOptions;
  height?: number | string;
  width?: number | string;
}>;

function useReactApexChart(): ApexChartComponent | null {
  const [Chart, setChart] = React.useState<ApexChartComponent | null>(null);
  React.useEffect(() => {
    let alive = true;
    void import("react-apexcharts").then((mod) => {
      if (alive) setChart(() => mod.default as ApexChartComponent);
    });
    return () => {
      alive = false;
    };
  }, []);
  return Chart;
}

export interface ApexChartShellProps {
  title?: React.ReactNode;
  titleAr?: React.ReactNode;
  locale?: "en" | "ar";
  className?: string;
  height?: number;
  showLegend?: boolean;
  interactive?: boolean;
  legend?: ChartLegendItem[];
  type: string;
  series: ApexOptions["series"];
  options?: ApexOptions;
  /** Merge plot-specific options with token base. */
  buildOptions?: (base: ApexOptions, palette: ApexPalette, rtl: boolean) => ApexOptions;
}

/**
 * Shared Apex host — ChartShell chrome + dynamic react-apexcharts (SSR-safe).
 */
export function ApexChartShell({
  title = "Chart",
  titleAr = "رسم",
  locale,
  className,
  height = 180,
  showLegend = false,
  interactive = true,
  legend,
  type,
  series,
  options,
  buildOptions,
}: ApexChartShellProps) {
  const { palette, rtl, rootRef } = useApexPalette(locale);
  const heading = rtl ? titleAr : title;
  const Chart = useReactApexChart();

  const merged = React.useMemo(() => {
    const base = baseApexOptions({
      palette,
      rtl,
      height,
      animation: interactive,
      legend: showLegend && !legend,
    });
    const next = buildOptions ? buildOptions(base, palette, rtl) : { ...base, ...options };
    return {
      ...next,
      chart: { ...base.chart, ...next.chart, height, animations: { enabled: interactive } },
      colors: next.colors ?? palette.colors,
    } satisfies ApexOptions;
  }, [palette, rtl, height, interactive, showLegend, legend, options, buildOptions]);

  return (
    <ChartShell
      title={heading}
      legend={legend}
      className={cn("gap-3 max-w-none", className)}
    >
      <div
        ref={rootRef}
        data-slot="chart-apex"
        data-chart-type={type}
        className="relative w-full min-h-[120px]"
        style={{ height }}
        dir={rtl ? "rtl" : "ltr"}
      >
        {Chart ? (
          <Chart
            type={type}
            series={series}
            options={merged}
            height={height}
            width="100%"
          />
        ) : (
          <div
            className="flex h-full items-center justify-center text-xs text-muted-foreground"
            aria-hidden
          >
            …
          </div>
        )}
      </div>
    </ChartShell>
  );
}

/* ── Demo categories shared across Apex variants ── */

export const apexCategories = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];

export const apexSeriesA = [31, 40, 28, 51, 42, 82, 56, 48, 62];
export const apexSeriesB = [11, 32, 45, 32, 34, 52, 41, 38, 44];
export const apexSeriesC = [15, 22, 18, 28, 25, 35, 30, 27, 33];
export const apexSeriesD = [8, 12, 10, 14, 16, 20, 18, 15, 19];
