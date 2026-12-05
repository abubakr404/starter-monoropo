import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";
import { patternLayerUris } from "../assets/patterns";

describe("AuthPattern / pattern layers", () => {
  it("registers Tour AuthPattern figma node", () => {
    expect(figmaComponentNodes.AuthPattern).toBe("340:8666");
  });

  it("exposes cleaned grid + stars data URIs for both tones", () => {
    expect(patternLayerUris.gridOnLight.startsWith("data:image/svg+xml")).toBe(
      true,
    );
    expect(patternLayerUris.gridOnBrand.startsWith("data:image/svg+xml")).toBe(
      true,
    );
    expect(patternLayerUris.starsOnLight.startsWith("data:image/svg+xml")).toBe(
      true,
    );
    expect(patternLayerUris.starsOnBrand.startsWith("data:image/svg+xml")).toBe(
      true,
    );
  });
});
