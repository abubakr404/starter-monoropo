"use client";

/**
 * Mega Menu QA surface.
 * Query: ?theme=light|dark&locale=en|ar
 */
import * as React from "react";
import { MegaMenuPatternsSlot } from "@starter-monoropo/ui/organisms/mega-menu-patterns";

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

export default function QaMegaMenuPage() {
  const mode = useModeFromQuery();
  const direction = mode.locale === "ar" ? "rtl" : "ltr";
  return (
    <main
      dir={direction}
      className="min-h-screen overflow-x-clip bg-background p-6 text-foreground"
    >
      <header className="mb-6 space-y-1">
        <h1 className="text-xl font-semibold">
          {mode.locale === "ar"
            ? "قائمة عملاقة — أفقي / عمودي / درج / طي هرمي"
            : "Mega menu — horizontal / vertical / drawer / collapse"}
        </h1>
        <p className="text-sm text-muted-foreground">
          theme={mode.theme} · locale={mode.locale} · Figma 324:807
        </p>
      </header>
      <div data-qa="mega-menu-patterns">
        <MegaMenuPatternsSlot locale={mode.locale} />
      </div>
    </main>
  );
}
