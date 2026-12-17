"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlass, SquaresFour, Tag } from "@starter-monoropo/ui/icons";
import { WebShell } from "@starter-monoropo/ui/templates/web-shell";
import { Footer } from "@starter-monoropo/ui/organisms/footer";
import { PUBLIC_NAV, publicCopy, t } from "@/lib/public-copy";
import { usePublicLocale, type PublicLocale } from "@/lib/public-locale";

const NAV_ICONS = [MagnifyingGlass, SquaresFour, Tag] as const;

export interface PublicShellProps {
  children: React.ReactNode;
  /** Override locale (tests / demos). */
  locale?: PublicLocale;
  /** Center status content vertically. */
  center?: boolean;
  className?: string;
  contentClassName?: string;
}

/**
 * Ordinary public shell: WebTopNav + content + WebFooter Simple.
 */
export function PublicShell({
  children,
  locale: localeProp,
  center = false,
  className,
  contentClassName,
}: PublicShellProps) {
  const router = useRouter();
  const [localeState, setLocale] = usePublicLocale(localeProp ?? "en");
  const locale = localeProp ?? localeState;
  const direction = locale === "ar" ? "rtl" : "ltr";

  const navItems = PUBLIC_NAV.map((item, index) => ({
    label: item.label,
    labelAr: item.labelAr,
    href: item.href,
    icon: NAV_ICONS[index],
  }));

  return (
    <WebShell
      layout="public"
      locale={locale}
      direction={direction}
      brand={publicCopy.brand.en}
      brandAr={publicCopy.brand.ar}
      navItems={navItems}
      ctaLabel={t(locale, publicCopy.signIn)}
      ctaLabelAr={publicCopy.signIn.ar}
      onCtaClick={() => router.push("/login")}
      onLocaleClick={() => setLocale(locale === "ar" ? "en" : "ar")}
      className={className}
      footer={
        <Footer
          variant="simple"
          locale={locale}
          theme="light"
          brand={publicCopy.brand.en}
          brandAr={publicCopy.brand.ar}
          year={2026}
          privacyHref="/privacy"
          termsHref="/terms"
        />
      }
    >
      <div
        className={
          contentClassName ??
          (center
            ? "flex w-full min-w-0 max-w-full flex-1 flex-col items-center justify-center overflow-x-clip px-4 py-8 sm:px-6 sm:py-12"
            : "mx-auto w-full min-w-0 max-w-[min(1120px,100%)] flex-1 overflow-x-clip px-4 py-8 sm:px-6 sm:py-12 md:px-12")
        }
      >
        {children}
      </div>
    </WebShell>
  );
}
