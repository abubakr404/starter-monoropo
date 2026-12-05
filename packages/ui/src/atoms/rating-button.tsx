"use client";

import * as React from "react";
import { Star } from "../icons";
import { cn } from "../lib/utils";

/** Figma RatingButton `78:603` — Locale EN/AR (star + value). */
export interface RatingButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  locale?: "en" | "ar";
  value?: string;
  valueAr?: string;
}

/**
 * Compact rating pill — star + numeric score.
 */
export function RatingButton({
  locale = "en",
  value = "4.9",
  valueAr = "٤.٩",
  className,
  ...props
}: RatingButtonProps) {
  const isAr = locale === "ar";
  const label = isAr ? valueAr : value;
  return (
    <button
      type="button"
      data-slot="rating-button"
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "inline-flex h-7 items-center justify-center gap-1 rounded-full border border-border bg-background-neutral px-2.5 text-xs font-semibold text-foreground",
        className,
      )}
      {...props}
    >
      {!isAr ? (
        <Star className="size-3 fill-warning text-warning" aria-hidden />
      ) : null}
      <span>{label}</span>
      {isAr ? (
        <Star className="size-3 fill-warning text-warning" aria-hidden />
      ) : null}
    </button>
  );
}
