import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { SearchableMenuSelect } from "./searchable-menu";

describe("SearchableMenu", () => {
  it("exports a select helper that accepts options", () => {
    const el = createElement(SearchableMenuSelect, {
      options: [
        { value: "SA", keywords: "Saudi +966", label: "Saudi Arabia" },
        { value: "AE", keywords: "UAE +971", label: "UAE" },
      ],
      trigger: "Pick",
      onValueChange: () => undefined,
    });
    expect(el.type).toBe(SearchableMenuSelect);
    expect((el.props as { options: unknown[] }).options).toHaveLength(2);
  });
});
