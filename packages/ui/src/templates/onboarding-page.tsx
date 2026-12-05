"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StatusBar } from "../atoms/status-bar";
import {
  OnboardingContent,
  type OnboardingContentProps,
  type OnboardingStepId,
} from "./onboarding-content";

export type OnboardingPageProps = OnboardingContentProps & {
  framed?: boolean;
};

/**
 * Figma Onboarding page `47:244` — phone frame + StatusBar spacer wrapping OnboardingContent.
 */
export function OnboardingPage({
  locale = "en",
  step = 1 as OnboardingStepId,
  framed = true,
  className,
  ...contentProps
}: OnboardingPageProps) {
  const content = (
    <OnboardingContent
      locale={locale}
      step={step}
      className={cn("max-w-none border-0 shadow-none", className)}
      {...contentProps}
    />
  );

  if (!framed) {
    return (
      <div
        data-slot="onboarding-page"
        className="flex min-h-svh items-center justify-center bg-background p-6"
      >
        {content}
      </div>
    );
  }

  return (
    <div
      data-slot="onboarding-page"
      data-framed="true"
      className="mx-auto flex min-h-svh items-center justify-center bg-background p-6"
    >
      <div className="w-[390px] overflow-hidden rounded-[28px] border border-border bg-card shadow-sm">
        <StatusBar tone="light" />
        <div className="px-4 pb-6 pt-2">{content}</div>
      </div>
    </div>
  );
}
