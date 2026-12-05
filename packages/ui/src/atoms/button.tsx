import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";
import { cn } from "../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-ui-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary-main text-primary-contrast hover:bg-primary-dark hover:text-primary-contrast dark:hover:bg-primary-dark dark:hover:text-primary-contrast",
        destructive:
          "bg-error-main text-error-contrast hover:bg-error-dark hover:text-error-contrast",
        outline:
          "border border-input bg-background text-foreground hover:bg-background-neutral hover:text-foreground",
        secondary:
          "bg-secondary-main text-secondary-contrast hover:bg-secondary-dark hover:text-secondary-contrast",
        ghost: "text-foreground hover:bg-background-neutral hover:text-foreground",
        link: "text-primary-main underline-offset-4 hover:underline",
        success:
          "bg-success-main text-success-contrast hover:bg-success-dark hover:text-success-contrast",
      },
      size: {
        default: "h-control-md px-px-md",
        sm: "h-control-sm px-px-sm text-ui-xs",
        lg: "h-control-lg px-px-lg text-ui-base",
        icon: "h-control-md w-control-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
