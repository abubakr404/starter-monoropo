import { describe, expect, it } from "vitest";
import { chartBarDemoItems } from "./chart-bar";
import { chartColumnDemoData } from "./chart-column";
import { figmaComponentNodes } from "../theme/figma-bridge";
import { themeTokenGroups } from "../theme/tokens";

describe("charts batch", () => {
  it("ships ChartColumn demo rows for six periods", () => {
    expect(chartColumnDemoData).toHaveLength(6);
    expect(chartColumnDemoData[0]).toMatchObject({
      period: "Jan",
      seriesA: expect.any(Number),
      seriesB: expect.any(Number),
    });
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
