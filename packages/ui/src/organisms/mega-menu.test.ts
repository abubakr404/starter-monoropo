import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";
import {
  MEGA_MENU_DEMO_ITEMS,
  MEGA_MENU_DEMO_WITH_RENDER,
  MEGA_MENU_SHORT_FLYOUT,
  MEGA_MENU_SIMPLE_DROPDOWN,
} from "./mega-menu-patterns";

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

  it("covers simple dropdown + short flyout + badge cases", () => {
    expect(MEGA_MENU_SIMPLE_DROPDOWN.every((item) => (item.children?.length ?? 0) === 1)).toBe(
      true,
    );
    expect(MEGA_MENU_SHORT_FLYOUT[0]?.children?.[0]?.items.length).toBe(3);
    const badgeItem = MEGA_MENU_DEMO_ITEMS.find((item) => item.title === "Item 5");
    expect(badgeItem?.info).toBeTruthy();
  });

  it("bridges Figma catalog nodes including mobile collapse", () => {
    expect(figmaComponentNodes.MegaMenuPatterns).toBeTruthy();
    expect(figmaComponentNodes.MegaMenuHorizontal).toBeTruthy();
    expect(figmaComponentNodes.MegaMenuVertical).toBeTruthy();
    expect(figmaComponentNodes.MegaMenuMobile).toBeTruthy();
    expect(figmaComponentNodes.MegaMenuMobileCollapse).toBe("327:19");
    expect(figmaComponentNodes.MegaBadge).toBe("327:17");
  });
});
