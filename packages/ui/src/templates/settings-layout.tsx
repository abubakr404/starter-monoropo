import type { ReactNode } from "react";
import { Header } from "../organisms/header";
import { Sidebar } from "../organisms/sidebar";
import { Breadcrumb, type BreadcrumbItem } from "../organisms/breadcrumb";
import { PageHeader } from "../molecules/page-header";
import { cn } from "../lib/utils";

export interface SettingsLayoutProps {
  children: ReactNode;
  user?: { name?: string | null; email: string } | null;
  onLogout?: () => void;
  title: string;
  titleAr?: string;
  description?: string;
  descriptionAr?: string;
  locale?: "en" | "ar";
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  /** When false, render only the main column (embed in another shell). */
  withChrome?: boolean;
  className?: string;
}

/**
 * Settings shell template — header + sidebar chrome around settings content.
 * Prefer `SettingsPage` for the in-page composition (Tour / Account variants).
 */
export function SettingsLayout({
  children,
  user,
  onLogout,
  title,
  titleAr,
  description,
  descriptionAr,
  locale = "en",
  breadcrumbs,
  actions,
  withChrome = true,
  className,
}: SettingsLayoutProps) {
  const isAr = locale === "ar";
  const heading = isAr ? (titleAr ?? title) : title;
  const desc = isAr ? (descriptionAr ?? description) : description;

  const main = (
    <main
      data-slot="settings-layout-main"
      dir={isAr ? "rtl" : "ltr"}
      className={cn("flex-1 space-y-ui-6 p-ui-6", className)}
    >
      {breadcrumbs && <Breadcrumb items={breadcrumbs} />}
      <PageHeader title={heading} description={desc} actions={actions} />
      {children}
    </main>
  );

  if (!withChrome) {
    return main;
  }

  return (
    <div data-slot="settings-layout" className="min-h-screen">
      <Header user={user} onLogout={onLogout} />
      <div className="flex">
        <Sidebar />
        {main}
      </div>
    </div>
  );
}
