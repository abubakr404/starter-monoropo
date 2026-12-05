"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DirectionProvider, type UiDirection } from "../lib/direction";
import { HostSidebar, type HostSidebarProps } from "../organisms/host-sidebar";
import { AppBar, type AppBarProps } from "../organisms/app-bar";

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: UiDirection;
  locale?: "en" | "ar";
  sidebarProps?: HostSidebarProps;
  appBarProps?: AppBarProps;
  sidebar?: React.ReactNode;
  topBar?: React.ReactNode;
}

/**
 * Application chrome: HostSidebar + AppBar + main content (EN/AR × light/dark via tokens + dir).
 */
export function AppShell({
  direction = "ltr",
  locale,
  sidebarProps,
  appBarProps,
  sidebar,
  topBar,
  className,
  children,
  ...props
}: AppShellProps) {
  const resolvedLocale = locale ?? (direction === "rtl" ? "ar" : "en");

  return (
    <DirectionProvider direction={direction}>
      <div
        className={cn(
          "flex min-h-svh w-full bg-background text-foreground",
          className,
        )}
        {...props}
      >
        <div className="hidden md:block">
          {sidebar ?? (
            <HostSidebar
              locale={resolvedLocale}
              className="h-svh rounded-none border-y-0 border-s-0"
              {...sidebarProps}
            />
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          {topBar ?? <AppBar locale={resolvedLocale} {...appBarProps} />}
          <main className="flex-1 overflow-auto p-ui-6">{children}</main>
        </div>
      </div>
    </DirectionProvider>
  );
}
