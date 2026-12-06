"use client";

/**
 * Settings page gallery / demo.
 * Query: ?theme=light|dark&locale=en|ar&variant=tour|account&tab=general|notifications|…
 */
import * as React from "react";
import { SettingsPage } from "@starter-monoropo/ui/templates/settings-page";
import { SettingsContent } from "@starter-monoropo/ui/templates/settings-content";
import { SettingsSlot } from "@starter-monoropo/ui/organisms/settings-slot";
import { SettingsSection } from "@starter-monoropo/ui/molecules/settings-section";
import type { SettingsPageVariant } from "@starter-monoropo/ui/templates/settings-page";

type Mode = {
  theme: "light" | "dark";
  locale: "en" | "ar";
  variant: SettingsPageVariant;
  tab: string;
};

function readMode(): Mode {
  if (typeof window === "undefined") {
    return {
      theme: "light",
      locale: "en",
      variant: "tour",
      tab: "general",
    };
  }
  const sp = new URLSearchParams(window.location.search);
  const variant =
    sp.get("variant") === "account" ? "account" : ("tour" as const);
  return {
    theme: sp.get("theme") === "dark" ? "dark" : "light",
    locale: sp.get("locale") === "ar" ? "ar" : "en",
    variant,
    tab: sp.get("tab") || (variant === "account" ? "general" : "hosting"),
  };
}

function applyDocumentMode(mode: Mode) {
  document.documentElement.classList.toggle("dark", mode.theme === "dark");
  document.documentElement.lang = mode.locale;
  document.documentElement.dir = mode.locale === "ar" ? "rtl" : "ltr";
}

function useModeFromQuery(): [Mode, (patch: Partial<Mode>) => void] {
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

  const patchMode = React.useCallback((patch: Partial<Mode>) => {
    setMode((prev) => {
      const next = { ...prev, ...patch };
      applyDocumentMode(next);
      const sp = new URLSearchParams(window.location.search);
      sp.set("theme", next.theme);
      sp.set("locale", next.locale);
      sp.set("variant", next.variant);
      sp.set("tab", next.tab);
      window.history.replaceState(null, "", `?${sp.toString()}`);
      return next;
    });
  }, []);

  return [mode, patchMode];
}

export default function QaSettingsPage() {
  const [mode, patchMode] = useModeFromQuery();
  const { theme, locale, variant, tab } = mode;
  const [push, setPush] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <div
      data-qa-root
      data-qa="settings-page"
      data-theme={theme}
      data-locale={locale}
      data-variant={variant}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="min-h-svh bg-background text-foreground"
    >
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-border bg-card/95 px-4 py-3 text-sm backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <span className="font-semibold">
          {locale === "ar" ? "معرض الإعدادات" : "Settings gallery"}
        </span>
        <span className="text-text-secondary">
          theme={theme} · locale={locale} · variant={variant}
        </span>
        <div className="ms-auto flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-md border border-border px-2.5 py-1 text-xs font-medium hover:bg-background-neutral"
            onClick={() =>
              patchMode({ theme: theme === "dark" ? "light" : "dark" })
            }
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <button
            type="button"
            className="rounded-md border border-border px-2.5 py-1 text-xs font-medium hover:bg-background-neutral"
            onClick={() =>
              patchMode({ locale: locale === "ar" ? "en" : "ar" })
            }
          >
            {locale === "ar" ? "EN" : "AR"}
          </button>
          <button
            type="button"
            className="rounded-md border border-border px-2.5 py-1 text-xs font-medium hover:bg-background-neutral"
            onClick={() =>
              patchMode({
                variant: variant === "tour" ? "account" : "tour",
                tab: variant === "tour" ? "general" : "hosting",
              })
            }
          >
            {variant === "tour" ? "Account" : "Tour"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 p-4 sm:p-6">
        <SettingsPage
          locale={locale}
          variant={variant}
          title={variant === "tour" ? "Host Settings" : "Account"}
          titleAr={variant === "tour" ? "إعدادات المضيف" : "الحساب"}
          description={
            variant === "tour"
              ? "Properties, profits, and preferences"
              : "Manage your account preferences"
          }
          descriptionAr={
            variant === "tour"
              ? "العقارات والأرباح والتفضيلات"
              : "إدارة تفضيلات حسابك"
          }
          activeNavId={tab}
          onNavSelect={(id) => patchMode({ tab: id })}
          activeTabId={tab}
          onTabSelect={(id) => patchMode({ tab: id })}
          darkMode={darkMode}
          onDarkModeChange={setDarkMode}
          onSave={() => undefined}
        />

        <SettingsSection
          locale={locale}
          title="SettingListItem slot"
          titleAr="فتحة عناصر القائمة"
          description="Existing molecule grid · Figma 139:972"
          descriptionAr="شبكة الجزيئات الحالية · فيجما 139:972"
          bordered
        >
          <SettingsSlot
            enChecked={push}
            onEnCheckedChange={setPush}
            arChecked={!push}
            onArCheckedChange={(v) => setPush(!v)}
          />
        </SettingsSection>

        <SettingsSection
          locale={locale}
          title="SettingsContent stack"
          titleAr="مكدس المحتوى"
          bordered={false}
        >
          <SettingsContent
            locale={locale}
            pushEnabled={push}
            onPushEnabledChange={setPush}
            className="mx-0 max-w-none rounded-xl border border-border bg-card p-4 shadow-sm sm:max-w-sm"
          />
        </SettingsSection>
      </main>
    </div>
  );
}
