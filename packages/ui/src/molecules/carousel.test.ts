import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";
import * as plugins from "./carousel-plugins";

describe("Carousel Embla surface", () => {
  it("registers Carousel and patterns figma nodes", () => {
    expect(figmaComponentNodes.Carousel).toBe("37:66");
    expect(figmaComponentNodes.CarouselPatterns).toBe("293:337");
  });

  it("exposes Autoplay, Fade, and ClassNames plugin factories", () => {
    expect(typeof plugins.Autoplay).toBe("function");
    expect(typeof plugins.Fade).toBe("function");
    expect(typeof plugins.ClassNames).toBe("function");
  });
});
