import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/utils";

const chipVariants = cva(
  "inline-flex items-center justify-center gap-1.5 rounded-full border text-ui-xs font-medium transition-colors",
  {
    variants: {
      tone: {
        neutral: "border-border bg-background-neutral text-text-secondary",
        primary: "border-primary-border bg-primary-lighter text-primary-darker",
        secondary:
          "border-secondary-border bg-secondary-lighter text-secondary-darker",
        success: "border-success-border bg-success-lighter text-success-darker",
        warning: "border-warning-border bg-warning-lighter text-warning-darker",
        destructive: "border-error-border bg-error-lighter text-error-darker",
        info: "border-info-border bg-info-lighter text-info-darker",
      },
      size: {
        sm: "h-7 px-2.5",
        default: "h-8 px-3.5",
        lg: "h-10 px-4",
      },
      selected: {
        true: "ring-2 ring-primary-main ring-offset-2 ring-offset-background",
        false: "",
      },
    },
    defaultVariants: {
      tone: "neutral",
      size: "default",
      selected: false,
    },
  },
);

const dotTone: Record<NonNullable<VariantProps<typeof chipVariants>["tone"]>, string> = {
  neutral: "bg-text-secondary",
  primary: "bg-primary-main",
  secondary: "bg-secondary-main",
  success: "bg-success-main",
  warning: "bg-warning-main",
  destructive: "bg-error-main",
  info: "bg-info-main",
};

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {
  /** Leading status dot (Figma Chip) */
  dot?: boolean;
}

export const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  ({ className, tone = "neutral", size, selected, dot = true, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(chipVariants({ tone, size, selected }), className)}
      {...props}
    >
      {dot ? (
        <span
          className={cn("size-1.5 shrink-0 rounded-full", dotTone[tone ?? "neutral"])}
          aria-hidden
        />
      ) : null}
      {children}
    </div>
  ),
);
Chip.displayName = "Chip";

export { chipVariants };
