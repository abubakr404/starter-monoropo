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
  titleAr: "عرض نهاية العام على الباقات",
  validity: "Valid through Dec 31",
  validityAr: "ساري حتى ٣١ ديسمبر",
} as const;

/**
 * Figma PromoCard `80:177` — code · discount · title · validity × Selected × EN/AR.
 * Selected uses primary-lighter tinted fill. RTL via `dir` only.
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
        "flex w-[280px] flex-col gap-2 rounded-xl border p-3.5",
        selected
          ? "border-[1.5px] border-primary-main bg-primary-lighter"
          : "border-border bg-card",
        className,
      )}
      {...props}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <Chip tone="primary" size="sm" dot={false} className="h-auto py-0.5">
          {code}
        </Chip>
        <p className="text-[13px] font-semibold text-foreground">
          {isAr ? discountAr : discount}
        </p>
      </div>
      <p className="w-full text-[13px] font-medium text-foreground">
        {isAr ? titleAr : title}
      </p>
      <p className="w-full text-[11px] text-text-secondary">
        {isAr ? validityAr : validity}
      </p>
    </div>
  );
}
