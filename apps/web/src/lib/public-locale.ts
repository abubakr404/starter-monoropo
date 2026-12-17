"use client";

import * as React from "react";

export type PublicLocale = "en" | "ar";

export function readDocumentLocale(): PublicLocale {
  if (typeof document === "undefined") return "en";
  return document.documentElement.lang === "ar" ? "ar" : "en";
}

export function applyDocumentLocale(locale: PublicLocale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
}

function localeFromWindow(fallback: PublicLocale): PublicLocale {
  if (typeof window === "undefined") return fallback;
  const fromQuery = new URLSearchParams(window.location.search).get("locale");
  if (fromQuery === "ar" || fromQuery === "en") return fromQuery;
  return readDocumentLocale();
}

/** Sync React state with `document.documentElement.lang` (WebTopNav globe). */
export function usePublicLocale(
  initial: PublicLocale = "en",
): [PublicLocale, (next: PublicLocale) => void] {
  const [locale, setLocale] = React.useState<PublicLocale>(() =>
    localeFromWindow(initial),
  );

  React.useLayoutEffect(() => {
    const next = localeFromWindow(initial);
    applyDocumentLocale(next);
    setLocale(next);

    const obs = new MutationObserver(() => {
      setLocale(readDocumentLocale());
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    return () => obs.disconnect();
  }, []);

  const set = React.useCallback((next: PublicLocale) => {
    applyDocumentLocale(next);
    setLocale(next);
  }, []);

  return [locale, set];
}
