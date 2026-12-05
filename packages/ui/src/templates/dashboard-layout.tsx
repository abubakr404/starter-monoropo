import type { ReactNode } from "react";
import { Header } from "../organisms/header";
import { Sidebar } from "../organisms/sidebar";

export interface DashboardLayoutProps {
  children: ReactNode;
  user?: { name?: string | null; email: string } | null;
  onLogout?: () => void;
}

/**
 * Legacy starter chrome (Header + Sidebar). Product routes use
 * `ProductLayout` / WebShell Layout=Dashboard instead — see apps/web
 * `DashboardShell`. Kept for template demos only.
 */
export function DashboardLayout({ children, user, onLogout }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen">
      <Header user={user} onLogout={onLogout} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-ui-6">{children}</main>
      </div>
    </div>
  );
}
