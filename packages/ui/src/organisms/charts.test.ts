import { describe, expect, it } from "vitest";
import { chartBarDemoItems } from "./chart-bar";
import { chartColumnDemoData } from "./chart-column";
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

  it("registers chart nodes on the Figma bridge", () => {
    expect(figmaComponentNodes.ChartColumn).toBe("40:152");
    expect(figmaComponentNodes.ChartBar).toBe("40:187");
    expect(figmaComponentNodes.ChartsSection).toBe("41:318");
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
});
