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
      <div className="flex w-full max-w-xl flex-col items-center gap-4 px-1 text-center sm:gap-5">
        <EmptyIllustration
          name="welcome"
          className="h-28 w-36 sm:h-36 sm:w-48"
        />
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t(locale, copy.title)}
        </h1>
        <p className="text-ui-sm text-text-secondary sm:text-ui-base">
          {t(locale, copy.body)}
        </p>
        <ComingSoonCountdown locale={locale} frozen={frozen} />
        <Button
          className="h-11 w-full max-w-xs sm:h-10 sm:w-auto"
          onClick={() => router.push("/")}
        >
          {t(locale, copy.cta)}
        </Button>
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
