"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import {
  PatternSurface,
  type PatternTone,
} from "./pattern-surface";

export type AuthPatternLocale = "en" | "ar";

export interface AuthPatternProps
  extends React.HTMLAttributes<HTMLDivElement> {
  locale?: AuthPatternLocale;
  tone?: PatternTone;
  /**
   * When true, fills parent (absolute). When false, uses Figma frame sizes:
   * OnLight 402×874 · OnBrand 720×900.
   */
  fill?: boolean;
}

/**
 * Tour **AuthPattern** `340:8666` — Tone × Locale.
 * Locale=AR mirrors geometry on the X axis. Place behind auth content.
 */
export function AuthPattern({
  locale = "en",
  tone = "onLight",
  fill = true,
  className,
  ...props
}: AuthPatternProps) {
  const isAr = locale === "ar";
  const onBrand = tone === "onBrand";

  return (
    <div
      data-slot="auth-pattern"
      data-figma-node="340:8666"
      data-tone={tone}
      data-locale={locale}
      aria-hidden
      className={cn(
        "relative overflow-hidden",
        fill
          ? "absolute inset-0"
          : onBrand
            ? "h-[900px] w-[720px]"
            : "h-[874px] w-[402px]",
        className,
      )}
      {...props}
    >
      <PatternSurface
        tone={tone}
        className={cn(isAr && "-scale-x-100")}
      />
    </div>
  );
}

/** Gallery / Overview slot — EN/AR × OnLight/OnBrand. */
export function AuthPatternSlot({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const cells: { tone: PatternTone; locale: AuthPatternLocale; label: string }[] =
    [
      { tone: "onLight", locale: "en", label: "OnLight · EN" },
      { tone: "onLight", locale: "ar", label: "OnLight · AR" },
      { tone: "onBrand", locale: "en", label: "OnBrand · EN" },
      { tone: "onBrand", locale: "ar", label: "OnBrand · AR" },
    ];

  return (
    <div
      data-slot="auth-pattern-slot"
      data-figma-node="340:8666"
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    >
      <p className="text-xs font-semibold text-text-secondary">AuthPattern</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cells.map((cell) => (
          <div key={cell.label} className="space-y-1.5">
            <p className="text-[11px] text-text-secondary">{cell.label}</p>
            <div
              className={cn(
                "relative overflow-hidden rounded-xl border border-border",
                cell.tone === "onBrand" ? "h-56" : "h-64",
              )}
            >
              <AuthPattern
                tone={cell.tone}
                locale={cell.locale}
                fill
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
