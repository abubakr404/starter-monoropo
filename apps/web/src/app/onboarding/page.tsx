"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  OnboardingPage,
  type OnboardingPageProps,
} from "@starter-monoropo/ui/templates/onboarding-page";
import type { OnboardingStepId } from "@starter-monoropo/ui/templates/onboarding-content";

export default function OnboardingRoutePage() {
  const router = useRouter();
  const [locale] = React.useState<"en" | "ar">("en");
  const [step, setStep] = React.useState<OnboardingStepId>(1);

  const props: OnboardingPageProps = {
    locale,
    step,
    framed: true,
    onContinue: () => {
      if (step < 3) setStep((s) => (s + 1) as OnboardingStepId);
      else router.push("/login");
    },
    onSkip: () => router.push("/login"),
  };

  return <OnboardingPage {...props} />;
}
