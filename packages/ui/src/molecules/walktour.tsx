"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "../atoms/button";

/** Figma Walktour `78:593` — Locale × Step. */
export interface WalktourProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  step?: 1 | 2 | 3;
  totalSteps?: number;
  title?: string;
  titleAr?: string;
  description?: string;
  descriptionAr?: string;
  onSkip?: () => void;
  onNext?: () => void;
}

/**
 * Product walkthrough tip card — Figma Walktour.
 */
export function Walktour({
  locale = "en",
  step = 1,
  totalSteps = 3,
  title = "Quick tour",
  titleAr = "جولة سريعة",
  description = "Switch sections quickly from the left sidebar.",
  descriptionAr = "انتقل بين الأقسام من الشريط الجانبي بسهولة.",
  onSkip,
  onNext,
  className,
  ...props
}: WalktourProps) {
  const isAr = locale === "ar";
  const isLast = step >= totalSteps;
  const nextLabel = isLast
    ? isAr
      ? "تم"
      : "Done"
    : isAr
      ? "التالي"
      : "Next";

  return (
    <div
      data-slot="walktour"
      data-step={step}
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-[280px] flex-col gap-2.5 rounded-xl border border-border bg-card p-4 text-foreground",
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold">{isAr ? titleAr : title}</p>
        <span className="rounded-full bg-background-neutral px-2 py-0.5 text-[11px] font-semibold tabular-nums">
          {step} / {totalSteps}
        </span>
      </div>
      <p className="text-xs text-text-secondary">
        {isAr ? descriptionAr : description}
      </p>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onSkip}
          className="text-xs font-medium text-text-secondary hover:text-foreground"
        >
          {isAr ? "تخطي" : "Skip"}
        </button>
        <Button size="sm" className="h-auto px-3 py-1.5 text-xs" onClick={onNext}>
          {nextLabel}
        </Button>
      </div>
    </div>
  );
}
