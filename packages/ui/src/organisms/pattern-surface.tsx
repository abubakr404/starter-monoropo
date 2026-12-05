"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { patternLayerUris } from "../assets/patterns";

export type PatternTone = "onLight" | "onBrand";

export interface PatternSurfaceProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Ink tone — OnLight uses Neutral ink; OnBrand uses white on primary. */
  tone?: PatternTone;
  /** Show ~42px hairline grid (Figma Grid layer). */
  showGrid?: boolean;
  /** Show micro-dot “Stars” field. */
  showStars?: boolean;
  /** Diamond fade mask over the pattern stack. */
  masked?: boolean;
}

/**
 * Pattern system surface — Tour AuthPattern layers (Grid + Stars + diamond mask).
 * Use as an absolute decorative backdrop behind content.
 */
export function PatternSurface({
  tone = "onLight",
  showGrid = true,
  showStars = true,
  masked = true,
  className,
  style,
  ...props
}: PatternSurfaceProps) {
  const onBrand = tone === "onBrand";
  const gridSrc = onBrand
    ? patternLayerUris.gridOnBrand
    : patternLayerUris.gridOnLight;
  const starsSrc = onBrand
    ? patternLayerUris.starsOnBrand
    : patternLayerUris.starsOnLight;

  return (
    <div
      data-slot="pattern-surface"
      data-tone={tone}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        onBrand ? "bg-primary-main" : "bg-background-neutral",
        className,
      )}
      style={{
        ...(masked
          ? {
              WebkitMaskImage: "var(--ui-pattern-mask)",
              maskImage: "var(--ui-pattern-mask)",
            }
          : null),
        ...style,
      }}
      {...props}
    >
      {showGrid ? (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("${gridSrc}")`,
            backgroundRepeat: "repeat",
            backgroundSize: "var(--ui-pattern-grid-tile)",
          }}
        />
      ) : null}
      {showStars ? (
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage: `url("${starsSrc}")`,
            backgroundRepeat: "repeat",
            backgroundSize: "var(--ui-pattern-stars-tile)",
          }}
        />
      ) : null}
    </div>
  );
}
