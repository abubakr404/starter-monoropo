import * as React from "react";
import { cn } from "../lib/utils";

/** Figma Shape `53:308` — Header / Blob / Bg decorative primitives. */
export type ShapeKind = "header" | "blob" | "bg";

export interface ShapeProps extends React.HTMLAttributes<HTMLDivElement> {
  kind?: ShapeKind;
}

const kindClass: Record<ShapeKind, string> = {
  header: "h-20 w-[360px] max-w-full rounded-none bg-info-main",
  blob: "size-40 rounded-full bg-info-lighter",
  bg: "size-[200px] rounded-3xl bg-info-lighter",
};

/**
 * Decorative layout shapes from Overview §08 — not interactive.
 */
export function Shape({ kind = "header", className, ...props }: ShapeProps) {
  return (
    <div
      data-slot="shape"
      data-kind={kind}
      aria-hidden
      className={cn("shrink-0", kindClass[kind], className)}
      {...props}
    />
  );
}
