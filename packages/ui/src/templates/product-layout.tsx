"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import {
  useShellVariant,
  SHELL_WEB_MIN_PX,
  type ShellVariant,
  type UseShellVariantOptions,
} from "../lib/use-shell-variant";
import { AppShell, type AppShellProps } from "./app-shell";
import { WebShell, type WebShellProps } from "./web-shell";

export type ProductLayoutProps = {
  children: React.ReactNode;
  /** `auto` → AppShell below md, desktop shell at/above. */
  variant?: UseShellVariantOptions["variant"];
  breakpoint?: number;
  width?: number | null;
  appShell?: Omit<AppShellProps, "children">;
  webShell?: Omit<WebShellProps, "children">;
  /** Optional desktop sidebar (e.g. HostSidebar / gallery nav). */
  sidebar?: React.ReactNode;
  /**
   * Optional workspace header under WebShell Layout=Dashboard
   * (Figma DashboardHeader `85:137`).
   */
  dashboardHeader?: React.ReactNode;
  className?: string;
};

/**
 * Product chrome: small viewports → full-bleed AppShell (phone UX);
 * ≥md → WebShell (optional sidebar + main). Pass `webShell.layout="dashboard"`
 * to match Figma WebShell Layout=Dashboard.
 */
export function ProductLayout({
  children,
  variant = "auto",
  breakpoint = SHELL_WEB_MIN_PX,
  width,
  appShell,
  webShell,
  sidebar,
  dashboardHeader,
  className,
}: ProductLayoutProps) {
  const shell: ShellVariant = useShellVariant({ variant, breakpoint, width });
  const isDashboard = (webShell?.layout ?? "public") === "dashboard";

  if (shell === "web") {
    return (
      <WebShell
        {...(webShell ?? {})}
        data-layout="web"
        className={cn(webShell?.className, className)}
      >
        <div className="flex min-h-0 flex-1">
          {sidebar}
          <div
            className={cn(
              "flex min-w-0 flex-1 flex-col overflow-auto",
              isDashboard && "bg-background-neutral",
            )}
          >
            {isDashboard ? dashboardHeader : null}
            <div className="min-h-0 flex-1">{children}</div>
          </div>
        </div>
      </WebShell>
    );
  }

  return (
    <AppShell
      {...(appShell ?? {})}
      data-layout="app"
      className={cn(appShell?.className, className)}
    >
      {children}
    </AppShell>
  );
}
