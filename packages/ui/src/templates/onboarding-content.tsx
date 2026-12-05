"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "../atoms/button";
import { OnboardingStepper } from "../organisms/onboarding-stepper";
import { LogoWordmark } from "../atoms/logo-wordmark";

export type OnboardingStepId = 1 | 2 | 3;

export interface OnboardingContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  step?: OnboardingStepId;
  onContinue?: () => void;
  onSkip?: () => void;
}

const COPY: Record<
  OnboardingStepId,
  { title: string; titleAr: string; body: string; bodyAr: string }
> = {
  1: {
    title: "Find spaces that fit",
    titleAr: "اعثر على المساحات المناسبة",
    body: "Browse studios and meeting rooms with live availability near you.",
    bodyAr: "تصفّح الاستوديوهات وقاعات الاجتماعات بتوفر لحظي قربك.",
  },
  2: {
    title: "Book in a few taps",
    titleAr: "احجز بخطوات بسيطة",
    body: "Pick a time, invite guests, and confirm with secure checkout.",
    bodyAr: "اختر الوقت، ادعُ الضيوف، وأكّد عبر دفع آمن.",
  },
  3: {
    title: "Host with confidence",
    titleAr: "استضف بثقة",
    body: "Track bookings, earnings, and reviews from one dashboard.",
    bodyAr: "تابع الحجوزات والأرباح والتقييمات من لوحة واحدة.",
  },
};

/**
 * Figma OnboardingContent `47:147` — illustration · copy · stepper · CTA × Step × Locale.
 */
export function OnboardingContent({
  locale = "en",
  step = 1,
  onContinue,
  onSkip,
  className,
  ...props
}: OnboardingContentProps) {
  const isAr = locale === "ar";
  const copy = COPY[step];
  const cta =
    step === 3
      ? isAr
        ? "ابدأ الآن"
        : "Get started"
      : isAr
        ? "متابعة"
        : "Continue";

  return (
    <div
      data-slot="onboarding-content"
      data-step={step}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-full max-w-[360px] flex-col items-center gap-6 rounded-2xl border border-border bg-card p-6 text-center",
        className,
      )}
      {...props}
    >
      <LogoWordmark locale={locale} />
      <div className="flex h-36 w-full items-center justify-center rounded-xl bg-background-neutral">
        <div className="size-16 rounded-2xl bg-primary-main/15 ring-1 ring-primary-border" />
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-foreground">
          {isAr ? copy.titleAr : copy.title}
        </h2>
        <p className="text-sm text-text-secondary">
          {isAr ? copy.bodyAr : copy.body}
        </p>
      </div>
      <OnboardingStepper steps={3} activeStep={step} locale={locale} />
      <div className="flex w-full flex-col gap-2">
        <Button
          type="button"
          className="w-full bg-primary-main text-primary-contrast hover:bg-primary-darker"
          onClick={onContinue}
        >
          {cta}
        </Button>
        {step < 3 ? (
          <Button type="button" variant="ghost" className="w-full" onClick={onSkip}>
            {isAr ? "تخطي" : "Skip"}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
