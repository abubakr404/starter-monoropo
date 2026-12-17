"use client";

import { useRouter } from "next/navigation";
import { EmptyState } from "@starter-monoropo/ui/molecules/empty-state";
import { PublicShell } from "@/components/public-shell";
import { publicCopy, t } from "@/lib/public-copy";
import { usePublicLocale } from "@/lib/public-locale";

export default function NotFoundPage() {
  const router = useRouter();
  const [locale] = usePublicLocale();
  const copy = publicCopy.status404;

  return (
    <PublicShell center>
      <EmptyState
        illustration="error"
        title={t(locale, copy.title)}
        description={t(locale, copy.body)}
        actionLabel={t(locale, copy.cta)}
        onAction={() => router.push("/")}
        className="w-full max-w-md border-solid"
      />
    </PublicShell>
  );
}
