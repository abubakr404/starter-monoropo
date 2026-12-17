import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

describe("PolicyBlock", () => {
  it("ships accent bar and Figma node documentation", () => {
    const source = readFileSync(
      join(__dirname, "policy-block.tsx"),
      "utf8",
    );
    expect(source).toContain("389:1872");
    expect(source).toContain("--ui-secondary-main");
    expect(source).toContain("data-slot=\"policy-block\"");
  });
});
