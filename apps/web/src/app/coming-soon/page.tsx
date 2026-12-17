"use client";

import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { EmptyIllustration } from "@starter-monoropo/ui/assets/illustrations";
import { Button } from "@starter-monoropo/ui/atoms/button";
import { ComingSoonCountdown } from "@/components/coming-soon-countdown";
import { PublicShell } from "@/components/public-shell";
import { publicCopy, t } from "@/lib/public-copy";
import { usePublicLocale } from "@/lib/public-locale";

function ComingSoonContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [locale] = usePublicLocale();
  const frozen =
    searchParams.get("frozen") === "1" ||
    searchParams.get("demo") === "1";
  const copy = publicCopy.comingSoon;

  return (
    <PublicShell center>
      <div className="flex w-full max-w-xl flex-col items-center gap-5 text-center">
        <EmptyIllustration name="welcome" className="h-36 w-48" />
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          {t(locale, copy.title)}
        </h1>
        <p className="text-ui-base text-text-secondary">{t(locale, copy.body)}</p>
        <ComingSoonCountdown locale={locale} frozen={frozen} />
        <Button onClick={() => router.push("/")}>{t(locale, copy.cta)}</Button>
      </div>
    </PublicShell>
  );
}

export default function ComingSoonPage() {
  return (
    <React.Suspense
      fallback={
        <PublicShell center>
          <div className="h-40 w-full max-w-md animate-pulse rounded-lg bg-background-neutral" />
        </PublicShell>
      }
    >
      <ComingSoonContent />
    </React.Suspense>
  );
}
