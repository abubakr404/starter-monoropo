"use client";

/**
 * Auth + brand QA surface (includes page frames).
 * Query: ?theme=light|dark&locale=en|ar
 */
import * as React from "react";
import { LogoAppIcon } from "@starter-monoropo/ui/atoms/logo-app-icon";
import { LogoWordmark } from "@starter-monoropo/ui/atoms/logo-wordmark";
import { SocialIcon } from "@starter-monoropo/ui/atoms/social-icon";
import { NavLink } from "@starter-monoropo/ui/atoms/nav-link";
import { AuthIconBadge } from "@starter-monoropo/ui/atoms/auth-icon-badge";
import { OnboardingStepper } from "@starter-monoropo/ui/organisms/onboarding-stepper";
import { OnboardingContent } from "@starter-monoropo/ui/templates/onboarding-content";
import { LoginContent } from "@starter-monoropo/ui/templates/login-content";
import { LoginWebContent } from "@starter-monoropo/ui/templates/login-web-content";
import { AuthDialog } from "@starter-monoropo/ui/templates/auth-dialog";
import { LoginPage } from "@starter-monoropo/ui/templates/login-page";
import { LoginWebPage } from "@starter-monoropo/ui/templates/login-web-page";
import { OnboardingPage } from "@starter-monoropo/ui/templates/onboarding-page";
import { AuthLayout } from "@starter-monoropo/ui/templates/auth-layout";
import { Button } from "@starter-monoropo/ui/atoms/button";

type Mode = {
  theme: "light" | "dark";
  locale: "en" | "ar";
};

function readMode(): Mode {
  if (typeof window === "undefined") return { theme: "light", locale: "en" };
  const sp = new URLSearchParams(window.location.search);
  return {
    theme: sp.get("theme") === "dark" ? "dark" : "light",
    locale: sp.get("locale") === "ar" ? "ar" : "en",
  };
}

function applyDocumentMode(mode: Mode) {
  document.documentElement.classList.toggle("dark", mode.theme === "dark");
  document.documentElement.lang = mode.locale;
  document.documentElement.dir = mode.locale === "ar" ? "rtl" : "ltr";
}

function useModeFromQuery(): Mode {
  const [mode, setMode] = React.useState<Mode>(() => {
    const next = readMode();
    if (typeof document !== "undefined") applyDocumentMode(next);
    return next;
  });
  React.useLayoutEffect(() => {
    const next = readMode();
    setMode(next);
    applyDocumentMode(next);
  }, []);
  return mode;
}

function Panel({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      data-qa={id}
      className="rounded-xl border border-border bg-background-paper p-4 shadow-sm"
    >
      <h2 className="mb-3 text-sm font-semibold tracking-wide text-text-secondary">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function QaAuthBrandPage() {
  const { theme, locale } = useModeFromQuery();
  const [authOpen, setAuthOpen] = React.useState(false);
  const socialTone = theme === "dark" ? "dark" : "light";

  return (
    <div
      data-qa-root
      data-theme={theme}
      data-locale={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="min-h-svh bg-background text-foreground"
    >
      <header className="border-b border-border bg-card px-6 py-3 text-sm">
        QA Auth & brand · theme={theme} · locale={locale}
      </header>

      <div className="mx-auto grid max-w-[1200px] gap-6 p-6 md:grid-cols-2">
        <Panel id="logo-wordmark" title="LogoWordmark + LogoAppIcon 69:89">
          <div className="flex flex-wrap items-center gap-4">
            <LogoWordmark locale={locale} tone="onLight" />
            <div className="rounded-lg bg-primary-main px-3 py-2">
              <LogoWordmark locale={locale} tone="onDark" />
            </div>
            <LogoAppIcon tone="primary" size="md" />
            <LogoAppIcon tone="onDark" size="md" className="ring-1 ring-border" />
          </div>
        </Panel>

        <Panel id="social-nav" title="SocialIcon + NavLink + AuthIconBadge 86:30">
          <div className="flex flex-wrap items-center gap-3">
            <AuthIconBadge kind="mail" />
            <AuthIconBadge kind="error" />
            <SocialIcon provider="google" tone={socialTone} />
            <SocialIcon provider="apple" tone={socialTone} />
            <SocialIcon provider="facebook" tone={socialTone} />
            <NavLink locale={locale} active href="#" />
            <NavLink
              locale={locale}
              label="Pricing"
              labelAr="الأسعار"
              href="#"
            />
          </div>
        </Panel>

        <Panel id="onboarding" title="Onboarding page 47:244">
          <OnboardingPage locale={locale} step={1} framed />
        </Panel>

        <Panel id="login-page" title="Login page 86:601">
          <div className="flex flex-col gap-3">
            <LoginPage locale={locale} mode="phone" framed />
            <LoginPage locale={locale} mode="otp" framed />
            <LoginPage locale={locale} mode="email" framed />
          </div>
        </Panel>

        <Panel id="login-web" title="LoginWeb page 86:808">
          <div className="overflow-hidden rounded-xl border border-border">
            <div className="h-[420px] origin-top-left scale-[0.48]">
              <LoginWebPage locale={locale} mode="phone" />
            </div>
          </div>
        </Panel>

        <Panel id="login-web-content" title="LoginWebContent 86:332">
          <AuthLayout locale={locale} variant="centered" className="min-h-0 py-0">
            <LoginWebContent locale={locale} mode="email" />
          </AuthLayout>
        </Panel>

        <Panel id="login-content" title="LoginContent 86:235">
          <div className="flex flex-col gap-3">
            <LoginContent locale={locale} mode="phone" header="wordmark" />
            <LoginContent locale={locale} mode="otp" header="wordmark" />
            <LoginContent locale={locale} mode="email" header="wordmark" />
            <LoginContent locale={locale} mode="error" header="badge" />
          </div>
        </Panel>

        <Panel id="auth-dialog" title="AuthDialog 86:68 Verification failed">
          <div className="mx-auto flex w-full max-w-[360px] flex-col items-center gap-4 rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
            <AuthIconBadge kind="error" size="lg" />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                {locale === "ar" ? "تعذر التحقق من الرمز" : "Verification failed"}
              </h3>
              <p className="text-sm text-text-secondary">
                {locale === "ar"
                  ? "الرمز غير صالح أو منتهي الصلاحية. حاول مرة أخرى."
                  : "The code entered is invalid or expired. Please try again."}
              </p>
            </div>
            <Button
              className="w-full bg-primary-main text-primary-contrast hover:bg-primary-darker"
              onClick={() => setAuthOpen(true)}
            >
              {locale === "ar" ? "إعادة المحاولة" : "Try again"}
            </Button>
          </div>
          <AuthDialog
            locale={locale}
            open={authOpen}
            onOpenChange={setAuthOpen}
          />
          <div className="mt-3">
            <OnboardingStepper locale={locale} activeStep={2} />
            <OnboardingContent locale={locale} step={2} className="mt-3" />
          </div>
        </Panel>
      </div>
    </div>
  );
}
