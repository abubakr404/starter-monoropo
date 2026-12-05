import { cva, type VariantProps } from "class-variance-authority";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Icon } from "../icons";

/**
 * Figma ButtonIcon / Action: labeled button with leading or trailing icon.
 * Icon-only square remains available when `label` is omitted (AppBar, etc.).
 */
const buttonIconVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-ui-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      tone: {
        solid: "bg-primary-main text-primary-contrast hover:bg-primary-dark",
        primary: "bg-primary-main text-primary-contrast hover:bg-primary-dark",
        soft: "bg-primary-lighter text-primary-main hover:bg-primary-border",
        outline:
          "border border-border bg-transparent text-foreground hover:bg-background-neutral",
        ghost: "bg-transparent text-foreground hover:bg-background-neutral",
      },
      size: {
        sm: "h-8 px-2.5",
        md: "h-9 px-3.5",
        lg: "h-10 px-4",
        icon: "size-9 p-0",
      },
      iconPosition: {
        leading: "",
        trailing: "flex-row-reverse",
        only: "",
      },
    },
    defaultVariants: {
      tone: "soft",
      size: "md",
      iconPosition: "leading",
    },
  },
);

export interface ButtonIconProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">,
    VariantProps<typeof buttonIconVariants> {
  icon: PhosphorIcon;
  label?: string;
  /** Required for icon-only; optional when `label` is set */
  "aria-label"?: string;
}

export const ButtonIcon = React.forwardRef<HTMLButtonElement, ButtonIconProps>(
  (
    {
      icon,
      label,
      tone,
      size,
      iconPosition,
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) => {
    const only = !label;
    const resolvedSize = only ? "icon" : size;
    const resolvedPos = only ? "only" : iconPosition ?? "leading";

    return (
      <button
        ref={ref}
        type="button"
        aria-label={ariaLabel ?? label}
        className={cn(
          buttonIconVariants({
            tone,
            size: resolvedSize,
            iconPosition: resolvedPos,
          }),
          className,
        )}
        {...props}
      >
        <Icon icon={icon} size={only ? 18 : 16} weight="regular" />
        {label ? <span>{label}</span> : null}
      </button>
    );
  },
);
ButtonIcon.displayName = "ButtonIcon";

export { buttonIconVariants };
