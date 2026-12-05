"use client";

import Link from "next/link";
import { ThemeToggle } from "../molecules/theme-toggle";
import { Button } from "../atoms/button";
import { LogoWordmark } from "../atoms/logo-wordmark";

export interface HeaderProps {
  user?: { name?: string | null; email: string } | null;
  onLogout?: () => void;
}

export function Header({ user, onLogout }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-header max-w-container items-center justify-between px-ui-4">
        <Link href="/" className="inline-flex items-center" aria-label="Starter">
          <LogoWordmark locale="en" tone="onLight" size="sm" />
        </Link>

        <nav className="flex items-center gap-4">
          {user ? (
            <>
              <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
              <span className="text-sm text-muted-foreground">{user.name ?? user.email}</span>
              {onLogout && (
                <Button variant="outline" size="sm" onClick={onLogout}>
                  Logout
                </Button>
              )}
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
