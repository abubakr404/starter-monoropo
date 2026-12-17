"use client";

import { useRouter } from "next/navigation";
import { EmptyState } from "@starter-monoropo/ui/molecules/empty-state";
import { PublicShell } from "@/components/public-shell";
import { publicCopy, t } from "@/lib/public-copy";
import { usePublicLocale } from "@/lib/public-locale";

export default function EmptyPage() {
  const router = useRouter();
  const [locale] = usePublicLocale();
  const copy = publicCopy.empty;

  return (
    <PublicShell center>
      <EmptyState
        illustration="no-data"
        title={t(locale, copy.title)}
        description={t(locale, copy.body)}
        actionLabel={t(locale, copy.cta)}
        onAction={() => router.push("/contact")}
        className="w-full max-w-md border-solid"
      />
    </PublicShell>
  );
}
