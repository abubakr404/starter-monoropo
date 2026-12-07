"use client";

/**
 * ApexCharts gap variants QA — reference types Chart.js cannot cover cleanly.
 * Query: ?theme=light|dark&locale=en|ar
 */
import * as React from "react";
import { ChartApexGapsSlot } from "@starter-monoropo/ui/organisms/chart-apex-variants";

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

export default function QaChartsApexPage() {
  const mode = useModeFromQuery();
  return (
    <main className="min-h-screen bg-background p-6 text-foreground">
      <header className="mb-6 space-y-1">
        <h1 className="text-xl font-semibold">
          {mode.locale === "ar" ? "رسوم Apex — فجوات الأنواع" : "Apex charts — type gaps"}
        </h1>
        <p className="text-sm text-muted-foreground">
          theme={mode.theme} · locale={mode.locale} · Figma 294:338
        </p>
      </header>
      <div data-qa="chart-apex-gaps">
        <ChartApexGapsSlot locale={mode.locale} />
      </div>
    </main>
  );
}
