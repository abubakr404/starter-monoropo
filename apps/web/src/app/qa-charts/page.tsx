"use client";

/**
 * Charts QA / demo surface for Figma section 41:318 (Chart.js).
 * Query: ?theme=light|dark&locale=en|ar
 */
import * as React from "react";
import {
  ChartBar,
  chartBarDemoItems,
} from "@starter-monoropo/ui/organisms/chart-bar";
import {
  ChartColumn,
  chartColumnDemoData,
} from "@starter-monoropo/ui/organisms/chart-column";
import {
  ChartLine,
  chartLineDemoData,
} from "@starter-monoropo/ui/organisms/chart-line";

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
      className="rounded-xl border border-border bg-background-paper p-6 shadow-sm"
    >
      <h2 className="mb-4 text-sm font-semibold tracking-wide text-text-secondary">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function QaChartsPage() {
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
        QA Charts · theme={theme} · locale={locale} · lib=chart.js
      </header>

      <div className="mx-auto grid max-w-[1100px] gap-8 p-6 md:grid-cols-2">
        <Panel id="chart-column" title="ChartColumn (40:152) · Chart.js bar">
          <div data-qa="chart-column-inner" className="inline-block">
            <ChartColumn
              locale={locale}
              data={chartColumnDemoData}
              interactive={false}
            />
          </div>
        </Panel>

        <Panel
          id="chart-bar"
          title="ChartBar (40:187) · label above track"
        >
          <div data-qa="chart-bar-inner" className="inline-block">
            <ChartBar
              locale={locale}
              items={chartBarDemoItems}
              max={288}
              interactive={false}
            />
          </div>
        </Panel>

        <Panel id="chart-line" title="ChartLine (optional) · Chart.js line">
          <div data-qa="chart-line-inner" className="inline-block">
            <ChartLine
              locale={locale}
              data={chartLineDemoData}
              interactive={false}
            />
          </div>
        </Panel>
      </div>
    </div>
  );
}
