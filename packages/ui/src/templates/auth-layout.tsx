"use client";

import type { ReactNode } from "react";
import { cn } from "../lib/utils";
import { LogoWordmark } from "../atoms/logo-wordmark";
import { AuthPattern } from "../organisms/auth-pattern";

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
  brandTitle = "Build, ship, and scale multi-brand products with one unified token foundation.",
  brandTitleAr = "ابن وأطلق وطوّر منتجات متعددة العلامات التجارية من أساس واحد للرموز.",
  brandBody = "Starter Design System — Accessible EN & RTL components",
  brandBodyAr = "نظام تصميم ستارتر — مكونات متاحة بالعربية والإنجليزية",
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
          "grid min-h-svh bg-background-neutral text-foreground lg:grid-cols-2",
          className,
        )}
      >
        <aside
          className={cn(
            "relative hidden flex-col justify-between overflow-hidden bg-primary-main p-10 text-primary-contrast lg:flex",
          )}
        >
          <AuthPattern locale={locale} tone="onBrand" fill />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <LogoWordmark locale={locale} tone="onDark" size="md" />
            <div className="space-y-4">
              <h2 className="max-w-md text-[28px] font-semibold leading-snug tracking-tight">
                {isAr ? brandTitleAr : brandTitle}
              </h2>
            </div>
            <p className="text-xs text-primary-contrast/70">
              {isAr ? brandBodyAr : brandBody}
            </p>
          </div>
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
        "relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-4 py-10 text-foreground",
        className,
      )}
    >
      <AuthPattern locale={locale} tone="onLight" fill className="opacity-90" />
      <div className="relative z-10 w-full max-w-md">{children}</div>
    </div>
  );
}
