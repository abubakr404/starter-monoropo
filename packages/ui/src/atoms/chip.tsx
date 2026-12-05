import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/utils";

/**
 * Soft pill label with semantic tone tokens (lighter fill + main/darker text).
 */
const chipVariants = cva(
  "inline-flex items-center justify-center gap-1.5 rounded-full border text-ui-xs font-medium transition-colors",
  {
    variants: {
      tone: {
        neutral: "border-border bg-background-neutral text-text-secondary",
        primary:
          "border-primary-border bg-primary-lighter text-primary-darker",
        secondary:
          "border-secondary-border bg-secondary-lighter text-secondary-darker",
        success:
          "border-success-border bg-success-lighter text-success-darker",
        warning:
          "border-warning-border bg-warning-lighter text-warning-darker",
        destructive:
          "border-error-border bg-error-lighter text-error-darker",
        info: "border-info-border bg-info-lighter text-info-darker",
      },
      size: {
        sm: "h-7 px-2.5",
        default: "h-8 px-3.5",
        lg: "h-10 px-4",
      },
      selected: {
        true: "ring-2 ring-ring ring-offset-2 ring-offset-background",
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

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {}

export const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  ({ className, tone, size, selected, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(chipVariants({ tone, size, selected, className }))}
      {...props}
    />
  ),
);
Chip.displayName = "Chip";

export { chipVariants };
