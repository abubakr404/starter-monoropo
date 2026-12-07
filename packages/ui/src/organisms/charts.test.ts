import { describe, expect, it } from "vitest";
import { chartBarDemoItems } from "./chart-bar";
import { chartColumnDemoData } from "./chart-column";
import { chartPieDemoSlices } from "./chart-pie";
import { chartDonutDemoSlices } from "./chart-donut";
import { chartSparklineDemoValues } from "./chart-sparkline";
import {
  ChartArea,
  ChartCandlestick,
  ChartColumnGrouped,
  ChartColumnNeg,
  ChartColumnStacked,
  ChartDonutProgress,
  ChartHeatmap,
  ChartMixed,
  ChartRadar,
  ChartRadialBar,
  ChartScatter,
  ChartSemiGauge,
  ChartTreemap,
} from "./chart-apex-variants";
import { figmaComponentNodes } from "../theme/figma-bridge";
import { themeTokenGroups } from "../theme/tokens";

describe("charts batch", () => {
  it("ships ChartColumn as six alternating singles (not grouped pairs)", () => {
    expect(chartColumnDemoData).toHaveLength(6);
    expect(chartColumnDemoData.map((row) => row.series)).toEqual([
      "seriesA",
      "seriesB",
      "seriesA",
      "seriesB",
      "seriesA",
      "seriesB",
    ]);
    expect(chartColumnDemoData.every((row) => row.value > 0)).toBe(true);
    expect(chartColumnDemoData[0]?.period).toBe("Jan");
    expect(chartColumnDemoData[5]?.period).toBe("Jun");
  });

  it("ships ChartBar demo categories with positive values", () => {
    expect(chartBarDemoItems).toHaveLength(5);
    expect(chartBarDemoItems.every((row) => row.value > 0)).toBe(true);
  });

  it("ships ChartPie demo slices summing to 100", () => {
    expect(chartPieDemoSlices).toHaveLength(3);
    expect(chartPieDemoSlices.reduce((s, x) => s + x.value, 0)).toBe(100);
  });

  it("ships ChartDonut demo slices with three statuses", () => {
    expect(chartDonutDemoSlices.map((s) => s.key)).toEqual([
      "completed",
      "active",
      "remaining",
    ]);
  });

  it("ships ChartSparkline demos for primary positive negative", () => {
    expect(chartSparklineDemoValues.primary.length).toBeGreaterThan(4);
    expect(chartSparklineDemoValues.positive.length).toBeGreaterThan(4);
    expect(chartSparklineDemoValues.negative.length).toBeGreaterThan(4);
  });

  it("registers chart nodes on the Figma bridge", () => {
    expect(figmaComponentNodes.ChartColumn).toBe("40:152");
    expect(figmaComponentNodes.ChartBar).toBe("40:187");
    expect(figmaComponentNodes.ChartsSection).toBe("41:318");
    expect(figmaComponentNodes.ChartPie).toBe("83:169");
    expect(figmaComponentNodes.ChartDonut).toBe("83:205");
    expect(figmaComponentNodes.ChartSparkline).toBe("83:211");
    expect(figmaComponentNodes.ChartLegend).toBe("83:231");
  });

  it("exposes chart series in theme token groups", () => {
    expect(themeTokenGroups.chartSeries).toEqual([
      "chart-1",
      "chart-2",
      "chart-3",
      "chart-4",
      "chart-5",
    ]);
  });

  it("exports Apex gap wrappers for design reference types", () => {
    const apexGaps = [
      ChartArea,
      ChartColumnGrouped,
      ChartColumnStacked,
      ChartColumnNeg,
      ChartMixed,
      ChartScatter,
      ChartRadialBar,
      ChartRadar,
      ChartSemiGauge,
      ChartDonutProgress,
      ChartCandlestick,
      ChartHeatmap,
      ChartTreemap,
    ];
    expect(apexGaps.every((fn) => typeof fn === "function")).toBe(true);
  });

  it("registers Apex chart gap nodes on the Figma bridge", () => {
    expect(figmaComponentNodes.ChartsApexGaps).toBeTruthy();
    expect(figmaComponentNodes.ChartArea).toBeTruthy();
    expect(figmaComponentNodes.ChartHeatmap).toBeTruthy();
    expect(figmaComponentNodes.ChartTreemap).toBeTruthy();
    expect(figmaComponentNodes.ChartRadialBar).toBeTruthy();
  });
});
