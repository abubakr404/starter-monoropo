"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export type FooterCtaVariant = "banner" | "subscribe";
export type FooterCtaLocale = "en" | "ar";

export interface FooterCtaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma FooterCTA set `85:47` (banner) or WebFooter inline subscribe. */
  variant?: FooterCtaVariant;
  locale?: FooterCtaLocale;
  title?: string;
  titleAr?: string;
  actionLabel?: string;
  actionLabelAr?: string;
  onAction?: () => void;
}

/**
 * Figma FooterCTA — banner (`85:47`) or WebFooter subscribe block.
 */
export function FooterCta({
  variant = "banner",
  locale = "en",
  title,
  titleAr,
  actionLabel,
  actionLabelAr,
  onAction,
  className,
  ...props
}: FooterCtaProps) {
  const isAr = locale === "ar";

  if (variant === "subscribe") {
    const heading = isAr
      ? (titleAr ?? title ?? "ابقَ على اطلاع")
      : (title ?? "Stay in the loop");
    const label = isAr
      ? (actionLabelAr ?? actionLabel ?? "اشترك")
      : (actionLabel ?? "Subscribe");

    return (
      <div
        data-slot="footer-cta"
        data-variant="subscribe"
        dir={isAr ? "rtl" : "ltr"}
        className={cn(
          "flex w-[260px] shrink-0 flex-col items-start gap-2.5 overflow-hidden",
          className,
        )}
        {...props}
      >
        <p className="whitespace-nowrap text-[14px] font-semibold text-foreground">
          {heading}
        </p>
        <Button
          type="button"
          size="sm"
          className="h-10 rounded-lg bg-[#2663eb] px-4 text-[13px] font-semibold text-white hover:bg-[#1d4ed8] hover:text-white"
          onClick={onAction}
        >
          {label}
        </Button>
      </div>
    );
  }

  const heading = isAr
    ? (titleAr ?? title ?? "جاهز لبدء مساحتك؟")
    : (title ?? "Ready to launch your workspace?");
  const label = isAr
    ? (actionLabelAr ?? actionLabel ?? "ابدأ الآن")
    : (actionLabel ?? "Get started");

  return (
    <div
      data-slot="footer-cta"
      data-variant="banner"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex h-16 w-full max-w-[480px] items-center justify-between rounded-xl bg-background-neutral px-5",
        className,
      )}
      {...props}
    >
      <p className="text-[14px] font-semibold text-foreground">{heading}</p>
      <Button
        type="button"
        size="sm"
        className="rounded-lg px-3.5 py-2 text-[12px] font-semibold"
        onClick={onAction}
      >
        {label}
      </Button>
    </div>
  );
}
