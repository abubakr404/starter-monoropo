"use client";

/**
 * Temporary G10 evidence-capture surface for batches 2–3.
 * Not a product route — used only for visual QA screenshots.
 */
import * as React from "react";
import { House, Plus, Search } from "@starter-monoropo/ui/icons";
import { Calendar } from "@starter-monoropo/ui/atoms/calendar";
import { Chip } from "@starter-monoropo/ui/atoms/chip";
import { IconMark } from "@starter-monoropo/ui/atoms/icon-mark";
import { IconTitle } from "@starter-monoropo/ui/atoms/icon-title";
import { ButtonIcon } from "@starter-monoropo/ui/atoms/button-icon";
import { PhoneField } from "@starter-monoropo/ui/molecules/phone-field";
import { EmptyState } from "@starter-monoropo/ui/molecules/empty-state";
import { HostSidebar } from "@starter-monoropo/ui/organisms/host-sidebar";
import { AppBar } from "@starter-monoropo/ui/organisms/app-bar";
import { AppShell } from "@starter-monoropo/ui/templates/app-shell";
import { WebShell } from "@starter-monoropo/ui/templates/web-shell";
type DateRange = { from: Date | undefined; to?: Date };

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
  const [mode, setMode] = React.useState<Mode>(readMode);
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

export default function QaBatch23Page() {
  const { theme, locale } = useModeFromQuery();
  const direction = locale === "ar" ? "rtl" : "ltr";
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 10, 15),
    to: new Date(2026, 10, 19),
  });

  return (
    <div
      data-qa-root
      data-theme={theme}
      data-locale={locale}
      dir={direction}
      className="min-h-svh bg-background text-foreground"
    >
      <header className="border-b border-border bg-card px-6 py-3 text-sm">
        QA Batch 2+3 · theme={theme} · locale={locale}
      </header>

      <div className="mx-auto grid max-w-[1400px] gap-8 p-6">
        <Panel id="calendar" title="Calendar range (76:455)">
          <div className="inline-block" data-qa="calendar-inner">
            <Calendar
              mode="range"
              selected={range}
              onSelect={setRange}
              defaultMonth={new Date(2026, 10, 1)}
              numberOfMonths={1}
              dir={direction}
            />
          </div>
        </Panel>

        <Panel id="phone" title="PhoneField + flags (75:284)">
          <div className="grid max-w-xl gap-4 md:grid-cols-2" data-qa="phone-inner">
            <PhoneField
              label={locale === "ar" ? "رقم الجوال" : "Phone"}
              country="SA"
              placeholder="5xxxxxxx"
              defaultValue="512345678"
            />
            <PhoneField
              label={locale === "ar" ? "تركيز" : "Focus"}
              country="AE"
              defaultValue="501234567"
              autoFocus
            />
            <PhoneField
              label={locale === "ar" ? "خطأ" : "Error"}
              country="SA"
              defaultValue="12"
              error={locale === "ar" ? "رقم غير صالح" : "Invalid number"}
            />
            <PhoneField
              label={locale === "ar" ? "معطّل" : "Disabled"}
              country="EG"
              defaultValue="1001234567"
              disabled
            />
          </div>
        </Panel>

        <Panel id="icon-atoms" title="IconTitle / IconMark / ButtonIcon">
          <div className="flex flex-wrap items-start gap-10" data-qa="icon-atoms-inner">
            <IconTitle
              icon={House}
              title={locale === "ar" ? "العنوان" : "Icon title"}
              description={
                locale === "ar"
                  ? "وصف قصير تحت العنوان"
                  : "Short supporting description"
              }
              tone="subtle"
              orientation="vertical"
            />
            <IconTitle
              icon={House}
              title={locale === "ar" ? "أفقي" : "Horizontal"}
              description={locale === "ar" ? "بجانب العلامة" : "Beside the mark"}
              tone="primary"
              orientation="horizontal"
              align="start"
            />
            <div className="flex flex-col gap-3">
              <div className="flex gap-2">
                <IconMark icon={House} tone="primary" />
                <IconMark icon={House} tone="subtle" />
                <IconMark icon={House} tone="soft" />
                <IconMark icon={House} tone="muted" />
                <IconMark icon={House} tone="contrast" />
              </div>
              <div className="flex flex-wrap gap-2">
                <ButtonIcon icon={Plus} label="Leading" tone="primary" iconPosition="leading" />
                <ButtonIcon icon={Plus} label="Trailing" tone="primary" iconPosition="trailing" />
                <ButtonIcon icon={Search} label="Soft" tone="soft" />
                <ButtonIcon icon={Search} label="Outline" tone="outline" />
                <ButtonIcon icon={Plus} aria-label="Add only" tone="solid" />
              </div>
            </div>
          </div>
        </Panel>

        <Panel id="chip" title="Chip tones (31:114)">
          <div className="flex flex-wrap gap-2" data-qa="chip-inner">
            {(
              [
                "neutral",
                "primary",
                "secondary",
                "success",
                "warning",
                "destructive",
                "info",
              ] as const
            ).map((tone) => (
              <Chip key={tone} tone={tone}>
                {tone}
              </Chip>
            ))}
            <Chip tone="primary" selected>
              selected
            </Chip>
          </div>
        </Panel>

        <Panel id="empty" title="EmptyState + SVGs (139:974)">
          <div className="grid gap-4 md:grid-cols-2" data-qa="empty-inner">
            <EmptyState
              illustration="no-data"
              title={locale === "ar" ? "لا بيانات" : "No data yet"}
              description={
                locale === "ar"
                  ? "أضف عنصراً للبدء"
                  : "Add an item to get started"
              }
              actionLabel={locale === "ar" ? "إضافة" : "Add item"}
              onAction={() => undefined}
            />
            <EmptyState
              illustration="empty-files"
              title={locale === "ar" ? "لا ملفات" : "No files yet"}
              description={
                locale === "ar" ? "ارفع أول ملف" : "Upload your first file"
              }
            />
          </div>
        </Panel>

        <Panel id="host-sidebar" title="HostSidebar (52:9)">
          <div className="inline-block" data-qa="host-sidebar-inner">
            <HostSidebar locale={locale} />
          </div>
        </Panel>

        <Panel id="app-bar" title="AppBar (52:90)">
          <div className="max-w-md overflow-hidden rounded-lg border" data-qa="app-bar-inner">
            <AppBar locale={locale} />
          </div>
        </Panel>

        <Panel id="app-shell" title="AppShell (47:2) · glass nav">
          <div
            className="overflow-hidden rounded-lg border border-border bg-background-neutral p-4"
            data-qa="app-shell-inner"
          >
            <AppShell
              direction={direction}
              locale={locale}
              navVariant="glass"
              maxWidth={390}
              className="mx-auto h-[420px] min-h-[420px] overflow-hidden rounded-2xl border border-border shadow-none"
            >
              <div
                className="min-h-[240px] rounded-xl bg-cover bg-center p-3"
                style={{
                  backgroundImage:
                    "linear-gradient(160deg, hsl(var(--ui-primary-100) / 0.65), hsl(var(--ui-info-100) / 0.45)), url(https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=60)",
                }}
              >
                <p className="rounded-lg bg-background-paper/70 px-3 py-2 text-ui-sm text-text-secondary backdrop-blur-sm">
                  {locale === "ar"
                    ? "محتوى التطبيق خلف الشريط الزجاجي"
                    : "App content behind glass nav"}
                </p>
              </div>
            </AppShell>
          </div>
        </Panel>

        <Panel id="web-shell" title="WebShell (47:46)">
          <div
            className="overflow-hidden rounded-lg border border-border"
            style={{ height: 420 }}
            data-qa="web-shell-inner"
          >
            <WebShell
              direction={direction}
              locale={locale}
              className="min-h-0 h-full"
            >
              <div className="px-6 py-10 text-ui-sm text-text-secondary">
                {locale === "ar" ? "محتوى تسويقي" : "Marketing content"}
              </div>
            </WebShell>
          </div>
        </Panel>
      </div>
    </div>
  );
}
