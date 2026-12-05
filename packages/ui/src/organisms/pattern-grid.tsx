"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PatternSurface, type PatternTone } from "./pattern-surface";

export type PatternKind = "grid" | "stars" | "auth" | "gridStars";

export interface PatternDemoProps extends React.HTMLAttributes<HTMLDivElement> {
  kind?: PatternKind;
  tone?: PatternTone;
  locale?: "en" | "ar";
}

/**
 * Named pattern presets for gallery / product backgrounds.
 * Built on {@link PatternSurface} (Tour AuthPattern system).
 */
export function PatternDemo({
  kind = "auth",
  tone = "onLight",
  locale = "en",
  className,
  ...props
}: PatternDemoProps) {
  const mirror = locale === "ar";
  const showGrid = kind === "grid" || kind === "gridStars" || kind === "auth";
  const showStars = kind === "stars" || kind === "gridStars" || kind === "auth";
  const masked = kind === "auth";

  return (
    <div
      data-slot="pattern-demo"
      data-kind={kind}
      className={cn(
        "relative h-48 overflow-hidden rounded-xl border border-border",
        className,
      )}
      {...props}
    >
      <PatternSurface
        tone={tone}
        showGrid={showGrid}
        showStars={showStars}
        masked={masked}
        className={cn(mirror && "-scale-x-100")}
      />
    </div>
  );
}
