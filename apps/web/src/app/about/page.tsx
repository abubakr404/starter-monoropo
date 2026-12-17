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
      <header className="mb-8 space-y-3 text-center md:text-start">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          {t(locale, copy.title)}
        </h1>
        <p className="mx-auto max-w-2xl text-ui-base text-text-secondary md:mx-0">
          {t(locale, copy.intro)}
        </p>
      </header>

      <section className="mb-10 grid items-center gap-6 rounded-[var(--ui-radius-lg,12px)] border border-border bg-card p-6 md:grid-cols-[1fr_auto] md:p-8">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">
            {t(locale, copy.heroTitle)}
          </h2>
          <p className="text-ui-sm leading-relaxed text-text-secondary">
            {t(locale, copy.heroBody)}
          </p>
        </div>
        <EmptyIllustration name="onboarding" className="mx-auto h-40 w-52" />
      </section>

      <section className="mb-10 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">
          {t(locale, copy.howTitle)}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {copy.blocks.map((block) => (
            <PolicyBlock
              key={block.title.en}
              title={t(locale, block.title)}
              description={t(locale, block.body)}
            />
          ))}
        </div>
      </section>

      <section className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">
            {t(locale, copy.shellTitle)}
          </h2>
          <p className="text-ui-sm leading-relaxed text-text-secondary">
            {t(locale, copy.shellBody)}
          </p>
        </div>
        <EmptyIllustration name="welcome" className="mx-auto h-40 w-52" />
      </section>
    </PublicShell>
  );
}
