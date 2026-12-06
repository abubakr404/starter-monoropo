import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";
import { DEFAULT_GLASS_NAV_TABS } from "./glass-floating-nav";
import { DEFAULT_APP_TABS, BottomNav } from "./app-tab-bar";

describe("AC-59 navigation bars", () => {
  it("registers classic AppTabBar and glass floating nav figma nodes", () => {
    expect(figmaComponentNodes.AppTabBar).toBe("85:91");
    expect(figmaComponentNodes.GlassFloatingNav).toBeTruthy();
    expect(typeof figmaComponentNodes.GlassFloatingNav).toBe("string");
  });

  it("ships classic default tabs Home/Bookings/Messages/Profile", () => {
    expect(DEFAULT_APP_TABS.map((t) => t.id)).toEqual([
      "home",
      "bookings",
      "messages",
      "profile",
    ]);
    expect(BottomNav).toBeTruthy();
  });

  it("ships glass default tabs Home/Orders/More", () => {
    expect(DEFAULT_GLASS_NAV_TABS.map((t) => t.id)).toEqual([
      "home",
      "orders",
      "more",
    ]);
    expect(DEFAULT_GLASS_NAV_TABS.every((t) => Boolean(t.labelAr))).toBe(true);
  });
});
