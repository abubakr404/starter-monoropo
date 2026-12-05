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
 * Figma RatingsSummary `54:309` — score + stars + distribution bars.
 * Frame: **268×100**, **p-4** (16), **gap-4** (16) between score and bars.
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
        // Figma frame: h-100 w-268 gap-16 (gap-4) p-16 (p-4)
        "box-border flex h-[100px] w-[268px] shrink-0 items-center gap-4 rounded-xl border border-border bg-card p-4",
        className,
      )}
      {...props}
    >
      <div className="flex shrink-0 flex-col items-center gap-1">
        <p className="text-[28px] font-bold leading-none text-foreground">
          {scoreLabel}
        </p>
        <Rating
          value={5}
          readOnly
          size="sm"
          className="gap-0.5 text-warning-dark [&_svg]:fill-current"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
        {rows.map((row) => (
          <div key={row.stars} className="flex w-full items-center gap-2">
            <span className="w-2.5 shrink-0 text-[10px] font-medium text-text-secondary">
              {isAr ? toEasternDigits(row.stars) : row.stars}
            </span>
            <div className="h-[6px] flex-1 overflow-hidden rounded-[3px] bg-border">
              <div
                className="h-full rounded-[3px] bg-text-disabled"
                style={{ width: `${Math.round(row.share * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
