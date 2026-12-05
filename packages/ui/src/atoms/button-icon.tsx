import { cva, type VariantProps } from "class-variance-authority";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Icon } from "../icons";

const buttonIconVariants = cva(
  "inline-flex items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      tone: {
        solid: "bg-primary-main text-primary-contrast hover:bg-primary-dark",
        soft: "bg-primary-lighter text-primary-main hover:bg-primary-border",
        outline:
          "border border-border bg-transparent text-foreground hover:bg-background-neutral",
        ghost: "bg-transparent text-foreground hover:bg-background-neutral",
      },
      size: {
        sm: "size-8",
        md: "size-9",
        lg: "size-10",
      },
    },
    defaultVariants: {
      tone: "soft",
      size: "md",
    },
  },
);

export interface ButtonIconProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonIconVariants> {
  icon: PhosphorIcon;
  "aria-label": string;
}

export const ButtonIcon = React.forwardRef<HTMLButtonElement, ButtonIconProps>(
  ({ icon, tone, size, className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(buttonIconVariants({ tone, size }), className)}
      {...props}
    >
      <Icon
        icon={icon}
        size={size === "sm" ? 16 : size === "lg" ? 22 : 18}
        weight="regular"
      />
    </button>
  ),
);
ButtonIcon.displayName = "ButtonIcon";

export { buttonIconVariants };
