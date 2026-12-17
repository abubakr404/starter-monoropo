"use client";

import { PublicShell } from "@/components/public-shell";
import { publicCopy, t } from "@/lib/public-copy";
import { usePublicLocale } from "@/lib/public-locale";

export default function TermsPage() {
  const [locale] = usePublicLocale();
  const copy = publicCopy.terms;

  return (
    <PublicShell>
      <header className="mb-6 space-y-2 sm:mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t(locale, copy.title)}
        </h1>
        <p className="text-ui-sm text-text-secondary">{t(locale, copy.updated)}</p>
      </header>

      <p className="mb-6 max-w-3xl text-ui-sm text-text-secondary sm:mb-8 sm:text-ui-base">
        {t(locale, copy.intro)}
      </p>

      <div className="grid min-w-0 gap-6 sm:gap-10 lg:grid-cols-[220px_1fr]">
        <nav
          aria-label={t(locale, copy.tocLabel)}
          className="h-fit rounded-[var(--ui-radius-lg,12px)] border border-border bg-card p-4 lg:sticky lg:top-6"
        >
          <p className="mb-3 text-ui-sm font-semibold text-foreground">
            {t(locale, copy.tocLabel)}
          </p>
          <ol className="flex flex-wrap gap-x-4 gap-y-2 text-ui-sm text-text-secondary lg:block lg:space-y-2 lg:gap-0">
            {copy.sections.map((section, index) => (
              <li key={section.id} className="lg:block">
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-9 items-center hover:text-foreground hover:underline lg:min-h-0"
                >
                  {index + 1}. {t(locale, section.title)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-6 sm:space-y-8">
          {copy.sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-8">
              <h2 className="text-base font-semibold text-foreground sm:text-lg">
                {index + 1}. {t(locale, section.title)}
              </h2>
              <p className="mt-2 text-ui-sm leading-relaxed text-text-secondary">
                {t(locale, section.body)}
              </p>
            </section>
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
