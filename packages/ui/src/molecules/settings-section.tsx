"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SettingsSectionProps
  extends React.HTMLAttributes<HTMLElement> {
  /** Section heading (EN). */
  title: string;
  titleAr?: string;
  description?: string;
  descriptionAr?: string;
  locale?: "en" | "ar";
  /** Optional trailing slot (e.g. Save). */
  actions?: React.ReactNode;
  /** When false, omit card chrome (border/bg/shadow). Default true. */
  bordered?: boolean;
}

/**
 * Settings section molecule — title + optional description + body.
 * Pattern from Minimal_Web Account panels and Tour host settings cards.
 */
export function SettingsSection({
  title,
  titleAr,
  description,
  descriptionAr,
  locale = "en",
  actions,
  bordered = true,
  className,
  children,
  ...props
}: SettingsSectionProps) {
  const isAr = locale === "ar";
  const heading = isAr ? (titleAr ?? title) : title;
  const desc = isAr ? (descriptionAr ?? description) : description;

  return (
    <section
      data-slot="settings-section"
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "space-y-4",
        bordered &&
          "rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="text-base font-semibold text-foreground">{heading}</h3>
          {desc ? (
            <p className="max-w-prose text-sm text-text-secondary">{desc}</p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        ) : null}
      </div>
      {children}
    </section>
  );
}
