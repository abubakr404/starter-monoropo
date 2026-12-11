import type { ReactNode } from "react";
import { Navbar, type NavbarLink } from "../organisms/navbar";
import {
  Footer,
  type FooterLink,
  type FooterLocale,
  type FooterTheme,
  type FooterVariant,
} from "../organisms/footer";

export interface MarketingLayoutProps {
  children: ReactNode;
  brand?: string;
  navLinks?: NavbarLink[];
  footerLinks?: FooterLink[];
  navActions?: ReactNode;
  footerVariant?: FooterVariant;
  footerLocale?: FooterLocale;
  footerTheme?: FooterTheme;
}

export function MarketingLayout({
  children,
  brand = "Starter",
  navLinks,
  footerLinks,
  navActions,
  footerVariant = "full",
  footerLocale = "en",
  footerTheme = "light",
}: MarketingLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar brand={brand} links={navLinks} actions={navActions} />
      <main className="flex-1">{children}</main>
      <Footer
        brand={brand}
        links={footerLinks}
        variant={footerVariant}
        locale={footerLocale}
        theme={footerTheme}
      />
    </div>
  );
}
