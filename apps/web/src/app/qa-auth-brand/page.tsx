"use client";

/**
 * Auth + brand QA surface.
 * Query: ?theme=light|dark&locale=en|ar
 */
import * as React from "react";
import { LogoAppIcon } from "@starter-monoropo/ui/atoms/logo-app-icon";
import { LogoWordmark } from "@starter-monoropo/ui/atoms/logo-wordmark";
import { SocialIcon } from "@starter-monoropo/ui/atoms/social-icon";
import { NavLink } from "@starter-monoropo/ui/atoms/nav-link";
import { OnboardingStepper } from "@starter-monoropo/ui/organisms/onboarding-stepper";
import { OnboardingContent } from "@starter-monoropo/ui/templates/onboarding-content";
import { LoginContent } from "@starter-monoropo/ui/templates/login-content";
import { AuthDialog } from "@starter-monoropo/ui/templates/auth-dialog";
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

      <div className="mx-auto grid max-w-[1100px] gap-6 p-6 md:grid-cols-2">
        <Panel id="logo-wordmark" title="LogoWordmark EN/AR + LogoAppIcon">
          <div className="flex flex-wrap items-center gap-4">
            <LogoWordmark locale={locale} tone="onLight" />
            <div className="rounded-lg bg-primary-main px-3 py-2">
              <LogoWordmark locale={locale} tone="onDark" />
            </div>
            <LogoAppIcon tone="primary" size="md" />
          </div>
        </Panel>

        <Panel id="social-nav" title="SocialIcon + NavLink">
          <div className="flex flex-wrap items-center gap-3">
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

        <Panel id="onboarding" title="OnboardingStepper + OnboardingContent">
          <div className="flex flex-col items-start gap-4">
            <OnboardingStepper locale={locale} activeStep={2} />
            <OnboardingContent locale={locale} step={2} />
          </div>
        </Panel>

        <Panel id="login-content" title="LoginContent (signIn)">
          <LoginContent locale={locale} mode="signIn" />
        </Panel>

        <Panel id="auth-dialog" title="AuthDialog">
          <Button onClick={() => setAuthOpen(true)}>
            {locale === "ar" ? "فتح الحوار" : "Open dialog"}
          </Button>
          <AuthDialog
            locale={locale}
            open={authOpen}
            onOpenChange={setAuthOpen}
          />
          {/* Static preview chrome for screenshots when closed */}
          {!authOpen ? (
            <div className="mt-3 rounded-2xl border border-border bg-card p-5">
              <LoginContent
                locale={locale}
                mode="signIn"
                className="border-0 p-0 shadow-none"
              />
            </div>
          ) : null}
        </Panel>
      </div>
    </div>
  );
}
