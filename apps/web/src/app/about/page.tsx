"use client";

import { EmptyIllustration } from "@starter-monoropo/ui/assets/illustrations";
import { PolicyBlock } from "@starter-monoropo/ui/molecules/policy-block";
import { PublicShell } from "@/components/public-shell";
import { publicCopy, t } from "@/lib/public-copy";
import { usePublicLocale } from "@/lib/public-locale";

export default function AboutPage() {
  const [locale] = usePublicLocale();
  const copy = publicCopy.about;

  return (
    <PublicShell>
      <header className="mb-6 space-y-3 text-center sm:mb-8 md:text-start">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t(locale, copy.title)}
        </h1>
        <p className="mx-auto max-w-2xl text-ui-sm text-text-secondary sm:text-ui-base md:mx-0">
          {t(locale, copy.intro)}
        </p>
      </header>

      <section className="mb-8 grid min-w-0 items-center gap-5 rounded-[var(--ui-radius-lg,12px)] border border-border bg-card p-4 sm:mb-10 sm:gap-6 sm:p-6 md:grid-cols-[1fr_auto] md:p-8">
        <div className="min-w-0 space-y-3">
          <h2 className="text-lg font-semibold text-foreground sm:text-xl">
            {t(locale, copy.heroTitle)}
          </h2>
          <p className="text-ui-sm leading-relaxed text-text-secondary">
            {t(locale, copy.heroBody)}
          </p>
        </div>
        <EmptyIllustration
          name="onboarding"
          className="mx-auto h-32 w-40 sm:h-40 sm:w-52"
        />
      </section>

      <section className="mb-8 space-y-4 sm:mb-10">
        <h2 className="text-lg font-semibold text-foreground sm:text-xl">
          {t(locale, copy.howTitle)}
        </h2>
        <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
          {copy.blocks.map((block) => (
            <PolicyBlock
              key={block.title.en}
              title={t(locale, block.title)}
              description={t(locale, block.body)}
            />
          ))}
        </div>
      </section>

      <section className="grid min-w-0 items-center gap-5 sm:gap-6 md:grid-cols-[1fr_auto]">
        <div className="min-w-0 space-y-3">
          <h2 className="text-lg font-semibold text-foreground sm:text-xl">
            {t(locale, copy.shellTitle)}
          </h2>
          <p className="text-ui-sm leading-relaxed text-text-secondary">
            {t(locale, copy.shellBody)}
          </p>
        </div>
        <EmptyIllustration
          name="welcome"
          className="mx-auto h-32 w-40 sm:h-40 sm:w-52"
        />
      </section>
    </PublicShell>
  );
}
