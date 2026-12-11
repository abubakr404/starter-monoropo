import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";

describe("WebFooter / Footer bridge", () => {
  it("registers WebFooter and footer atom nodes", () => {
    expect(figmaComponentNodes.WebFooter).toBe("52:119");
    expect(figmaComponentNodes.FooterColumn).toBe("49:6");
    expect(figmaComponentNodes.FooterCTA).toBe("85:47");
    expect(figmaComponentNodes.FooterLegalBar).toBe("85:53");
  });
});
