import * as React from "react";
import { cn } from "../lib/utils";

/** Figma AvatarLegacy `54:300` — initials-only sizes. */
export type AvatarLegacySize = 24 | 32 | 40 | 56;

export interface AvatarLegacyProps extends React.HTMLAttributes<HTMLDivElement> {
  initials?: string;
  size?: AvatarLegacySize;
}

const sizeClass: Record<AvatarLegacySize, string> = {
  24: "size-6 text-[10px]",
  32: "size-8 text-[11px]",
  40: "size-10 text-sm",
  56: "size-14 text-xl",
};

/**
 * Legacy initials avatar (no image slot) — Figma AvatarLegacy.
 * Prefer `Avatar` + `AvatarImage` for photo avatars.
 */
export function AvatarLegacy({
  initials = "AB",
  size = 40,
  className,
  ...props
}: AvatarLegacyProps) {
  return (
    <div
      data-slot="avatar-legacy"
      data-size={size}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-info-lighter font-semibold text-info-darker",
        sizeClass[size],
        className,
      )}
      {...props}
    >
      <span className="leading-none">{initials}</span>
    </div>
  );
}
