import { describe, expect, it } from "vitest";
import {
  isWebShellWidth,
  resolveShellVariant,
  SHELL_WEB_MIN_PX,
} from "./use-shell-variant";

describe("use-shell-variant helpers", () => {
  it("uses md (768) as default web shell min", () => {
    expect(SHELL_WEB_MIN_PX).toBe(768);
  });

  it("treats widths below md as app shell", () => {
    expect(isWebShellWidth(390)).toBe(false);
    expect(isWebShellWidth(767)).toBe(false);
    expect(resolveShellVariant(390)).toBe("app");
  });

  it("treats widths at/above md as web shell", () => {
    expect(isWebShellWidth(768)).toBe(true);
    expect(resolveShellVariant(1024)).toBe("web");
  });

  it("honors forced variant", () => {
    expect(resolveShellVariant(1200, { variant: "app" })).toBe("app");
    expect(resolveShellVariant(320, { variant: "web" })).toBe("web");
  });

  it("defaults null width to app (mobile-first SSR)", () => {
    expect(resolveShellVariant(null)).toBe("app");
  });
});
