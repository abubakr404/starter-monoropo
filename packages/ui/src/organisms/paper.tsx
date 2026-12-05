import * as React from "react";
import { cn } from "../lib/utils";

/** Figma Paper `79:95` — Elevation × Variant. */
export type PaperElevation = 0 | 1 | 2 | 3;
export type PaperVariant = "outlined" | "filled";

export interface PaperProps extends React.HTMLAttributes<HTMLDivElement> {
  elevation?: PaperElevation;
  variant?: PaperVariant;
}

const elevationShadow: Record<PaperElevation, string> = {
  0: "",
  1: "shadow-ui-sm",
  2: "shadow-ui-md",
  3: "shadow-ui-lg",
};

/**
 * Surface container with elevation — Figma Paper.
 * Children optional; gallery demos may pass title/description text.
 */
export function Paper({
  elevation = 0,
  variant = "outlined",
  className,
  children,
  ...props
}: PaperProps) {
  return (
    <div
      data-slot="paper"
      data-elevation={elevation}
      data-variant={variant}
      className={cn(
        "flex flex-col gap-1 rounded-xl p-3.5",
        variant === "filled"
          ? "bg-background-neutral"
          : "border border-border bg-card",
        elevationShadow[elevation],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
