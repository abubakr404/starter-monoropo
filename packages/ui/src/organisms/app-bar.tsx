"use client";

import {
  Bell,
  MagnifyingGlass,
  List,
  UserCircle,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { ButtonIcon } from "../atoms/button-icon";
import { LogoMark } from "../atoms/logo-mark";
import { useDirection } from "../lib/direction";

export interface AppBarProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  titleAr?: string;
  locale?: "en" | "ar";
  showSearch?: boolean;
  onMenuClick?: () => void;
}

export function AppBar({
  title = "Overview",
  titleAr = "نظرة عامة",
  locale,
  showSearch = true,
  onMenuClick,
  className,
  children,
  ...props
}: AppBarProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";
  const heading = isAr ? titleAr : title;

  return (
    <header
      className={cn(
        "flex h-header w-full items-center gap-3 border-b border-border bg-card px-4 text-card-foreground",
        isAr && "flex-row-reverse",
        className,
      )}
      {...props}
    >
      <div className={cn("flex items-center gap-2", isAr && "flex-row-reverse")}>
        <ButtonIcon
          icon={List}
          aria-label={isAr ? "القائمة" : "Menu"}
          tone="ghost"
          size="sm"
          onClick={onMenuClick}
          className="md:hidden"
        />
        <LogoMark size="sm" className="hidden sm:inline-flex md:hidden" />
        <h1 className="text-ui-base font-semibold">{heading}</h1>
      </div>

      {showSearch ? (
        <div
          className={cn(
            "mx-auto hidden max-w-md flex-1 items-center gap-2 rounded-md border border-input bg-background px-3 py-1.5 text-ui-sm text-text-secondary md:flex",
            isAr && "flex-row-reverse",
          )}
        >
          <MagnifyingGlass className="size-4 shrink-0" weight="regular" />
          <span>{isAr ? "بحث…" : "Search…"}</span>
        </div>
      ) : (
        <div className="flex-1" />
      )}

      <div className={cn("ms-auto flex items-center gap-1", isAr && "ms-0 me-auto flex-row-reverse")}>
        {children}
        <ButtonIcon icon={Bell} aria-label={isAr ? "الإشعارات" : "Notifications"} tone="ghost" size="sm" />
        <ButtonIcon icon={UserCircle} aria-label={isAr ? "الحساب" : "Account"} tone="ghost" size="sm" />
      </div>
    </header>
  );
}
