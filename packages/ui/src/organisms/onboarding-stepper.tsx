"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OnboardingStepperProps
  extends React.HTMLAttributes<HTMLDivElement> {
  steps?: number;
  activeStep?: number;
  locale?: "en" | "ar";
}

/**
 * Figma OnboardingStepper `47:122` — 1 / 2 / 3 active dots.
 */
export function OnboardingStepper({
  steps = 3,
  activeStep = 1,
  locale,
  className,
  ...props
}: OnboardingStepperProps) {
  const isAr = locale === "ar";
  const total = Math.max(1, steps);
  const active = Math.min(Math.max(1, activeStep), total);

  return (
    <div
      data-slot="onboarding-stepper"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={active}
      aria-label={isAr ? "خطوات التهيئة" : "Onboarding progress"}
      className={cn(
        "flex items-center gap-2",
        isAr && "flex-row-reverse",
        className,
      )}
      {...props}
    >
      {Array.from({ length: total }, (_, i) => {
        const step = i + 1;
        const on = step === active;
        return (
          <span
            key={step}
            data-active={on ? "true" : "false"}
            className={cn(
              "h-2 rounded-full transition-all",
              on ? "w-6 bg-primary-main" : "w-2 bg-border",
            )}
          />
        );
      })}
    </div>
  );
}
