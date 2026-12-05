"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { DirectionProvider, type UiDirection } from "../lib/direction";
import { StatusBar, type StatusBarTone } from "../atoms/status-bar";
import { AppBar, type AppBarProps } from "../organisms/app-bar";
import {
  AppTabBar,
  DEFAULT_APP_TABS,
  type AppTabBarItem,
} from "../organisms/app-tab-bar";

export type AppShellTab = AppTabBarItem;

const DEFAULT_TABS = DEFAULT_APP_TABS;

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: UiDirection;
  locale?: "en" | "ar";
  tabs?: AppShellTab[];
  activeTab?: string;
  onTabChange?: (id: string) => void;
  appBarProps?: AppBarProps;
  topBar?: React.ReactNode;
  /**
   * Optional demo frame width (Figma sample ≈ 390).
   * Product / small-web mode omits this so the shell is **full viewport width**.
   */
  maxWidth?: number;
  /** Hide bottom tab bar (e.g. nested gallery content). */
  hideTabs?: boolean;
  /**
   * Phone StatusBar **spacer** (safe-area band). Defaults to on when framed
   * (`maxWidth` set), off for full-bleed product shells (real OS chrome +
   * `env(safe-area-inset-top)` when spacer is hidden).
   */
  showStatusBar?: boolean;
  statusBarTone?: StatusBarTone;
}

/**
 * Figma AppShell `47:2`: optional StatusBar spacer + AppBar + content + AppTabBar.
 * Full-bleed by default (phone-first); pass `maxWidth` only for framed demos.
 */
export function AppShell({
  direction = "ltr",
  locale,
  tabs = DEFAULT_TABS,
  activeTab: activeTabProp,
  onTabChange,
  appBarProps,
  topBar,
  maxWidth,
  hideTabs = false,
  showStatusBar,
  statusBarTone = "light",
  className,
  style,
  children,
  ...props
}: AppShellProps) {
  const resolvedLocale = locale ?? (direction === "rtl" ? "ar" : "en");
  const [active, setActive] = React.useState(
    activeTabProp ?? tabs[0]?.id ?? "home",
  );
  React.useEffect(() => {
    if (activeTabProp) setActive(activeTabProp);
  }, [activeTabProp]);

  const framed = typeof maxWidth === "number";
  const statusVisible = showStatusBar ?? framed;

  return (
    <DirectionProvider direction={direction}>
      <div
        data-shell="app"
        className={cn(
          "flex h-dvh min-h-0 w-full flex-col bg-background text-foreground",
          !statusVisible && "pt-[env(safe-area-inset-top)]",
          framed && "mx-auto min-h-[640px] shadow-ui-md",
          className,
        )}
        style={
          framed
            ? { maxWidth, width: "100%", ...(style as React.CSSProperties) }
            : style
        }
        {...props}
      >
        {statusVisible ? <StatusBar tone={statusBarTone} /> : null}
        {topBar ?? (
          <AppBar
            locale={resolvedLocale}
            title={appBarProps?.title ?? "Home"}
            titleAr={appBarProps?.titleAr ?? "الرئيسية"}
            {...appBarProps}
          />
        )}
        <main className="min-h-0 flex-1 overflow-auto overscroll-contain px-4 py-3">
          {children}
        </main>
        {!hideTabs ? (
          <AppTabBar
            locale={resolvedLocale}
            tabs={tabs}
            activeTab={active}
            onTabChange={(id) => {
              setActive(id);
              onTabChange?.(id);
            }}
          />
        ) : null}
      </div>
    </DirectionProvider>
  );
}

export type { PhosphorIcon };
