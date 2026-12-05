"use client";

import type { ReactNode } from "react";
import { cn } from "../lib/utils";
import { LogoWordmark } from "../atoms/logo-wordmark";

export type AuthLayoutVariant = "centered" | "split";

export interface AuthLayoutProps {
  children: ReactNode;
  locale?: "en" | "ar";
  /**
   * `centered` — Figma Login mobile page (content centered, no chrome header).
   * `split` — Figma LoginWeb branded pane + form pane.
   */
  variant?: AuthLayoutVariant;
  /** Optional override for split brand panel title. */
  brandTitle?: string;
  brandTitleAr?: string;
  brandBody?: string;
  brandBodyAr?: string;
  className?: string;
  /** @deprecated Prefer composing titles inside LoginContent / LoginWebContent. */
  title?: string;
  /** @deprecated Prefer composing titles inside LoginContent / LoginWebContent. */
  description?: string;
}

/**
 * Auth surface layout — template parity with Figma Login / LoginWeb (no legacy Header).
 */
export function AuthLayout({
  children,
  locale = "en",
  variant = "centered",
  brandTitle = "Spaces that work",
  brandTitleAr = "مساحات تعمل لأجلك",
  brandBody = "Book studios and meeting rooms with live availability.",
  brandBodyAr = "احجز الاستوديوهات وقاعات الاجتماعات بتوفر لحظي.",
  className,
}: AuthLayoutProps) {
  const isAr = locale === "ar";

  if (variant === "split") {
    return (
      <div
        data-slot="auth-layout"
        data-variant="split"
        dir={isAr ? "rtl" : "ltr"}
        className={cn(
          "grid min-h-svh bg-background text-foreground lg:grid-cols-2",
          className,
        )}
      >
        <aside
          className={cn(
            "relative hidden flex-col justify-between bg-primary-main p-10 text-primary-contrast lg:flex",
            isAr && "text-right",
          )}
        >
          <LogoWordmark locale={locale} tone="onDark" size="md" />
          <div className="space-y-4">
            <div className="h-40 w-full max-w-sm rounded-2xl bg-white/10 ring-1 ring-white/15" />
            <h2 className="max-w-sm text-3xl font-semibold tracking-tight">
              {isAr ? brandTitleAr : brandTitle}
            </h2>
            <p className="max-w-sm text-sm text-primary-contrast/80">
              {isAr ? brandBodyAr : brandBody}
            </p>
          </div>
          <p className="text-xs text-primary-contrast/60">
            {isAr ? "© ستارتر" : "© Starter"}
          </p>
        </aside>
        <main className="flex items-center justify-center px-4 py-10 sm:px-8">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    );
  }

  return (
    <div
      data-slot="auth-layout"
      data-variant="centered"
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex min-h-svh items-center justify-center bg-background px-4 py-10 text-foreground",
        className,
      )}
    >
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
