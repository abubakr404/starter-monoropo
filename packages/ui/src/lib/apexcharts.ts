"use client";

import * as React from "react";
import type { ApexOptions } from "apexcharts";
import {
  CHART_TOKEN_FALLBACKS,
  isArabicLocale,
  resolveCssColor,
  useDocumentThemeKey,
} from "./chartjs";

export { isArabicLocale, useDocumentThemeKey, resolveCssColor, CHART_TOKEN_FALLBACKS };

export type ApexPalette = {
  colors: string[];
  muted: string;
  foreground: string;
  background: string;
  border: string;
};

/** Resolve Starter chart tokens for Apex series colors. */
export function useApexPalette(locale?: "en" | "ar"): {
  palette: ApexPalette;
  rtl: boolean;
  rootRef: React.RefObject<HTMLDivElement | null>;
  themeKey: number;
} {
  const rtl = isArabicLocale(locale);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const themeKey = useDocumentThemeKey();
  const [palette, setPalette] = React.useState<ApexPalette>(() => ({
    colors: [
      CHART_TOKEN_FALLBACKS.chart1,
      CHART_TOKEN_FALLBACKS.chart2,
      CHART_TOKEN_FALLBACKS.chart3,
      CHART_TOKEN_FALLBACKS.chart4,
      CHART_TOKEN_FALLBACKS.chart5,
    ],
    muted: CHART_TOKEN_FALLBACKS.mutedForeground,
    foreground: CHART_TOKEN_FALLBACKS.foreground,
    background: "#ffffff",
    border: "hsl(214.3 31.8% 91.4%)",
  }));

  React.useLayoutEffect(() => {
    const el = rootRef.current;
    setPalette({
      colors: [
        resolveCssColor("var(--chart-1)", CHART_TOKEN_FALLBACKS.chart1, el),
        resolveCssColor("var(--chart-2)", CHART_TOKEN_FALLBACKS.chart2, el),
        resolveCssColor("var(--chart-3)", CHART_TOKEN_FALLBACKS.chart3, el),
        resolveCssColor("var(--chart-4)", CHART_TOKEN_FALLBACKS.chart4, el),
        resolveCssColor("var(--chart-5)", CHART_TOKEN_FALLBACKS.chart5, el),
      ],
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
      background: resolveCssColor("var(--background)", "#ffffff", el),
      border: resolveCssColor(
        "var(--border)",
        "hsl(214.3 31.8% 91.4%)",
        el,
      ),
    });
  }, [locale, themeKey]);

  return { palette, rtl, rootRef, themeKey };
}

/** Shared Apex defaults: token colors, no built-in toolbar, RTL-aware. */
export function baseApexOptions(opts: {
  palette: ApexPalette;
  rtl: boolean;
  height?: number;
  animation?: boolean;
  legend?: boolean;
}): ApexOptions {
  const { palette, rtl, height = 180, animation = true, legend = true } = opts;
  return {
    chart: {
      fontFamily: "inherit",
      background: "transparent",
      foreColor: palette.muted,
      toolbar: { show: false },
      zoom: { enabled: false },
      animations: { enabled: animation },
      height,
    },
    colors: palette.colors,
    dataLabels: { enabled: false },
    grid: {
      borderColor: palette.border,
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
      padding: { left: 4, right: 4 },
    },
    legend: {
      show: legend,
      position: "top",
      horizontalAlign: rtl ? "left" : "right",
      fontSize: "11px",
      labels: { colors: palette.muted },
      markers: { size: 4, offsetX: rtl ? 4 : -2 },
    },
    tooltip: {
      theme: "light",
      style: { fontSize: "11px", fontFamily: "inherit" },
    },
    xaxis: {
      labels: {
        style: { colors: palette.muted, fontSize: "10px" },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      opposite: rtl,
      labels: {
        style: { colors: palette.muted, fontSize: "10px" },
      },
    },
    stroke: { width: 2, curve: "smooth" },
  };
}
