"use client";

import {
  Bell,
  Globe,
  MagnifyingGlass,
  Moon,
  Plus,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";
import { Button } from "../atoms/button";
import { ButtonIcon } from "../atoms/button-icon";
import { Icon } from "../icons";

export interface DashboardHeaderProps
  extends React.HTMLAttributes<HTMLElement> {
  locale?: "en" | "ar";
  title?: string;
  titleAr?: string;
  searchPlaceholder?: string;
  searchPlaceholderAr?: string;
  actionLabel?: string;
  actionLabelAr?: string;
  onAction?: () => void;
  showSearch?: boolean;
}

/**
 * Figma DashboardHeader `85:137` — workspace title + search + utilities + CTA.
 * Composed under WebShell Layout=Dashboard (beside HostSidebar).
 */
export function DashboardHeader({
  locale,
  title = "Overview",
  titleAr = "نظرة عامة",
  searchPlaceholder = "Quick search...",
  searchPlaceholderAr = "بحث سريع...",
  actionLabel = "New item",
  actionLabelAr = "عنصر جديد",
  onAction,
  showSearch = true,
  className,
  children,
  ...props
}: DashboardHeaderProps) {
  const dir = useDirection();
  const isAr = (locale ?? (dir === "rtl" ? "ar" : "en")) === "ar";

  return (
    <header
      data-slot="dashboard-header"
      className={cn(
        "flex h-16 w-full shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-6",
        isAr && "flex-row-reverse",
        className,
      )}
      {...props}
    >
      <h1 className="truncate text-lg font-semibold text-foreground">
        {isAr ? titleAr : title}
      </h1>
      <div
        className={cn(
          "flex items-center gap-2",
          isAr && "flex-row-reverse",
        )}
      >
        {showSearch ? (
          <label
            className={cn(
              "flex h-8 w-[200px] max-w-[40vw] items-center gap-2 rounded-lg bg-background-neutral px-3 text-text-secondary",
              isAr && "flex-row-reverse",
            )}
          >
            <Icon icon={MagnifyingGlass} size={18} weight="regular" />
            <input
              type="search"
              placeholder={isAr ? searchPlaceholderAr : searchPlaceholder}
              className="min-w-0 flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-text-secondary"
            />
          </label>
        ) : null}
        <ButtonIcon
          icon={Bell}
          aria-label={isAr ? "الإشعارات" : "Notifications"}
          tone="soft"
          className="size-8 bg-background-neutral"
        />
        <ButtonIcon
          icon={Globe}
          aria-label={isAr ? "اللغة" : "Language"}
          tone="soft"
          className="size-8 bg-background-neutral"
        />
        <ButtonIcon
          icon={Moon}
          aria-label={isAr ? "المظهر" : "Theme"}
          tone="soft"
          className="size-8 bg-background-neutral"
        />
        {children}
        <Button
          size="sm"
          onClick={onAction}
          className="gap-1.5 bg-primary-main text-primary-contrast hover:bg-primary-darker"
        >
          <Icon icon={Plus} size={15} weight="bold" />
          {isAr ? actionLabelAr : actionLabel}
        </Button>
      </div>
    </header>
  );
}
