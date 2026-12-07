"use client";

/**
 * TipTap + Markdown QA surface.
 * Query: ?theme=light|dark&locale=en|ar
 */
import * as React from "react";
import { RichTextPatternsSlot } from "@starter-monoropo/ui/organisms/rich-text-patterns";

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

export default function QaRichTextPage() {
  const mode = useModeFromQuery();
  return (
    <main className="min-h-screen bg-background p-6 text-foreground">
      <header className="mb-6 space-y-1">
        <h1 className="text-xl font-semibold">
          {mode.locale === "ar"
            ? "نص غني — TipTap + Markdown"
            : "Rich text — TipTap + Markdown"}
        </h1>
        <p className="text-sm text-muted-foreground">
          theme={mode.theme} · locale={mode.locale} · Figma 298:343
        </p>
      </header>
      <div data-qa="rich-text-patterns">
        <RichTextPatternsSlot locale={mode.locale} />
      </div>
    </main>
  );
}
