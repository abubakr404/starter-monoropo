"use client";

/**
 * WebFooter / Footer atoms QA — Full/Simple × locale × theme.
 * Query: ?theme=light|dark&locale=en|ar&variant=full|simple
 */
import * as React from "react";
import { Footer } from "@starter-monoropo/ui/organisms/footer";
import { FooterColumn } from "@starter-monoropo/ui/atoms/footer-column";
import { FooterCta } from "@starter-monoropo/ui/atoms/footer-cta";
import { FooterLegalBar } from "@starter-monoropo/ui/atoms/footer-legal-bar";

type Mode = {
  theme: "light" | "dark";
  locale: "en" | "ar";
  variant: "full" | "simple";
};

function readMode(): Mode {
  if (typeof window === "undefined") {
    return { theme: "light", locale: "en", variant: "full" };
  }
  const sp = new URLSearchParams(window.location.search);
  return {
    theme: sp.get("theme") === "dark" ? "dark" : "light",
    locale: sp.get("locale") === "ar" ? "ar" : "en",
    variant: sp.get("variant") === "simple" ? "simple" : "full",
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

export default function QaFooterPage() {
  const { theme, locale, variant } = useModeFromQuery();

  return (
    <div
      data-qa-root
      data-theme={theme}
      data-locale={locale}
      data-variant={variant}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="min-h-svh bg-background text-foreground"
    >
      <header className="border-b border-border bg-card px-6 py-3 text-sm">
        QA Footer · theme={theme} · locale={locale} · variant={variant}
      </header>

      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 p-6">
        <section data-qa="web-footer" className="overflow-hidden rounded-xl border border-border shadow-sm">
          <h2 className="border-b border-border px-4 py-2 text-sm font-semibold text-text-secondary">
            WebFooter / Footer ({variant})
          </h2>
          <Footer variant={variant} locale={locale} theme={theme} />
        </section>

        <section data-qa="footer-atoms" className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border p-4">
            <p className="mb-3 text-xs font-medium text-text-secondary">FooterColumn</p>
            <FooterColumn
              title={locale === "ar" ? "المنتج" : "Product"}
              links={
                locale === "ar"
                  ? [
                      { href: "#", label: "المزايا" },
                      { href: "#", label: "الأسعار" },
                    ]
                  : [
                      { href: "#", label: "Features" },
                      { href: "#", label: "Pricing" },
                    ]
              }
            />
          </div>
          <div className="rounded-xl border border-border p-4">
            <p className="mb-3 text-xs font-medium text-text-secondary">FooterCTA banner</p>
            <FooterCta variant="banner" locale={locale} />
          </div>
          <div className="rounded-xl border border-border p-4 md:col-span-2">
            <p className="mb-3 text-xs font-medium text-text-secondary">FooterLegalBar</p>
            <FooterLegalBar locale={locale} theme={theme} />
          </div>
        </section>
      </div>
    </div>
  );
}
