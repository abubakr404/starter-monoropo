import { describe, expect, it } from "vitest";
import { UI_ICON_WEIGHTS } from "./icon";

describe("Phosphor icon weights", () => {
  it("exposes all six weights", () => {
    expect([...UI_ICON_WEIGHTS]).toEqual([
      "thin",
      "light",
      "regular",
      "bold",
      "fill",
      "duotone",
    ]);
  });
});
