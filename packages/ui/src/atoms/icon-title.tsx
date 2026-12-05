import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { IconMark, type IconMarkProps } from "./icon-mark";

export interface IconTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: PhosphorIcon;
  title: string;
  description?: string;
  tone?: IconMarkProps["tone"];
  /** vertical = mark above text; horizontal = mark beside text */
  orientation?: "vertical" | "horizontal";
  align?: "start" | "center";
}

export function IconTitle({
  icon,
  title,
  description,
  tone = "subtle",
  orientation = "vertical",
  align = "center",
  className,
  ...props
}: IconTitleProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex gap-3",
        orientation === "vertical" ? "flex-col" : "flex-row items-start",
        centered && orientation === "vertical" && "items-center text-center",
        centered && orientation === "horizontal" && "justify-center",
        className,
      )}
      {...props}
    >
      <IconMark icon={icon} tone={tone} />
      <div className={cn("space-y-1", centered && orientation === "vertical" && "text-center")}>
        <h3 className="text-ui-base font-semibold text-foreground">{title}</h3>
        {description ? (
          <p className="max-w-sm text-ui-sm text-text-secondary">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
