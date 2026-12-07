"use client";

import type { ReactNode } from "react";
import type { ApexOptions } from "apexcharts";
import {
  ApexChartShell,
  apexCategories,
  apexSeriesA,
  apexSeriesB,
  apexSeriesC,
  apexSeriesD,
} from "./chart-apex";

type LocaleProps = {
  title?: ReactNode;
  titleAr?: ReactNode;
  locale?: "en" | "ar";
  className?: string;
  height?: number;
  interactive?: boolean;
};

/** Area — filled multi-series. */
export function ChartArea(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Area"}
      titleAr={props.titleAr ?? "مساحي"}
      type="area"
      series={[
        { name: "Series A", data: apexSeriesA },
        { name: "Series B", data: apexSeriesB },
      ]}
      buildOptions={(base) => ({
        ...base,
        chart: { ...base.chart, type: "area" },
        fill: { type: "gradient", gradient: { opacityFrom: 0.45, opacityTo: 0.05 } },
        xaxis: { ...base.xaxis, categories: apexCategories },
        stroke: { ...base.stroke, width: 2 },
      })}
    />
  );
}

/** Grouped vertical columns. */
export function ChartColumnGrouped(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Grouped columns"}
      titleAr={props.titleAr ?? "أعمدة مجمّعة"}
      type="bar"
      series={[
        { name: "Series A", data: apexSeriesA.slice(0, 6) },
        { name: "Series B", data: apexSeriesB.slice(0, 6) },
      ]}
      buildOptions={(base) => ({
        ...base,
        chart: { ...base.chart, type: "bar" },
        plotOptions: {
          bar: { horizontal: false, columnWidth: "55%", borderRadius: 3 },
        },
        xaxis: { ...base.xaxis, categories: apexCategories.slice(0, 6) },
        stroke: { show: true, width: 0 },
      })}
    />
  );
}

/** Stacked vertical columns. */
export function ChartColumnStacked(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Stacked columns"}
      titleAr={props.titleAr ?? "أعمدة مكدّسة"}
      type="bar"
      series={[
        { name: "A", data: apexSeriesA.slice(0, 6) },
        { name: "B", data: apexSeriesB.slice(0, 6) },
        { name: "C", data: apexSeriesC.slice(0, 6) },
        { name: "D", data: apexSeriesD.slice(0, 6) },
      ]}
      buildOptions={(base) => ({
        ...base,
        chart: { ...base.chart, type: "bar", stacked: true },
        plotOptions: {
          bar: { horizontal: false, columnWidth: "50%", borderRadius: 2 },
        },
        xaxis: { ...base.xaxis, categories: apexCategories.slice(0, 6) },
        stroke: { show: true, width: 0 },
      })}
    />
  );
}

/** Positive / negative columns. */
export function ChartColumnNeg(props: LocaleProps) {
  const negA = [44, 55, 41, 64, 22, -43, -21, 18];
  const negB = [13, 23, -20, 8, 13, -27, 33, -12];
  const negC = [11, 17, 15, 15, 21, 14, -18, 9];
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "± Columns"}
      titleAr={props.titleAr ?? "أعمدة موجبة/سالبة"}
      type="bar"
      series={[
        { name: "Cashflow A", data: negA },
        { name: "Cashflow B", data: negB },
        { name: "Cashflow C", data: negC },
      ]}
      buildOptions={(base) => ({
        ...base,
        chart: { ...base.chart, type: "bar" },
        plotOptions: {
          bar: { horizontal: false, columnWidth: "60%", borderRadius: 2 },
        },
        xaxis: {
          ...base.xaxis,
          categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
        },
        yaxis: { ...base.yaxis, min: -60, max: 80 },
        stroke: { show: true, width: 0 },
      })}
    />
  );
}

/** Mixed: columns + area. */
export function ChartMixed(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Mixed"}
      titleAr={props.titleAr ?? "مختلط"}
      type="line"
      series={[
        { name: "Columns", type: "column", data: [23, 11, 22, 27, 13, 22, 37, 21, 44] },
        { name: "Area", type: "area", data: [44, 55, 41, 67, 22, 43, 21, 41, 56] },
      ]}
      buildOptions={(base) => ({
        ...base,
        chart: { ...base.chart, type: "line" },
        stroke: { width: [0, 2], curve: "smooth" },
        fill: {
          type: ["solid", "gradient"],
          gradient: { opacityFrom: 0.4, opacityTo: 0.05 },
        },
        plotOptions: { bar: { columnWidth: "45%", borderRadius: 3 } },
        xaxis: { ...base.xaxis, categories: apexCategories },
      })}
    />
  );
}

/** Scatter. */
export function ChartScatter(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Scatter"}
      titleAr={props.titleAr ?? "نقاط مبعثرة"}
      type="scatter"
      series={[
        {
          name: "Sample A",
          data: [
            [16.4, 5.4],
            [21.7, 2],
            [25.4, 3],
            [19, 2],
            [10.9, 1],
            [13.6, 3.2],
            [18.8, 4],
          ],
        },
        {
          name: "Sample B",
          data: [
            [36.4, 13.4],
            [1.7, 11],
            [5.4, 8],
            [9, 17],
            [1.9, 4],
            [3.6, 12.2],
            [1.8, 14],
          ],
        },
        {
          name: "Sample C",
          data: [
            [21.7, 3],
            [23.7, 8.2],
            [24.1, 5],
            [28, 9.9],
            [26.4, 6.2],
            [29.5, 7],
          ],
        },
      ]}
      buildOptions={(base) => ({
        ...base,
        chart: { ...base.chart, type: "scatter", zoom: { enabled: false } },
        xaxis: { ...base.xaxis, tickAmount: 6, min: 0, max: 40 },
        yaxis: { ...base.yaxis, tickAmount: 5, min: 0, max: 20 },
        markers: { size: 5 },
        stroke: { width: 0 },
      })}
    />
  );
}

/** Radial bar (concentric). */
export function ChartRadialBar(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Radial bar"}
      titleAr={props.titleAr ?? "شريط شعاعي"}
      type="radialBar"
      height={props.height ?? 220}
      series={[76, 67, 61]}
      buildOptions={(base, palette) => ({
        ...base,
        chart: { ...base.chart, type: "radialBar" },
        plotOptions: {
          radialBar: {
            offsetY: 0,
            hollow: { size: "28%" },
            track: { background: palette.border },
            dataLabels: {
              name: { fontSize: "11px", color: palette.muted },
              value: { fontSize: "16px", fontWeight: 600, color: palette.foreground },
              total: {
                show: true,
                label: "Total",
                formatter: () => "68%",
              },
            },
          },
        },
        labels: ["Apples", "Oranges", "Bananas"],
        legend: { ...base.legend, show: true, position: "bottom" },
        stroke: { lineCap: "round" },
      })}
    />
  );
}

/** Radar. */
export function ChartRadar(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Radar"}
      titleAr={props.titleAr ?? "رادار"}
      type="radar"
      height={props.height ?? 220}
      series={[{ name: "Series 1", data: [80, 50, 30, 40, 100, 20] }]}
      buildOptions={(base, palette) => ({
        ...base,
        chart: { ...base.chart, type: "radar" },
        xaxis: {
          categories: ["January", "February", "March", "April", "May", "June"],
        },
        yaxis: { show: false },
        fill: { opacity: 0.35 },
        markers: { size: 3 },
        plotOptions: {
          radar: {
            polygons: {
              strokeColors: palette.border,
              connectorColors: palette.border,
              fill: { colors: ["transparent"] },
            },
          },
        },
      })}
    />
  );
}

/** Semi-circle gauge via radialBar. */
export function ChartSemiGauge(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Semi gauge"}
      titleAr={props.titleAr ?? "مقياس نصف دائري"}
      type="radialBar"
      height={props.height ?? 200}
      series={[70]}
      buildOptions={(base, palette) => ({
        ...base,
        chart: { ...base.chart, type: "radialBar" },
        plotOptions: {
          radialBar: {
            startAngle: -90,
            endAngle: 90,
            hollow: { size: "55%" },
            track: { background: palette.border, margin: 0 },
            dataLabels: {
              name: { show: false },
              value: {
                offsetY: -8,
                fontSize: "22px",
                fontWeight: 700,
                color: palette.foreground,
                formatter: (v: number) => `${v}%`,
              },
            },
          },
        },
        legend: { show: false },
        labels: ["Progress"],
        stroke: { lineCap: "round" },
      })}
    />
  );
}

/** Thin donut-style progress ring. */
export function ChartDonutProgress(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Donut progress"}
      titleAr={props.titleAr ?? "تقدم حلقي"}
      type="radialBar"
      height={props.height ?? 200}
      series={[70]}
      buildOptions={(base, palette) => ({
        ...base,
        chart: { ...base.chart, type: "radialBar" },
        colors: [palette.colors[3] ?? palette.colors[0]],
        plotOptions: {
          radialBar: {
            hollow: { size: "70%" },
            track: { background: palette.border, strokeWidth: "100%" },
            dataLabels: {
              name: { show: false },
              value: {
                fontSize: "20px",
                fontWeight: 700,
                color: palette.foreground,
                formatter: (v: number) => `${v}%`,
              },
            },
          },
        },
        legend: { show: false },
        stroke: { lineCap: "round" },
      })}
    />
  );
}

/** Candlestick (covers box/candlestick specimen). */
export function ChartCandlestick(props: LocaleProps) {
  const series: ApexOptions["series"] = [
    {
      data: [
        { x: new Date(1538778600000), y: [6629.81, 6650.5, 6623.04, 6633.33] },
        { x: new Date(1538780400000), y: [6632.01, 6643.59, 6620, 6630.11] },
        { x: new Date(1538782200000), y: [6630.71, 6648.95, 6623.34, 6635.65] },
        { x: new Date(1538784000000), y: [6635.65, 6651, 6629.67, 6638.24] },
        { x: new Date(1538785800000), y: [6638.24, 6640, 6620, 6624.47] },
        { x: new Date(1538787600000), y: [6624.53, 6636.03, 6621.68, 6624.31] },
        { x: new Date(1538789400000), y: [6624.61, 6632.2, 6617, 6626.02] },
        { x: new Date(1538791200000), y: [6627, 6627.62, 6584.22, 6603.02] },
      ],
    },
  ];
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Candlestick"}
      titleAr={props.titleAr ?? "شمعدان"}
      type="candlestick"
      series={series}
      buildOptions={(base, palette) => ({
        ...base,
        chart: { ...base.chart, type: "candlestick" },
        plotOptions: {
          candlestick: {
            colors: {
              upward: palette.colors[2] ?? "#22c55e",
              downward: palette.colors[3] ?? "#f59e0b",
            },
          },
        },
        xaxis: { ...base.xaxis, type: "datetime", labels: { ...base.xaxis?.labels, datetimeUTC: false } },
        yaxis: { ...base.yaxis, tooltip: { enabled: true } },
        legend: { show: false },
        stroke: { width: 1 },
      })}
    />
  );
}

/** Heatmap. */
export function ChartHeatmap(props: LocaleProps) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const makeRow = (name: string, seed: number) => ({
    name,
    data: days.map((x, i) => ({ x, y: ((seed * 17 + i * 13) % 90) + 10 })),
  });
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Heatmap"}
      titleAr={props.titleAr ?? "خريطة حرارية"}
      type="heatmap"
      height={props.height ?? 200}
      series={[
        makeRow("Metric A", 1),
        makeRow("Metric B", 2),
        makeRow("Metric C", 3),
        makeRow("Metric D", 4),
        makeRow("Metric E", 5),
      ]}
      buildOptions={(base, palette) => ({
        ...base,
        chart: { ...base.chart, type: "heatmap" },
        plotOptions: {
          heatmap: {
            shadeIntensity: 0.5,
            radius: 2,
            colorScale: {
              ranges: [
                { from: 0, to: 30, color: palette.colors[4] ?? "#a78bfa", name: "low" },
                { from: 31, to: 60, color: palette.colors[1] ?? "#0ea5e9", name: "mid" },
                { from: 61, to: 100, color: palette.colors[0] ?? "#0f172a", name: "high" },
              ],
            },
          },
        },
        dataLabels: { enabled: false },
        legend: { show: false },
        stroke: { width: 0 },
      })}
    />
  );
}

/** Treemap. */
export function ChartTreemap(props: LocaleProps) {
  return (
    <ApexChartShell
      {...props}
      title={props.title ?? "Treemap"}
      titleAr={props.titleAr ?? "خريطة شجرية"}
      type="treemap"
      height={props.height ?? 200}
      series={[
        {
          data: [
            { x: "New Delhi", y: 218 },
            { x: "Kolkata", y: 149 },
            { x: "Mumbai", y: 184 },
            { x: "Ahmedabad", y: 55 },
            { x: "Bangaluru", y: 84 },
            { x: "Pune", y: 31 },
            { x: "Chennai", y: 70 },
            { x: "Jaipur", y: 30 },
          ],
        },
      ]}
      buildOptions={(base) => ({
        ...base,
        chart: { ...base.chart, type: "treemap" },
        legend: { show: false },
        plotOptions: {
          treemap: {
            distributed: true,
            enableShades: true,
          },
        },
        dataLabels: {
          enabled: true,
          style: { fontSize: "11px" },
          formatter: (text: string) => text,
        },
        stroke: { width: 1 },
      })}
    />
  );
}

/** Gallery slot — all Apex gap variants. */
export function ChartApexGapsSlot({ locale }: { locale?: "en" | "ar" }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" data-slot="chart-apex-gaps">
      <ChartArea locale={locale} />
      <ChartColumnGrouped locale={locale} />
      <ChartColumnStacked locale={locale} />
      <ChartColumnNeg locale={locale} />
      <ChartMixed locale={locale} />
      <ChartScatter locale={locale} />
      <ChartRadialBar locale={locale} />
      <ChartRadar locale={locale} />
      <ChartSemiGauge locale={locale} />
      <ChartDonutProgress locale={locale} />
      <ChartCandlestick locale={locale} />
      <ChartHeatmap locale={locale} />
      <ChartTreemap locale={locale} />
    </div>
  );
}
