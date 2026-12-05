import * as React from "react";
import { cn } from "../lib/utils";

/** Figma BadgeDot `52:510` — Size × Tone. */
export type BadgeDotSize = "sm" | "md";
export type BadgeDotTone = "primary" | "error" | "success" | "neutral";

export interface BadgeDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: BadgeDotSize;
  tone?: BadgeDotTone;
}

const sizeClass: Record<BadgeDotSize, string> = {
  sm: "size-2",
  md: "size-3",
};

const toneClass: Record<BadgeDotTone, string> = {
  primary: "bg-info-main",
  error: "bg-error-main",
  success: "bg-success-main",
  neutral: "bg-text-secondary",
};

/**
 * Standalone status/notification dot (not Chip.dot).
 */
export function BadgeDot({
  size = "sm",
  tone = "primary",
  className,
  ...props
}: BadgeDotProps) {
  return (
    <span
      data-slot="badge-dot"
      data-size={size}
      data-tone={tone}
      aria-hidden
      className={cn(
        "inline-block shrink-0 rounded-full",
        sizeClass[size],
        toneClass[tone],
        className,
      )}
      {...props}
    />
  );
}
