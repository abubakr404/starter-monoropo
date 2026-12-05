"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { Chip } from "../atoms/chip";
import { Button } from "../atoms/button";

export type BookingCardStatus = "confirmed" | "pending" | "cancelled";

export interface BookingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  status?: BookingCardStatus;
  bookingId?: string;
  title?: string;
  titleAr?: string;
  meta?: string;
  metaAr?: string;
  price?: string;
  priceAr?: string;
  actionLabel?: string;
  actionLabelAr?: string;
  onAction?: () => void;
}

const STATUS_COPY: Record<
  BookingCardStatus,
  { en: string; ar: string; tone: "success" | "warning" | "destructive" }
> = {
  confirmed: { en: "Confirmed", ar: "مؤكد", tone: "success" },
  pending: { en: "Pending", ar: "قيد المراجعة", tone: "warning" },
  cancelled: { en: "Cancelled", ar: "ملغي", tone: "destructive" },
};

/** Demo aligned with Figma BookingCard `46:6`. */
export const bookingCardDemo = {
  bookingId: "#BK-2048",
  title: "Executive Meeting Suite",
  titleAr: "قاعة الاجتماعات التنفيذية",
  meta: "Nov 28–30, 2026 · 2 guests",
  metaAr: "٢٨–٣٠ نوفمبر ٢٠٢٦ · ٢ ضيوف",
  price: "$280",
  priceAr: "٦٤٠ ر.س",
} as const;

/**
 * Figma BookingCard `46:6` — Confirmed / Pending / Cancelled × EN/AR.
 */
export function BookingCard({
  locale,
  status = "confirmed",
  bookingId = bookingCardDemo.bookingId,
  title = bookingCardDemo.title,
  titleAr = bookingCardDemo.titleAr,
  meta = bookingCardDemo.meta,
  metaAr = bookingCardDemo.metaAr,
  price = bookingCardDemo.price,
  priceAr = bookingCardDemo.priceAr,
  actionLabel = "Details",
  actionLabelAr = "التفاصيل",
  onAction,
  className,
  ...props
}: BookingCardProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const statusCopy = STATUS_COPY[status];

  return (
    <div
      data-slot="booking-card"
      data-status={status}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-[320px] flex-col gap-2.5 rounded-xl border border-border bg-card p-3.5",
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
        <p className="text-xs font-medium text-text-secondary">{bookingId}</p>
        <Chip tone={statusCopy.tone} size="sm" dot={false} className="h-auto py-0.5">
          {isAr ? statusCopy.ar : statusCopy.en}
        </Chip>
      </div>
      <div className={cn("flex flex-col gap-1", isAr && "items-end text-right")}>
        <p className="text-sm font-semibold text-foreground">
          {isAr ? titleAr : title}
        </p>
        <p className="text-xs text-text-secondary">{isAr ? metaAr : meta}</p>
      </div>
      <div
        className={cn(
          "flex items-center justify-between gap-2",
          isAr && "flex-row-reverse",
        )}
      >
        <p className="text-sm font-semibold text-foreground">
          {isAr ? priceAr : price}
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={onAction}
          className="h-auto bg-background-neutral px-3 py-1.5 text-xs font-medium text-foreground hover:bg-background-neutral/80"
        >
          {isAr ? actionLabelAr : actionLabel}
        </Button>
      </div>
    </div>
  );
}
