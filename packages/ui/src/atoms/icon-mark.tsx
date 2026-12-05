import { cva, type VariantProps } from "class-variance-authority";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Icon } from "../icons";

/** Figma IconMark: 40×40 rounded square badge (radius ≈ lg). */
const iconMarkVariants = cva(
  "inline-flex size-10 shrink-0 items-center justify-center rounded-xl",
  {
    variants: {
      tone: {
        primary: "bg-primary-main text-primary-contrast",
        subtle: "bg-primary-lighter text-primary-main",
        soft: "bg-primary-lighter text-primary-dark",
        contrast: "bg-foreground text-background",
        muted: "bg-background-neutral text-foreground",
      },
    },
    defaultVariants: {
      tone: "primary",
    },
  },
);

export interface IconMarkProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof iconMarkVariants> {
  icon: PhosphorIcon;
}

export function IconMark({ icon, tone, className, style, ...props }: IconMarkProps) {
  return (
    <span
      className={cn(iconMarkVariants({ tone }), className)}
      style={{ width: 40, height: 40, ...style }}
      {...props}
    >
      <Icon icon={icon} size={20} weight="regular" />
    </span>
  );
}

export { iconMarkVariants };
