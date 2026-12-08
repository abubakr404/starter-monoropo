import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";
import { MEGA_MENU_DEMO_ITEMS, MEGA_MENU_DEMO_WITH_RENDER } from "./mega-menu-patterns";

describe("mega-menu", () => {
  it("ships demo data with multi-column Item 1 (slides + tags + moreLink)", () => {
    const first = MEGA_MENU_DEMO_ITEMS[0];
    expect(first?.children?.length).toBeGreaterThan(1);
    expect(first?.slides?.length).toBe(16);
    expect(first?.tags?.length).toBeGreaterThan(0);
    expect(first?.moreLink?.title).toMatch(/More categories/i);
  });

  it("supports render-token icon/info maps like Minimal", () => {
    const withInfo = MEGA_MENU_DEMO_WITH_RENDER.find((item) => Array.isArray(item.info));
    expect(withInfo?.icon).toBe("icon.item3");
    expect(withInfo?.info).toEqual(["info.item3", "+3"]);
  });

  it("bridges Figma catalog nodes", () => {
    expect(figmaComponentNodes.MegaMenuPatterns).toBeTruthy();
    expect(figmaComponentNodes.MegaMenuHorizontal).toBeTruthy();
    expect(figmaComponentNodes.MegaMenuVertical).toBeTruthy();
    expect(figmaComponentNodes.MegaMenuMobile).toBeTruthy();
  });
});
