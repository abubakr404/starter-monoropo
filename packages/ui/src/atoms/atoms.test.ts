import { describe, expect, it } from "vitest";
import { buttonVariants } from "./button";
import { chipVariants } from "./chip";
import { counterBadgeVariants } from "./counter-badge";
import { fabVariants } from "./fab";
import { imageFrameVariants } from "./image";
import { listItemVariants } from "./list-item";
import { overlayVariants } from "./overlay";
import { toggleVariants } from "./toggle";
import { themeTokenGroups } from "../theme/tokens";
import { figmaComponentNodes } from "../theme/figma-bridge";

describe("ui atoms expansion", () => {
  it("exposes button icon size for IconButton", () => {
    expect(buttonVariants({ size: "icon" })).toContain("h-control-md");
  });

  it("exposes toggle outline variant", () => {
    expect(toggleVariants({ variant: "outline" })).toContain("border");
  });

  it("keeps theme color groups for bridge", () => {
    expect(themeTokenGroups.colors).toContain("primary");
    expect(themeTokenGroups.colors).toContain("info");
    expect(Object.keys(figmaComponentNodes).length).toBeGreaterThan(0);
  });
});

describe("tour ds adaptation batch 1", () => {
  it("exposes chip tones including info", () => {
    expect(chipVariants({ tone: "info" })).toContain("text-info");
    expect(chipVariants({ selected: true })).toContain("ring-2");
  });

  it("exposes counter badge tones", () => {
    expect(counterBadgeVariants({ tone: "destructive", size: "sm" })).toContain("bg-destructive");
  });

  it("exposes fab soft + extended variants", () => {
    expect(fabVariants({ variant: "soft" })).toContain("bg-primary/15");
    expect(fabVariants({ extended: true })).toContain("rounded-full");
  });

  it("registers tour adaptation component keys in figma bridge", () => {
    expect("Chip" in figmaComponentNodes).toBe(true);
    expect("ToggleGroup" in figmaComponentNodes).toBe(true);
    expect("Stepper" in figmaComponentNodes).toBe(true);
  });
});

describe("app shell phone-first", () => {
  it("registers shell figma nodes used by gallery", () => {
    expect(figmaComponentNodes.AppShell).toBe("47:2");
    expect(figmaComponentNodes.WebShell).toBe("47:46");
    expect(figmaComponentNodes.HostSidebar).toBe("52:9");
    expect(figmaComponentNodes.AppBar).toBe("52:90");
  });

  it("registers general-pages PolicyBlock and Accordion nodes", () => {
    expect(figmaComponentNodes.PolicyBlock).toBe("389:1872");
    expect(figmaComponentNodes.Accordion).toBe("41:200");
    expect(figmaComponentNodes.WebFooter).toBe("52:119");
  });

  it("registers extracted shell atom figma nodes", () => {
    expect(figmaComponentNodes.StatusBar).toBe("85:65");
    expect(figmaComponentNodes.AppTabBar).toBe("85:91");
    expect(figmaComponentNodes.GlassFloatingNav).toBe("274:466");
    expect(figmaComponentNodes.WebTopNav).toBe("85:127");
    expect(figmaComponentNodes.DashboardHeader).toBe("85:137");
  });

  it("ships WebTopNav Figma defaults Explore/Features/Pricing + ستارتر", async () => {
    const { DEFAULT_WEB_TOP_NAV_ITEMS } = await import(
      "../organisms/web-top-nav"
    );
    expect(DEFAULT_WEB_TOP_NAV_ITEMS.map((i) => i.label)).toEqual([
      "Explore",
      "Features",
      "Pricing",
    ]);
    expect(DEFAULT_WEB_TOP_NAV_ITEMS.every((i) => Boolean(i.icon))).toBe(true);
    expect(DEFAULT_WEB_TOP_NAV_ITEMS.map((i) => i.labelAr)).toEqual([
      "استكشف",
      "المزايا",
      "الأسعار",
    ]);
  });
});

describe("figma bridge path hygiene", () => {
  it("uses Foundations variable names without double prefixes", async () => {
    const { primitiveShadeBridge, colorTokenBridge } = await import(
      "../theme/figma-bridge"
    );
    expect(primitiveShadeBridge["--ui-primary-50"]).toBe("primary/50");
    expect(primitiveShadeBridge["--ui-primary-500"]).toBe("primary/500");
    expect(colorTokenBridge["--ui-background"]).toBe("background/default");
    expect(colorTokenBridge["--ui-primary-main"]).toBe("primary/main");
    expect(Object.values(primitiveShadeBridge).some((v) => v.startsWith("primitive/"))).toBe(
      false,
    );
    expect(Object.values(colorTokenBridge).some((v) => v.startsWith("color/"))).toBe(false);
  });
});

describe("tour ds adaptation batch 2", () => {
  it("exposes list item selected styles", () => {
    expect(listItemVariants({ selected: true })).toContain("bg-accent");
  });

  it("exposes image ratio and error state", () => {
    expect(imageFrameVariants({ ratio: "16:9" })).toContain("aspect-video");
    expect(imageFrameVariants({ state: "error" })).toContain("destructive");
  });

  it("exposes overlay opacity tokens", () => {
    expect(overlayVariants({ opacity: "heavy" })).toContain("bg-black/60");
  });

  it("registers media and list figma nodes", () => {
    expect(figmaComponentNodes.CalendarDay).toBeTruthy();
    expect(figmaComponentNodes.Upload).toBeTruthy();
    expect(figmaComponentNodes.ListItem).toBeTruthy();
    expect(figmaComponentNodes.Command).toBeTruthy();
    expect(figmaComponentNodes.Carousel).toBeTruthy();
  });
});
