"use client";

import * as React from "react";
import type { Icon as PhosphorIcon, IconProps as PhosphorIconProps, IconWeight } from "@phosphor-icons/react";
import { cn } from "../lib/utils";

export type UiIconWeight = IconWeight;

export const UI_ICON_WEIGHTS = [
  "thin",
  "light",
  "regular",
  "bold",
  "fill",
  "duotone",
] as const satisfies readonly UiIconWeight[];

export interface IconProps extends Omit<PhosphorIconProps, "ref"> {
  icon: PhosphorIcon;
  /** Phosphor weight — all six supported: thin, light, regular, bold, fill, duotone */
  weight?: UiIconWeight;
  /** Mirror horizontally under `dir="rtl"` for directional glyphs */
  rtlFlip?: boolean;
  className?: string;
}

/**
 * In-package Phosphor icon wrapper with all six weights and optional RTL flip.
 */
export const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  (
    {
      icon: Glyph,
      weight = "regular",
      rtlFlip = false,
      className,
      size = 16,
      color = "currentColor",
      mirrored,
      ...props
    },
    ref,
  ) => (
    <Glyph
      ref={ref}
      weight={weight}
      size={size}
      color={color}
      mirrored={mirrored}
      data-rtl-flip={rtlFlip ? "true" : undefined}
      className={cn("shrink-0", className)}
      aria-hidden={props["aria-label"] || props["aria-labelledby"] ? undefined : true}
      {...props}
    />
  ),
);
Icon.displayName = "Icon";
