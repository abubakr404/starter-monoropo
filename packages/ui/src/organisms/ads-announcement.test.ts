import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";
import { adsAnnouncementDemo } from "./ads-announcement";

describe("AdsSlider / AdsAnnouncement", () => {
  it("registers Tour AdsSlider figma node", () => {
    expect(figmaComponentNodes.AdsSlider).toBe("376:11134");
  });

  it("ships three demo tones matching Tour Active 1/2/3", () => {
    expect(adsAnnouncementDemo.map((d) => d.tone)).toEqual([
      "primary",
      "info",
      "success",
    ]);
  });
});
