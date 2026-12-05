"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";

export interface StepperStep {
  id: string;
  label: string;
  labelAr?: string;
  description?: string;
  descriptionAr?: string;
}

export interface StepperProps extends React.HTMLAttributes<HTMLElement> {
  steps: StepperStep[];
  activeStep?: number;
  orientation?: "horizontal" | "vertical";
  locale?: "en" | "ar";
}

/** Horizontal demo copy — Figma Stepper `76:480` / `76:525`. */
export const stepperDemoSteps: StepperStep[] = [
  { id: "1", label: "Details", labelAr: "التفاصيل" },
  { id: "2", label: "Schedule", labelAr: "الموعد" },
  { id: "3", label: "Confirm", labelAr: "التأكيد" },
];

/** Vertical demo copy — Figma StepperVertical `45:40` / `76:961`. */
export const stepperVerticalDemoSteps: StepperStep[] = [
  { id: "1", label: "Account setup", labelAr: "إعداد الحساب" },
  { id: "2", label: "Workspace details", labelAr: "تفاصيل المساحة" },
  { id: "3", label: "Team members", labelAr: "أعضاء الفريق" },
  { id: "4", label: "Review & launch", labelAr: "المراجعة والإطلاق" },
];

function StepDot({
  n,
  complete,
  current,
  size,
}: {
  n: number;
  complete: boolean;
  current: boolean;
  size: "sm" | "md";
}) {
  const dim = size === "sm" ? "size-6 text-[11px]" : "size-[26px] text-[12px]";
  return (
    <span
      aria-current={current ? "step" : undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold",
        dim,
        complete || current
          ? "bg-primary-main text-primary-contrast"
          : "border border-border bg-background-neutral text-muted-foreground",
      )}
    >
      {n}
    </span>
  );
}

/**
 * Figma Stepper / StepperVertical — Overview `88:2105` · `88:2140`.
 * Horizontal: numbered pills + labels inline with hairline connectors.
 * Vertical: stacked pills + labels with short vertical connectors.
 */
export function Stepper({
  className,
  steps,
  activeStep = 1,
  orientation = "horizontal",
  locale,
  ...props
}: StepperProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const vertical = orientation === "vertical";

  return (
    <nav
      data-slot="stepper"
      data-orientation={orientation}
      dir={isAr ? "rtl" : "ltr"}
      aria-label={isAr ? "التقدّم" : "Progress"}
      className={cn(
        vertical
          ? "flex w-[240px] flex-col gap-1"
          : "flex w-full max-w-[380px] items-center gap-2.5",
        className,
      )}
      {...props}
    >
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const complete = stepNumber < activeStep;
        const current = stepNumber === activeStep;
        const label = isAr && step.labelAr ? step.labelAr : step.label;
        const description =
          isAr && step.descriptionAr ? step.descriptionAr : step.description;
        const last = index === steps.length - 1;

        if (vertical) {
          return (
            <React.Fragment key={step.id}>
              <div className="flex w-full items-center gap-2.5">
                <StepDot
                  n={stepNumber}
                  complete={complete}
                  current={current}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-[13px]",
                      current || complete
                        ? "font-semibold text-foreground"
                        : "font-medium text-muted-foreground",
                    )}
                  >
                    {label}
                  </p>
                  {description ? (
                    <p className="text-ui-xs text-muted-foreground">
                      {description}
                    </p>
                  ) : null}
                </div>
              </div>
              {!last ? (
                <div
                  className={cn(
                    "flex h-3.5 w-full items-start px-[11px]",
                    isAr && "justify-end",
                  )}
                  aria-hidden
                >
                  <span className="h-full w-[2px] bg-border" />
                </div>
              ) : null}
            </React.Fragment>
          );
        }

        return (
          <React.Fragment key={step.id}>
            <div className="flex shrink-0 items-center gap-1.5">
              <StepDot
                n={stepNumber}
                complete={complete}
                current={current}
                size="md"
              />
              <p
                className={cn(
                  "whitespace-nowrap text-[12px]",
                  current || complete
                    ? "font-semibold text-foreground"
                    : "font-medium text-muted-foreground",
                )}
              >
                {label}
              </p>
            </div>
            {!last ? (
              <span className="h-[2px] min-w-px flex-1 bg-border" aria-hidden />
            ) : null}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
