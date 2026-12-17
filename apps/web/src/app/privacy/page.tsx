"use client";

import { PublicShell } from "@/components/public-shell";
import { publicCopy, t } from "@/lib/public-copy";
import { usePublicLocale } from "@/lib/public-locale";

export default function PrivacyPage() {
  const [locale] = usePublicLocale();
  const copy = publicCopy.privacy;

  return (
    <PublicShell>
      <header className="mb-8 space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          {t(locale, copy.title)}
        </h1>
        <p className="text-ui-sm text-text-secondary">{t(locale, copy.updated)}</p>
      </header>

      <div className="mb-8 grid gap-3 md:grid-cols-3">
        {copy.cards.map((card) => (
          <div
            key={card.title.en}
            className="rounded-[var(--ui-radius-lg,12px)] border border-border bg-card p-4"
          >
            <h2 className="text-ui-sm font-semibold text-foreground">
              {t(locale, card.title)}
            </h2>
            <p className="mt-2 text-ui-sm text-text-secondary">
              {t(locale, card.body)}
            </p>
          </div>
        ))}
      </div>

      <p className="mb-8 text-ui-base text-text-secondary">{t(locale, copy.summary)}</p>

      <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
        <nav
          aria-label={t(locale, copy.tocLabel)}
          className="h-fit rounded-[var(--ui-radius-lg,12px)] border border-border bg-card p-4 lg:sticky lg:top-6"
        >
          <p className="mb-3 text-ui-sm font-semibold text-foreground">
            {t(locale, copy.tocLabel)}
          </p>
          <ol className="space-y-2 text-ui-sm text-text-secondary">
            {copy.sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="hover:text-foreground hover:underline">
                  {index + 1}. {t(locale, section.title)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-8">
          {copy.sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-8">
              <h2 className="text-lg font-semibold text-foreground">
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
