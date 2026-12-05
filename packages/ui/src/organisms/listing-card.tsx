"use client";

import { Heart } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { toEasternDigits } from "../lib/locale-digits";
import { Icon } from "../icons";

export type ListingCardLayout = "vertical" | "horizontal" | "compact";

export interface ListingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  layout?: ListingCardLayout;
  title?: string;
  titleAr?: string;
  meta?: string;
  metaAr?: string;
  price?: string;
  priceAr?: string;
  rating?: number;
  favorited?: boolean;
  onFavoriteToggle?: () => void;
  imageSrc?: string;
  imageAlt?: string;
}

/** Demo aligned with Figma ListingCard `80:49`. */
export const listingCardDemo = {
  title: "North Ridge Studio",
  titleAr: "استوديو شمال المدينة",
  meta: "Central District · 4 seats",
  metaAr: "الرياض · يتسع ٤",
  price: "$140 / day",
  priceAr: "٤٢٠ ر.س / يوم",
  rating: 4.9,
} as const;

/**
 * Figma ListingCard `80:49` — Vertical / Horizontal / Compact × EN/AR.
 */
export function ListingCard({
  locale,
  layout = "vertical",
  title = listingCardDemo.title,
  titleAr = listingCardDemo.titleAr,
  meta = listingCardDemo.meta,
  metaAr = listingCardDemo.metaAr,
  price = listingCardDemo.price,
  priceAr = listingCardDemo.priceAr,
  rating = listingCardDemo.rating,
  favorited = false,
  onFavoriteToggle,
  imageSrc,
  imageAlt,
  className,
  ...props
}: ListingCardProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const isHorizontal = layout === "horizontal";
  const isCompact = layout === "compact";
  const ratingLabel = isAr
    ? `★ ${toEasternDigits(rating.toFixed(1))}`
    : `★ ${rating.toFixed(1)}`;

  const media = (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-lg bg-background-neutral",
        isHorizontal
          ? "h-[100px] w-[104px]"
          : isCompact
            ? "h-[110px] w-full"
            : "h-[140px] w-full",
      )}
    >
      {imageSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageSrc}
          alt={imageAlt ?? (isAr ? titleAr : title)}
          className="size-full object-cover"
        />
      ) : (
        <div className="size-full bg-gradient-to-br from-background-neutral to-border" />
      )}
      <span
        className={cn(
          "absolute top-2 rounded-full bg-background px-[7px] py-[3px] text-[11px] font-semibold text-foreground",
          isAr ? "start-2" : "end-2",
        )}
      >
        {ratingLabel}
      </span>
      {onFavoriteToggle || favorited ? (
        <button
          type="button"
          aria-label={isAr ? "المفضلة" : "Favorite"}
          aria-pressed={favorited}
          className={cn(
            "absolute top-2 flex size-7 items-center justify-center rounded-md bg-background/90 text-foreground",
            isAr ? "end-2" : "start-2",
            favorited && "text-error-main",
          )}
          onClick={onFavoriteToggle}
        >
          <Icon
            icon={Heart}
            size={16}
            weight={favorited ? "fill" : "regular"}
          />
        </button>
      ) : null}
    </div>
  );

  const body = (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1",
        isAr ? "items-end text-right" : "items-start text-left",
        isHorizontal && "flex-1",
      )}
    >
      <p className="truncate text-sm font-semibold text-foreground">
        {isAr ? titleAr : title}
      </p>
      <p className="truncate text-xs text-text-secondary">
        {isAr ? metaAr : meta}
      </p>
      <p className="text-[13px] font-semibold text-foreground">
        {isAr ? priceAr : price}
      </p>
    </div>
  );

  return (
    <div
      data-slot="listing-card"
      data-layout={layout}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "rounded-xl border border-border bg-card p-3",
        isHorizontal
          ? cn("flex w-[340px] items-start gap-3", isAr && "flex-row-reverse")
          : isCompact
            ? "flex w-[220px] flex-col gap-3"
            : "flex w-[280px] flex-col gap-3",
        className,
      )}
      {...props}
    >
      {media}
      {body}
    </div>
  );
}
