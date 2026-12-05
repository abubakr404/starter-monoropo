"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { toEasternDigits } from "../lib/locale-digits";
import { Rating } from "../atoms/rating";

export type RatingsSummaryDistribution = {
  /** Star level 1–5 */
  stars: number;
  /** Relative fill 0–1 */
  share: number;
};

export interface RatingsSummaryProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  score?: number;
  distribution?: RatingsSummaryDistribution[];
}

/** Demo aligned with Figma RatingsSummary `54:309`. */
export const ratingsSummaryDemoDistribution: RatingsSummaryDistribution[] = [
  { stars: 5, share: 1 },
  { stars: 4, share: 0.85 },
  { stars: 3, share: 0.7 },
  { stars: 2, share: 0.55 },
  { stars: 1, share: 0.4 },
];

/**
 * Figma RatingsSummary `54:309` — score + star row + distribution bars (EN/AR · light/dark).
 */
export function RatingsSummary({
  locale,
  score = 4.8,
  distribution = ratingsSummaryDemoDistribution,
  className,
  ...props
}: RatingsSummaryProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const scoreLabel = isAr ? toEasternDigits(score.toFixed(1)) : score.toFixed(1);
  const rows = [...distribution].sort((a, b) => b.stars - a.stars);

  return (
    <div
      data-slot="ratings-summary"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex h-[100px] w-[268px] items-center gap-4 rounded-xl border border-border bg-card p-4",
        isAr && "flex-row-reverse",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex shrink-0 flex-col items-center gap-1",
          isAr && "order-2",
        )}
      >
        <p className="text-[28px] font-bold leading-none text-foreground">
          {scoreLabel}
        </p>
        <Rating value={5} readOnly size="sm" className="text-warning-dark" />
      </div>
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-1.5",
          isAr && "order-1",
        )}
      >
        {rows.map((row) => (
          <div
            key={row.stars}
            className={cn(
              "flex w-full items-center gap-2",
              isAr && "flex-row-reverse",
            )}
          >
            <span className="w-2.5 shrink-0 text-[10px] font-medium text-text-secondary">
              {isAr ? toEasternDigits(row.stars) : row.stars}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-[3px] bg-border">
              <div
                className={cn(
                  "h-full rounded-[3px] bg-text-disabled",
                  isAr && "ms-auto",
                )}
                style={{ width: `${Math.round(row.share * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
