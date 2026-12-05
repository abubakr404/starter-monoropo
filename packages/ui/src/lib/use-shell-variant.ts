"use client";

import { useEffect, useState } from "react";

export type ShellVariant = "app" | "web";

/** Tailwind `md` — ≤md uses phone AppShell chrome. */
export const SHELL_WEB_MIN_PX = 768;

export type UseShellVariantOptions = {
  /** `auto` (default) — viewport vs breakpoint. Force `app` / `web` for demos. */
  variant?: "auto" | ShellVariant;
  /** Defaults to 768 (md). */
  breakpoint?: number;
  /** Optional measured width (gallery frames / tests). */
  width?: number | null;
};

export function isWebShellWidth(
  width: number,
  breakpoint: number = SHELL_WEB_MIN_PX,
): boolean {
  return width >= breakpoint;
}

export function resolveShellVariant(
  width: number | null | undefined,
  options: Omit<UseShellVariantOptions, "width"> = {},
): ShellVariant {
  const { variant = "auto", breakpoint = SHELL_WEB_MIN_PX } = options;
  if (variant === "app" || variant === "web") return variant;
  if (width == null || Number.isNaN(width)) return "app";
  return isWebShellWidth(width, breakpoint) ? "web" : "app";
}

/**
 * Live shell variant from viewport (or explicit `width`).
 * SSR / first paint: `app` (mobile-first) until measured.
 */
export function useShellVariant(
  options: UseShellVariantOptions = {},
): ShellVariant {
  const {
    variant = "auto",
    breakpoint = SHELL_WEB_MIN_PX,
    width,
  } = options;
  const [measured, setMeasured] = useState<number | null>(
    typeof width === "number" ? width : null,
  );

  useEffect(() => {
    if (variant !== "auto") return;
    if (typeof width === "number") {
      setMeasured(width);
      return;
    }
    if (typeof window === "undefined") return;

    const sync = () => setMeasured(window.innerWidth);
    sync();
    const mq = window.matchMedia(`(min-width: ${breakpoint}px)`);
    const onChange = () => sync();
    mq.addEventListener("change", onChange);
    window.addEventListener("resize", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [variant, breakpoint, width]);

  return resolveShellVariant(typeof width === "number" ? width : measured, {
    variant,
    breakpoint,
  });
}
