"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { toEasternDigits } from "../lib/locale-digits";
import { Avatar, AvatarFallback } from "../atoms/avatar";
import { Chip } from "../atoms/chip";
import { Button } from "../atoms/button";

export interface HostCardProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  name?: string;
  nameAr?: string;
  initials?: string;
  verified?: boolean;
  rating?: number;
  reviewCount?: number;
  responseTime?: string;
  responseTimeAr?: string;
  onMessage?: () => void;
}

/** Demo aligned with Figma HostCard `80:211`. */
export const hostCardDemo = {
  name: "Lina Alharbi",
  nameAr: "لينا الحربي",
  initials: "LA",
  rating: 4.9,
  reviewCount: 128,
  responseTime: "Usually responds in 1 hour",
  responseTimeAr: "عادةً ترد خلال ساعة",
} as const;

/**
 * Figma HostCard `80:211` — avatar · verified · rating · response · message CTA.
 */
export function HostCard({
  locale,
  name = hostCardDemo.name,
  nameAr = hostCardDemo.nameAr,
  initials = hostCardDemo.initials,
  verified = true,
  rating = hostCardDemo.rating,
  reviewCount = hostCardDemo.reviewCount,
  responseTime = hostCardDemo.responseTime,
  responseTimeAr = hostCardDemo.responseTimeAr,
  onMessage,
  className,
  ...props
}: HostCardProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const ratingLine = isAr
    ? `★ ${toEasternDigits(rating.toFixed(1))} · ${toEasternDigits(reviewCount)} تقييم`
    : `★ ${rating.toFixed(1)} · ${reviewCount} reviews`;

  return (
    <div
      data-slot="host-card"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-[320px] items-center gap-3 rounded-xl border border-border bg-card p-4",
        isAr && "flex-row-reverse",
        className,
      )}
      {...props}
    >
      <Avatar className="size-12 shrink-0">
        <AvatarFallback className="bg-primary-main text-sm font-semibold text-primary-contrast">
          {initials}
        </AvatarFallback>
      </Avatar>
      <div className={cn("min-w-0 flex-1", isAr && "text-right")}>
        <div
          className={cn(
            "flex flex-wrap items-center gap-2",
            isAr && "flex-row-reverse justify-end",
          )}
        >
          <p className="truncate text-sm font-semibold text-foreground">
            {isAr ? nameAr : name}
          </p>
          {verified ? (
            <Chip tone="success" size="sm" dot={false} className="h-auto py-0.5">
              {isAr ? "موثّق" : "Verified"}
            </Chip>
          ) : null}
        </div>
        <p className="mt-0.5 text-xs text-text-secondary">{ratingLine}</p>
        <p className="mt-0.5 text-[11px] text-text-secondary">
          {isAr ? responseTimeAr : responseTime}
        </p>
      </div>
      <Button
        type="button"
        size="sm"
        onClick={onMessage}
        className="shrink-0 bg-primary-main text-primary-contrast hover:bg-primary-darker"
      >
        {isAr ? "راسل" : "Message"}
      </Button>
    </div>
  );
}
