"use client";

/**
 * Home — ProductLayout frame (AppShell mobile / WebShell desktop).
 * Surfaces Foundations-aligned token families (not only shadcn aliases).
 */
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { House, LayoutDashboard, Star } from "@starter-monoropo/ui/icons";
import { themeTokenGroups } from "@starter-monoropo/ui/theme/tokens";
import { Button } from "@starter-monoropo/ui/atoms/button";
import { Chip } from "@starter-monoropo/ui/atoms/chip";
import { ProductLayout } from "@starter-monoropo/ui/templates/product-layout";
import { useShellVariant } from "@starter-monoropo/ui/lib/use-shell-variant";
import { ThemeToggle } from "@starter-monoropo/ui/molecules/theme-toggle";

const SEMANTIC_SWATCHES = [
  { token: "primary/main", css: "hsl(var(--ui-primary-main))" },
  { token: "secondary/main", css: "hsl(var(--ui-secondary-main))" },
  { token: "info/main", css: "hsl(var(--ui-info))" },
  { token: "success/main", css: "hsl(var(--ui-success))" },
  { token: "warning/main", css: "hsl(var(--ui-warning))" },
  { token: "error/main", css: "hsl(var(--ui-error-main))" },
  { token: "background/default", css: "hsl(var(--ui-background))" },
  { token: "background/paper", css: "hsl(var(--ui-background-paper))" },
  { token: "background/neutral", css: "hsl(var(--ui-background-neutral))" },
  { token: "text/primary", css: "hsl(var(--ui-foreground))" },
  { token: "text/secondary", css: "hsl(var(--ui-text-secondary))" },
  { token: "divider", css: "hsl(var(--ui-divider))" },
] as const;

function FoundationsGallery() {
  const shades = themeTokenGroups.shadeSteps;

  return (
    <div className="space-y-8">
      <section className="space-y-3 rounded-xl border border-border bg-background-paper p-4 md:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold tracking-wide text-text-secondary">
            Foundations · primitive families
          </h2>
          <Chip tone="neutral" className="text-[11px]">
            {themeTokenGroups.primitiveFamilies.length} ×{" "}
            {themeTokenGroups.shadeSteps.length}
          </Chip>
        </div>
        <div className="space-y-3">
          {themeTokenGroups.primitiveFamilies.map((family) => (
            <div key={family} className="flex flex-wrap items-center gap-1.5">
              <span className="w-20 shrink-0 text-xs font-medium capitalize text-text-secondary">
                {family}
              </span>
              {shades.map((shade) => (
                <div
                  key={shade}
                  className="h-7 w-7 rounded-md border border-border"
                  style={{ background: `hsl(var(--ui-${family}-${shade}))` }}
                  title={`${family}/${shade}`}
                />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 rounded-xl border border-border bg-background-paper p-4 md:p-6">
        <h2 className="text-sm font-semibold tracking-wide text-text-secondary">
          Foundations · semantic roles
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SEMANTIC_SWATCHES.map(({ token, css }) => (
            <div key={token} className="flex items-center gap-3">
              <div
                className="h-10 w-10 shrink-0 rounded-md border border-border shadow-ui-sm"
                style={{ background: css }}
                aria-hidden
              />
              <div>
                <p className="font-mono text-xs font-medium">{token}</p>
                <p className="text-[11px] text-muted-foreground">theme.css</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3 rounded-xl border border-border bg-background-paper p-4 md:p-6">
        <h2 className="text-sm font-semibold tracking-wide text-text-secondary">
          shadcn aliases (compat)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {themeTokenGroups.colors.map((token) => (
            <div key={token} className="flex items-center gap-3">
              <div
                className="h-10 w-10 shrink-0 rounded-md border border-border"
                style={{
                  background:
                    token === "border"
                      ? "hsl(var(--ui-background))"
                      : `hsl(var(--ui-${token === "destructive" ? "destructive" : token}))`,
                  boxShadow:
                    token === "border"
                      ? "inset 0 0 0 3px hsl(var(--ui-border))"
                      : undefined,
                }}
                aria-hidden
              />
              <p className="font-mono text-xs font-medium">{token}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  const shell = useShellVariant();
  const router = useRouter();

  const content = (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight">Starter</h1>
          <ThemeToggle />
        </div>
        <p className="max-w-2xl text-sm text-text-secondary">
          Design system home — same ProductLayout frame as{" "}
          <Link href="/components" className="text-primary underline">
            /components
          </Link>
          . Foundations palette below; open the gallery for interactive demos.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button size="sm" asChild>
            <Link href="/components">Components gallery</Link>
          </Button>
          <Button size="sm" variant="outline" asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Button size="sm" variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </header>
      <FoundationsGallery />
    </div>
  );

  return (
    <ProductLayout
      appShell={{
        tabs: [
          { id: "home", label: "Home", labelAr: "الرئيسية", icon: House },
          {
            id: "components",
            label: "Components",
            labelAr: "المكوّنات",
            icon: Star,
          },
          {
            id: "dashboard",
            label: "Dashboard",
            labelAr: "لوحة التحكم",
            icon: LayoutDashboard,
          },
        ],
        activeTab: "home",
        onTabChange: (id) => {
          if (id === "components") router.push("/components");
          if (id === "dashboard") router.push("/dashboard");
        },
        appBarProps: {
          title: "Home",
          titleAr: "الرئيسية",
          showBack: false,
          showBell: false,
        },
      }}
      webShell={{
        layout: "public",
        brand: "Starter",
        brandAr: "مبتدئ",
        navItems: [
          { label: "Home", labelAr: "الرئيسية", href: "/" },
          { label: "Components", labelAr: "المكوّنات", href: "/components" },
          { label: "Dashboard", labelAr: "لوحة التحكم", href: "/dashboard" },
        ],
        ctaLabel: "Get started",
        ctaLabelAr: "ابدأ الآن",
      }}
    >
      <div className={shell === "web" ? "p-6 md:p-8" : undefined}>{content}</div>
    </ProductLayout>
  );
}
