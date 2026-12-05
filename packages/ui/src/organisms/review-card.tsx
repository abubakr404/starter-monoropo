"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { toEasternDigits } from "../lib/locale-digits";
import { Avatar, AvatarFallback } from "../atoms/avatar";
import { Rating } from "../atoms/rating";
import { Button } from "../atoms/button";

export interface ReviewCardProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  author?: string;
  authorAr?: string;
  initials?: string;
  rating?: number;
  body?: string;
  bodyAr?: string;
  date?: string;
  dateAr?: string;
  helpfulCount?: number;
  onHelpful?: () => void;
}

/** Demo aligned with Figma ReviewCard `80:149`. */
export const reviewCardDemo = {
  author: "Sara M.",
  authorAr: "سارة م.",
  initials: "SM",
  rating: 5,
  body: "Quiet floors, strong Wi‑Fi, and a host who replied in minutes. Booked again for next month.",
  bodyAr:
    "طابق هادئ وإنترنت قوي ومضيف يرد خلال دقائق. حجزت مرة أخرى للشهر القادم.",
  date: "2 days ago",
  dateAr: "منذ يومين",
  helpfulCount: 12,
} as const;

/**
 * Figma ReviewCard `80:149` — author · stars · body · helpful × EN/AR.
 */
export function ReviewCard({
  locale,
  author = reviewCardDemo.author,
  authorAr = reviewCardDemo.authorAr,
  initials = reviewCardDemo.initials,
  rating = reviewCardDemo.rating,
  body = reviewCardDemo.body,
  bodyAr = reviewCardDemo.bodyAr,
  date = reviewCardDemo.date,
  dateAr = reviewCardDemo.dateAr,
  helpfulCount = reviewCardDemo.helpfulCount,
  onHelpful,
  className,
  ...props
}: ReviewCardProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const helpfulLabel = isAr
    ? `مفيد (${toEasternDigits(helpfulCount)})`
    : `Helpful (${helpfulCount})`;

  return (
    <article
      data-slot="review-card"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-[320px] flex-col gap-3 rounded-xl border border-border bg-card p-4",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex items-start justify-between gap-3",
          isAr && "flex-row-reverse",
        )}
      >
        <div
          className={cn(
            "flex min-w-0 items-center gap-2.5",
            isAr && "flex-row-reverse",
          )}
        >
          <Avatar className="size-9">
            <AvatarFallback className="bg-primary-main text-[11px] font-semibold text-primary-contrast">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className={cn(isAr && "text-right")}>
            <p className="text-sm font-semibold text-foreground">
              {isAr ? authorAr : author}
            </p>
            <p className="text-[11px] text-text-secondary">
              {isAr ? dateAr : date}
            </p>
          </div>
        </div>
        <Rating value={rating} readOnly size="sm" />
      </div>
      <p
        className={cn(
          "text-[13px] leading-relaxed text-foreground",
          isAr && "text-right",
        )}
      >
        {isAr ? bodyAr : body}
      </p>
      <div className={cn("flex", isAr ? "justify-start" : "justify-end")}>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={onHelpful}
          className="h-auto bg-background-neutral px-3 py-1.5 text-xs font-medium"
        >
          {helpfulLabel}
        </Button>
      </div>
    </article>
  );
}
