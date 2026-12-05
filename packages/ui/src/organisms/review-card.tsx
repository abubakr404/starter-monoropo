"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { Avatar, AvatarFallback } from "../atoms/avatar";
import { Rating } from "../atoms/rating";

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
}

/** Demo aligned with Figma ReviewCard `80:149`. */
export const reviewCardDemo = {
  author: "Layla Mansoor",
  authorAr: "ليلى منصور",
  initials: "LM",
  rating: 5,
  body: "Clean, quiet space with great natural light and fast host communication.",
  bodyAr: "مكان هادئ ومجهز بالكامل، وسرعة استجابة المضيف ممتازة.",
  date: "November 2026",
  dateAr: "نوفمبر ٢٠٢٦",
} as const;

/**
 * Figma ReviewCard `80:149` — avatar · name/date · stars under header · body (no Helpful).
 * Uses `dir` alone (no items-end / flex-row-reverse) to avoid RTL double-flip.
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
  className,
  ...props
}: ReviewCardProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";

  return (
    <article
      data-slot="review-card"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-[300px] flex-col items-start gap-2.5 rounded-xl border border-border bg-card p-4",
        className,
      )}
      {...props}
    >
      <div className="flex w-full items-center gap-2.5">
        <Avatar className="size-[34px] shrink-0">
          <AvatarFallback className="bg-primary-lighter text-[12px] font-semibold text-foreground">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-foreground">
            {isAr ? authorAr : author}
          </p>
          <p className="text-[11px] text-text-secondary">
            {isAr ? dateAr : date}
          </p>
        </div>
      </div>
      <Rating value={rating} readOnly size="sm" className="text-warning-main" />
      <p className="w-full text-xs leading-normal text-text-secondary">
        {isAr ? bodyAr : body}
      </p>
    </article>
  );
}
