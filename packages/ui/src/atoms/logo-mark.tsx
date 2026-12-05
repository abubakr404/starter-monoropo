import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/utils";

const logoMarkVariants = cva(
  "inline-flex items-center justify-center rounded-[9px]",
  {
    variants: {
      tone: {
        primary: "bg-primary-main text-primary-contrast",
        onDark: "bg-white text-primary-main",
        mono: "bg-foreground text-background",
      },
      size: {
        sm: "size-7",
        md: "size-10",
        lg: "size-12",
      },
    },
    defaultVariants: {
      tone: "primary",
      size: "sm",
    },
  },
);

export interface LogoMarkProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof logoMarkVariants> {}

const sizePx = { sm: 28, md: 40, lg: 48 } as const;

/** Starter brand mark — two horizontal bars on a rounded square. */
export function LogoMark({ tone, size = "sm", className, style, ...props }: LogoMarkProps) {
  const px = sizePx[size ?? "sm"];
  return (
    <span
      className={cn(logoMarkVariants({ tone, size }), "relative", className)}
      style={{ width: px, height: px, ...style }}
      aria-hidden
      {...props}
    >
      <span className="absolute inset-x-[25%] top-[28%] h-[18%] rounded-[3px] bg-current opacity-95" />
      <span className="absolute inset-x-[25%] top-[54%] h-[18%] rounded-[3px] bg-current opacity-95" />
    </span>
  );
}

export { logoMarkVariants };
