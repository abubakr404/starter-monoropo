"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "../atoms/button";
import { OnboardingStepper } from "../organisms/onboarding-stepper";
import { Check, Icon, Plus } from "../icons";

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
    title: "Discover modular UI",
    titleAr: "اكتشف واجهات معيارية",
    body: "Token-first components ready for light, dark, and multi-brand themes.",
    bodyAr: "مكونات مبنية على المتغيرات وجاهزة للوضع الفاتح والداكن وتعدد العلامات.",
  },
  2: {
    title: "Built for EN & RTL",
    titleAr: "مصممة للعربية والإنجليزية",
    body: "First-class bidirectional layout parity with Noto Sans Arabic & Inter.",
    bodyAr:
      "دعم كامل للاتجاهين مع خطوط Noto Sans Arabic و Inter.",
  },
  3: {
    title: "Ship with confidence",
    titleAr: "أطلق بثقة وسرعة",
    body: "Consistent states, accessible contrast, and production-ready layouts.",
    bodyAr: "حالات تفاعلية موحدة وتباين لوني مدروس وجاهز للإنتاج.",
  },
};

function OnboardingIllustration({ step }: { step: OnboardingStepId }) {
  if (step === 2) {
    return (
      <div className="relative flex size-40 items-center justify-center rounded-full bg-primary-lighter">
        <div className="relative flex size-24 items-center justify-center rounded-[28px] bg-primary-main text-primary-contrast shadow-sm">
          <span className="absolute -top-3 left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary-main" />
          <span className="absolute -start-3 top-1/2 size-5 -translate-y-1/2 rounded-full bg-primary-lighter ring-4 ring-primary-main/20" />
          <span className="absolute -end-3 top-1/2 size-5 -translate-y-1/2 rounded-full bg-primary-lighter ring-4 ring-primary-main/20" />
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex gap-3">
              <span className="size-2 rounded-full bg-primary-contrast" />
              <span className="size-2 rounded-full bg-primary-contrast" />
            </div>
            <span className="h-1.5 w-8 rounded-full bg-primary-contrast/80" />
          </div>
        </div>
      </div>
    );
  }

  const success = step === 3;
  return (
    <div
      className={cn(
        "relative flex size-40 items-center justify-center rounded-full",
        success ? "bg-success-main/15" : "bg-primary-lighter",
      )}
    >
      <div
        className={cn(
          "flex size-20 flex-col justify-center gap-1.5 rounded-2xl border bg-card p-3 shadow-sm",
          success ? "border-success-main/30" : "border-primary-border",
        )}
      >
        <span className="h-1.5 w-full rounded-full bg-foreground/20" />
        <span className="h-1.5 w-[80%] rounded-full bg-foreground/15" />
        <span className="h-1.5 w-[65%] rounded-full bg-foreground/10" />
      </div>
      <span
        className={cn(
          "absolute bottom-6 end-6 flex size-12 items-center justify-center rounded-full text-primary-contrast shadow-md",
          success ? "bg-success-main" : "bg-primary-main",
        )}
      >
        <Icon icon={success ? Check : Plus} size={22} weight="bold" />
      </span>
    </div>
  );
}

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
        ? "التالي"
        : "Continue";

  return (
    <div
      data-slot="onboarding-content"
      data-step={step}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-full max-w-[360px] flex-col items-center gap-6 rounded-2xl bg-card p-6 text-center",
        className,
      )}
      {...props}
    >
      <div className="flex h-48 w-full items-center justify-center rounded-xl bg-background-neutral">
        <OnboardingIllustration step={step} />
      </div>
      <OnboardingStepper steps={3} activeStep={step} locale={locale} />
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-foreground">
          {isAr ? copy.titleAr : copy.title}
        </h2>
        <p className="text-sm text-text-secondary">
          {isAr ? copy.bodyAr : copy.body}
        </p>
      </div>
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
