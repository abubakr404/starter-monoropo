"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Figma PriceButton `78:597` — Locale EN/AR. */
export interface PriceButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  locale?: "en" | "ar";
  /** Display price (caller formats currency). */
  price?: string;
  priceAr?: string;
}

/**
 * Compact pill showing a listing price — Figma PriceButton.
 */
export function PriceButton({
  locale = "en",
  price = "$140",
  priceAr = "٤٢٠ ر.س",
  className,
  ...props
}: PriceButtonProps) {
  const isAr = locale === "ar";
  return (
    <button
      type="button"
      data-slot="price-button"
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "inline-flex h-8 items-center justify-center rounded-full border border-border bg-card px-3 text-[13px] font-semibold text-foreground",
        className,
      )}
      {...props}
    >
      {isAr ? priceAr : price}
    </button>
  );
}
