"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type StatusBarTone = "light" | "dark";

export interface StatusBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma StatusBar `85:65` Tone axis (band fill only). */
  tone?: StatusBarTone;
}

/**
 * Figma StatusBar `85:65` — **layout spacer** for phone system chrome / safe area.
 * Does **not** render clock, signal, or battery (OS owns those on real devices).
 * Use in framed AppShell / Login / Onboarding demos; omit on full-bleed product shells
 * (those rely on `env(safe-area-inset-top)` instead).
 */
export function StatusBar({
  tone = "light",
  className,
  ...props
}: StatusBarProps) {
  const isDark = tone === "dark";

  return (
    <div
      data-slot="status-bar"
      data-tone={tone}
      data-role="spacer"
      role="presentation"
      aria-hidden
      className={cn(
        // ~44px band matching Figma phone chrome height — empty inset only
        "h-11 w-full shrink-0",
        isDark ? "bg-primary-darker" : "bg-card",
        className,
      )}
      {...props}
    />
  );
}
