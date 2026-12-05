"use client";

/**
 * Domain cards QA surface.
 * Query: ?theme=light|dark&locale=en|ar
 */
import * as React from "react";
import { RatingsSummary } from "@starter-monoropo/ui/organisms/ratings-summary";
import { ListingCard } from "@starter-monoropo/ui/organisms/listing-card";
import { BookingCard } from "@starter-monoropo/ui/organisms/booking-card";
import { ReviewCard } from "@starter-monoropo/ui/organisms/review-card";
import { PromoCard } from "@starter-monoropo/ui/organisms/promo-card";
import { HostCard } from "@starter-monoropo/ui/organisms/host-card";
import { WalletCard } from "@starter-monoropo/ui/organisms/wallet-card";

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

export default function QaDomainPage() {
  const { theme, locale } = useModeFromQuery();
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <div
      data-qa-root
      data-theme={theme}
      data-locale={locale}
      dir={direction}
      className="min-h-svh bg-background text-foreground"
    >
      <header className="border-b border-border bg-card px-6 py-3 text-sm">
        QA Domain cards · theme={theme} · locale={locale}
      </header>

      <div className="mx-auto grid max-w-[1100px] gap-6 p-6 md:grid-cols-2">
        <Panel id="ratings-summary" title="RatingsSummary (54:309)">
          <RatingsSummary locale={locale} />
        </Panel>
        <Panel id="listing-card" title="ListingCard (80:49)">
          <div className="flex flex-wrap gap-3">
            <ListingCard locale={locale} layout="vertical" />
            <ListingCard locale={locale} layout="horizontal" />
            <ListingCard locale={locale} layout="compact" />
          </div>
        </Panel>
        <Panel id="booking-card" title="BookingCard (46:6)">
          <div className="flex flex-col gap-3">
            <BookingCard locale={locale} status="confirmed" />
            <BookingCard locale={locale} status="pending" />
            <BookingCard locale={locale} status="cancelled" />
          </div>
        </Panel>
        <Panel id="review-card" title="ReviewCard (80:149)">
          <ReviewCard locale={locale} />
        </Panel>
        <Panel id="promo-card" title="PromoCard (80:177)">
          <div className="flex flex-col gap-3">
            <PromoCard locale={locale} />
            <PromoCard locale={locale} selected />
          </div>
        </Panel>
        <Panel id="host-card" title="HostCard (80:211)">
          <HostCard locale={locale} />
        </Panel>
        <Panel id="wallet-card" title="WalletCard (80:225)">
          <WalletCard locale={locale} />
        </Panel>
      </div>
    </div>
  );
}
