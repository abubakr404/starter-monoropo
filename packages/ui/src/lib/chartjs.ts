"use client";

import * as React from "react";
import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  DoughnutController,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PieController,
  PointElement,
  Tooltip,
  type ChartOptions,
} from "chart.js";

let registered = false;

/** Register Chart.js controllers/elements once (client-only). */
export function ensureChartJsRegistered() {
  if (registered || typeof window === "undefined") return;
  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarController,
    BarElement,
    LineController,
    LineElement,
    PointElement,
    PieController,
    DoughnutController,
    ArcElement,
    Tooltip,
    Legend,
    Filler,
  );
  registered = true;
}

export type ChartSeriesConfig = {
  label?: string;
  color?: string;
};

export type ChartSeriesMap = Record<string, ChartSeriesConfig>;

/** Resolve a CSS color (including `var(...)` / hsl tokens) against an element. */
export function resolveCssColor(
  color: string | undefined,
  fallback: string,
  el?: HTMLElement | null,
): string {
  if (!color) return fallback;
  if (typeof window === "undefined") return color;
  const probe = el ?? document.documentElement;
  const span = document.createElement("span");
  span.style.color = color;
  span.style.display = "none";
  probe.appendChild(span);
  const resolved = getComputedStyle(span).color || fallback;
  probe.removeChild(span);
  return resolved;
}

export function isArabicLocale(locale?: "en" | "ar"): boolean {
  if (locale === "ar") return true;
  if (locale === "en") return false;
  if (typeof document === "undefined") return false;
  return document.documentElement.dir === "rtl";
}

/**
 * Bumps when `html` class / dir / data-theme changes so canvas colors
 * re-resolve after dark mode is applied (child effects can run first).
 */
export function useDocumentThemeKey(): number {
  const [key, setKey] = React.useState(0);
  React.useLayoutEffect(() => {
    const root = document.documentElement;
    const bump = () => setKey((n) => n + 1);
    bump();
    const obs = new MutationObserver(bump);
    obs.observe(root, {
      attributes: true,
      attributeFilter: ["class", "dir", "data-theme", "lang", "style"],
    });
    return () => obs.disconnect();
  }, []);
  return key;
}

/** Shared Chart.js defaults: no legend (shell owns it), token-aware ticks, RTL-aware. */
export function baseChartOptions(opts: {
  rtl: boolean;
  muted: string;
  foreground: string;
  grid?: string;
  animation?: boolean;
}): ChartOptions {
  const { rtl, muted, foreground, grid, animation = true } = opts;
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: animation ? undefined : false,
    locale: rtl ? "ar" : "en-US",
    plugins: {
      legend: { display: false },
      tooltip: {
        rtl,
        titleFont: { family: "inherit" },
        bodyFont: { family: "inherit" },
      },
    },
    scales: {
      x: {
        reverse: rtl,
        border: { display: false },
        grid: { display: false, color: grid ?? muted },
        ticks: {
          color: muted,
          font: { size: 10, family: "inherit" },
        },
      },
      y: {
        border: { display: false },
        grid: { color: grid ?? "transparent", display: false },
        ticks: {
          color: muted,
          font: { size: 10, family: "inherit" },
        },
      },
    },
    // Keep text readable in dark/light via token-resolved colors above.
    color: foreground,
  };
}

export type ChartTokenFallbacks = {
  chart1: string;
  chart2: string;
  chart3: string;
  chart4: string;
  chart5: string;
  muted: string;
  mutedForeground: string;
  foreground: string;
};

export const CHART_TOKEN_FALLBACKS: ChartTokenFallbacks = {
  chart1: "hsl(222.2 47.4% 11.2%)",
  chart2: "hsl(201.3 96.3% 32.2%)",
  chart3: "hsl(142.4 71.8% 29.2%)",
  chart4: "hsl(37.7 92.1% 50.2%)",
  chart5: "hsl(262.1 83.3% 57.8%)",
  muted: "hsl(210 40% 96.1%)",
  mutedForeground: "hsl(215.4 16.3% 46.9%)",
  foreground: "hsl(222.2 47.4% 11.2%)",
};
