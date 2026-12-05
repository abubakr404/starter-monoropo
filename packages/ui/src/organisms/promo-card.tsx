"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { Chip } from "../atoms/chip";

export interface PromoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  selected?: boolean;
  code?: string;
  discount?: string;
  discountAr?: string;
  title?: string;
  titleAr?: string;
  validity?: string;
  validityAr?: string;
}

/** Demo aligned with Figma PromoCard `80:177`. */
export const promoCardDemo = {
  code: "SAVE20",
  discount: "20% OFF",
  discountAr: "خصم ٢٠٪",
  title: "Year-end workspace discount",
  titleAr: "خصم مساحات العمل لنهاية العام",
  validity: "Valid through Dec 31",
  validityAr: "ساري حتى ٣١ ديسمبر",
} as const;

/**
 * Figma PromoCard `80:177` — code badge · discount · title · validity × Selected × EN/AR.
 */
export function PromoCard({
  locale,
  selected = false,
  code = promoCardDemo.code,
  discount = promoCardDemo.discount,
  discountAr = promoCardDemo.discountAr,
  title = promoCardDemo.title,
  titleAr = promoCardDemo.titleAr,
  validity = promoCardDemo.validity,
  validityAr = promoCardDemo.validityAr,
  className,
  ...props
}: PromoCardProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";

  return (
    <div
      data-slot="promo-card"
      data-selected={selected ? "true" : "false"}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-[280px] flex-col gap-2 rounded-xl border bg-card p-3.5",
        selected
          ? "border-primary-main ring-2 ring-primary-main/20"
          : "border-border",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-2",
          isAr && "flex-row-reverse",
        )}
      >
        <Chip tone="primary" size="sm" dot={false} className="h-auto py-0.5">
          {code}
        </Chip>
        <p className="text-[13px] font-semibold text-foreground">
          {isAr ? discountAr : discount}
        </p>
      </div>
      <p
        className={cn(
          "text-[13px] font-medium text-foreground",
          isAr && "text-right",
        )}
      >
        {isAr ? titleAr : title}
      </p>
      <p
        className={cn(
          "text-[11px] text-text-secondary",
          isAr && "text-right",
        )}
      >
        {isAr ? validityAr : validity}
      </p>
    </div>
  );
}
