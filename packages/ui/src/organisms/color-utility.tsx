import * as React from "react";
import { cn } from "../lib/utils";

/** Figma ColorUtility `54:390` — Light / Dark swatch legend. */
export type ColorUtilityMode = "light" | "dark";

export interface ColorUtilitySwatch {
  id: string;
  label: string;
  swatchClass: string;
}

const DEFAULT_SWATCHES: ColorUtilitySwatch[] = [
  { id: "primary", label: "Primary", swatchClass: "bg-info-main dark:bg-info-light" },
  { id: "success", label: "Success", swatchClass: "bg-success-main dark:bg-success-light" },
  { id: "warning", label: "Warning", swatchClass: "bg-warning-main dark:bg-warning-light" },
  {
    id: "destructive",
    label: "Destructive",
    swatchClass: "bg-error-main dark:bg-error-light",
  },
  { id: "muted", label: "Muted", swatchClass: "bg-muted-foreground/40 dark:bg-muted-foreground" },
  { id: "border", label: "Border", swatchClass: "bg-border dark:bg-border" },
];

export interface ColorUtilityProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: ColorUtilityMode;
  swatches?: ColorUtilitySwatch[];
}

/**
 * Compact color legend for docs / Foundations demos — Figma ColorUtility.
 */
export function ColorUtility({
  mode = "light",
  swatches = DEFAULT_SWATCHES,
  className,
  ...props
}: ColorUtilityProps) {
  const isDark = mode === "dark";
  return (
    <div
      data-slot="color-utility"
      data-mode={mode}
      className={cn(
        "flex w-[170px] flex-col gap-2 rounded-xl border p-3",
        isDark
          ? "border-border bg-background text-foreground dark"
          : "border-border bg-card text-text-secondary",
        className,
      )}
      {...props}
    >
      {swatches.map((s) => (
        <div key={s.id} className="flex items-center gap-2">
          <span
            className={cn("size-6 shrink-0 rounded-md", s.swatchClass)}
            aria-hidden
          />
          <span className="text-[11px] font-medium">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
