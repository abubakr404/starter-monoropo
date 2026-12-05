"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { toEasternDigits } from "../lib/locale-digits";
import { Avatar, AvatarFallback } from "../atoms/avatar";

export interface HostCardProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  name?: string;
  nameAr?: string;
  initials?: string;
  verified?: boolean;
  memberSince?: string;
  memberSinceAr?: string;
  reviewCount?: number;
  rating?: number;
  years?: number;
}

/** Demo aligned with Figma HostCard `80:211`. */
export const hostCardDemo = {
  name: "Omar Khalid",
  nameAr: "عمر خالد",
  initials: "AK",
  reviewCount: 142,
  rating: 4.9,
  years: 3,
  memberSince: "Member since 2023",
  memberSinceAr: "انضم ٢٠٢٣",
} as const;

/**
 * Figma HostCard `80:211` — avatar · identity · 3-stat row (no Message CTA).
 */
export function HostCard({
  locale,
  name = hostCardDemo.name,
  nameAr = hostCardDemo.nameAr,
  initials = hostCardDemo.initials,
  verified = true,
  memberSince = hostCardDemo.memberSince,
  memberSinceAr = hostCardDemo.memberSinceAr,
  reviewCount = hostCardDemo.reviewCount,
  rating = hostCardDemo.rating,
  years = hostCardDemo.years,
  className,
  ...props
}: HostCardProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const title = isAr
    ? verified
      ? `${nameAr} • مضيف موثق`
      : nameAr
    : verified
      ? `${name} · Verified`
      : name;

  const stats = [
    {
      value: isAr ? toEasternDigits(reviewCount) : String(reviewCount),
      label: isAr ? "تقييم" : "Reviews",
    },
    {
      value: isAr ? toEasternDigits(rating.toFixed(1)) : rating.toFixed(1),
      label: isAr ? "التقييم" : "Rating",
    },
    {
      value: isAr ? toEasternDigits(years) : String(years),
      label: isAr ? "سنوات" : "Years",
    },
  ];

  return (
    <div
      data-slot="host-card"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-[300px] flex-col gap-3 rounded-xl border border-border bg-card p-4",
        className,
      )}
      {...props}
    >
      <div className="flex w-full items-center gap-2.5">
        <Avatar className="size-11 shrink-0">
          <AvatarFallback className="bg-primary-main text-sm font-semibold text-primary-contrast">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">
            {title}
          </p>
          <p className="text-[11px] text-text-secondary">
            {isAr ? memberSinceAr : memberSince}
          </p>
        </div>
      </div>
      <div className="flex w-full items-start justify-between rounded-lg bg-background-neutral px-3 py-2">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center">
            <p className="text-[13px] font-semibold text-foreground">
              {stat.value}
            </p>
            <p className="text-[11px] text-text-secondary">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
