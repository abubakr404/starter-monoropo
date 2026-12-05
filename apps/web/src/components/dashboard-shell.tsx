"use client";

/**
 * Dashboard product chrome — ProductLayout with AppShell (mobile) /
 * WebShell Layout=Dashboard + HostSidebar + DashboardHeader (desktop).
 */
import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  House,
  LayoutDashboard,
  Settings,
  Users,
} from "@starter-monoropo/ui/icons";
import {
  HostSidebar,
  type HostSidebarItem,
} from "@starter-monoropo/ui/organisms/host-sidebar";
import { DashboardHeader } from "@starter-monoropo/ui/organisms/dashboard-header";
import { ProductLayout } from "@starter-monoropo/ui/templates/product-layout";
import { useShellVariant } from "@starter-monoropo/ui/lib/use-shell-variant";
import { Button } from "@starter-monoropo/ui/atoms/button";

const NAV: {
  id: string;
  href: string;
  label: string;
  labelAr: string;
  icon: HostSidebarItem["icon"];
}[] = [
  {
    id: "dashboard",
    href: "/dashboard",
    label: "Overview",
    labelAr: "نظرة عامة",
    icon: LayoutDashboard,
  },
  {
    id: "users",
    href: "/dashboard/users",
    label: "Users",
    labelAr: "المستخدمون",
    icon: Users,
  },
  {
    id: "notifications",
    href: "/dashboard/notifications",
    label: "Notifications",
    labelAr: "الإشعارات",
    icon: Bell,
  },
  {
    id: "settings",
    href: "/dashboard/settings",
    label: "Settings",
    labelAr: "الإعدادات",
    icon: Settings,
  },
  {
    id: "components",
    href: "/components",
    label: "Components",
    labelAr: "المكوّنات",
    icon: House,
  },
];

function activeId(pathname: string): string {
  if (pathname.startsWith("/dashboard/users")) return "users";
  if (pathname.startsWith("/dashboard/notifications")) return "notifications";
  if (pathname.startsWith("/dashboard/settings")) return "settings";
  if (pathname.startsWith("/components")) return "components";
  return "dashboard";
}

export type DashboardShellProps = {
  children: React.ReactNode;
  title?: string;
  titleAr?: string;
  user?: { name?: string | null; email: string } | null;
  onLogout?: () => void;
};

export function DashboardShell({
  children,
  title = "Overview",
  titleAr = "نظرة عامة",
  user,
  onLogout,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const shell = useShellVariant();
  const current = activeId(pathname);

  const items: HostSidebarItem[] = NAV.map((item) => ({
    id: item.id,
    label: item.label,
    labelAr: item.labelAr,
    icon: item.icon,
    href: item.href,
    active: item.id === current,
  }));

  const mobileTabs = NAV.slice(0, 4).map((item) => ({
    id: item.id,
    label: item.label,
    labelAr: item.labelAr,
    icon: item.icon,
  }));

  const go = (id: string) => {
    const target = NAV.find((n) => n.id === id);
    if (target) router.push(target.href);
  };

  return (
    <ProductLayout
      webShell={{
        layout: "dashboard",
        auth: user ? "signedIn" : "guest",
        brand: "Starter",
        brandAr: "مبتدئ",
        navItems: [
          { label: "Explore", labelAr: "استكشف", href: "/" },
          { label: "Components", labelAr: "المكوّنات", href: "/components" },
          { label: "Dashboard", labelAr: "لوحة التحكم", href: "/dashboard" },
        ],
        ctaLabel: user ? "Account" : "Sign in",
        ctaLabelAr: user ? "الحساب" : "تسجيل الدخول",
        onCtaClick: user ? onLogout : () => router.push("/login"),
      }}
      appShell={{
        tabs: mobileTabs,
        activeTab: mobileTabs.some((t) => t.id === current)
          ? current
          : "dashboard",
        onTabChange: go,
        appBarProps: {
          title,
          titleAr,
          showBack: false,
          showBell: true,
        },
      }}
      sidebar={
        <HostSidebar
          brand="Starter"
          brandAr="مبتدئ"
          items={items}
          onNavigate={go}
          className="min-h-[calc(100vh-4rem-2.75rem)] rounded-none border-y-0 border-s-0"
        />
      }
      dashboardHeader={
        <DashboardHeader
          title={title}
          titleAr={titleAr}
          actionLabel="New item"
          actionLabelAr="عنصر جديد"
        />
      }
    >
      <div className={shell === "web" ? "space-y-4 p-6" : "space-y-4"}>
        {user && onLogout && shell === "app" ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-text-secondary">
              {user.name ?? user.email}
            </p>
            <Button size="sm" variant="outline" onClick={onLogout}>
              Logout
            </Button>
          </div>
        ) : null}
        {children}
      </div>
    </ProductLayout>
  );
}
