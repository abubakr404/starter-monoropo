"use client";

import { Bell, CaretLeft } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { ButtonIcon } from "../atoms/button-icon";
import { useDirection } from "../lib/direction";

export interface AppBarProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  titleAr?: string;
  locale?: "en" | "ar";
  /** Figma AppBar: back chevron (default true) */
  showBack?: boolean;
  onBack?: () => void;
  showBell?: boolean;
}

/**
 * Figma AppBar `52:90`: back · centered title · bell (EN/AR × Light/Dark).
 */
export function AppBar({
  title = "Overview",
  titleAr = "نظرة عامة",
  locale,
  showBack = true,
  onBack,
  showBell = true,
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
        "relative flex h-14 w-full items-center border-b border-border bg-card px-3 text-card-foreground",
        className,
      )}
      {...props}
    >
      <div className="z-10 flex w-10 items-center justify-start">
        {showBack ? (
          <ButtonIcon
            icon={CaretLeft}
            aria-label={isAr ? "رجوع" : "Back"}
            tone="ghost"
            onClick={onBack}
            data-rtl-flip="true"
          />
        ) : null}
      </div>

      <h1 className="pointer-events-none absolute inset-x-12 truncate text-center text-ui-base font-semibold">
        {heading}
      </h1>

      <div className="z-10 ms-auto flex w-10 items-center justify-end gap-1">
        {children}
        {showBell ? (
          <ButtonIcon
            icon={Bell}
            aria-label={isAr ? "الإشعارات" : "Notifications"}
            tone="ghost"
          />
        ) : null}
      </div>
    </header>
  );
}
