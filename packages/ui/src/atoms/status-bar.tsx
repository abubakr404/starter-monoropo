"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type StatusBarTone = "light" | "dark";

export interface StatusBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma StatusBar `85:65` Tone axis. */
  tone?: StatusBarTone;
  /** Clock text (Apple-style placeholder by default). */
  time?: string;
}

/**
 * Figma StatusBar `85:65` — phone system chrome (time · signal · battery).
 * Intended for framed AppShell demos; omit on real-device full-bleed shells.
 */
export function StatusBar({
  tone = "light",
  time = "9:41",
  className,
  ...props
}: StatusBarProps) {
  const isDark = tone === "dark";

  return (
    <div
      data-slot="status-bar"
      data-tone={tone}
      className={cn(
        "flex h-11 w-full shrink-0 items-center justify-between px-6 py-2",
        isDark
          ? "bg-primary-darker text-primary-contrast"
          : "bg-card text-foreground",
        className,
      )}
      {...props}
    >
      <span className="text-[14px] font-semibold tabular-nums leading-none">
        {time}
      </span>
      <div className="flex items-end gap-1.5" aria-hidden>
        <div className="flex items-end gap-[1.5px]">
          {[4, 6.5, 9, 11.5].map((h, i) => (
            <span
              key={i}
              className={cn(
                "w-[2.5px] rounded-[1px]",
                isDark ? "bg-primary-contrast" : "bg-foreground",
                i === 3 && "opacity-40",
              )}
              style={{ height: h }}
            />
          ))}
        </div>
        <div className="flex items-center gap-px">
          <span
            className={cn(
              "flex h-[11px] w-[22px] items-center rounded-[3px] border p-[2px]",
              isDark ? "border-primary-contrast" : "border-foreground",
            )}
          >
            <span
              className={cn(
                "h-[7px] w-[15px] rounded-[1.5px]",
                isDark ? "bg-primary-contrast" : "bg-foreground",
              )}
            />
          </span>
          <span
            className={cn(
              "h-1 w-[1.5px] rounded-[1px]",
              isDark ? "bg-primary-contrast" : "bg-foreground",
            )}
          />
        </div>
      </div>
    </div>
  );
}
