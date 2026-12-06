"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "../atoms/avatar";
import { Button } from "../atoms/button";
import { Badge } from "../atoms/badge";

export interface SettingsProfileCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  name: string;
  nameAr?: string;
  subtitle?: string;
  subtitleAr?: string;
  badgeLabel?: string;
  badgeLabelAr?: string;
  avatarSrc?: string;
  initials?: string;
  editLabel?: string;
  editLabelAr?: string;
  onEdit?: () => void;
  /** `banner` = Tour host profile strip; `panel` = Minimal avatar upload card. */
  variant?: "banner" | "panel";
  photoHint?: string;
  photoHintAr?: string;
  destructiveLabel?: string;
  destructiveLabelAr?: string;
  onDestructive?: () => void;
  footer?: React.ReactNode;
}

/**
 * Profile summary for settings pages.
 * Tour `458:35329` banner · Minimal_Web General left panel.
 */
export function SettingsProfileCard({
  locale = "en",
  name,
  nameAr,
  subtitle,
  subtitleAr,
  badgeLabel,
  badgeLabelAr,
  avatarSrc,
  initials,
  editLabel = "Edit",
  editLabelAr = "تعديل",
  onEdit,
  variant = "banner",
  photoHint = "Allowed *.jpeg, *.jpg, *.png, *.gif — max 3.1 MB",
  photoHintAr = "المسموح *.jpeg, *.jpg, *.png, *.gif — بحد أقصى 3.1 MB",
  destructiveLabel = "Delete user",
  destructiveLabelAr = "حذف المستخدم",
  onDestructive,
  footer,
  className,
  ...props
}: SettingsProfileCardProps) {
  const isAr = locale === "ar";
  const displayName = isAr ? (nameAr ?? name) : name;
  const displaySub = isAr ? (subtitleAr ?? subtitle) : subtitle;
  const badge = isAr ? (badgeLabelAr ?? badgeLabel) : badgeLabel;
  const fallback =
    initials ??
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("");

  if (variant === "panel") {
    return (
      <div
        data-slot="settings-profile-card"
        data-variant="panel"
        data-locale={locale}
        dir={isAr ? "rtl" : "ltr"}
        className={cn(
          "flex flex-col items-center gap-5 rounded-xl border border-border bg-card p-6 text-center shadow-sm",
          className,
        )}
        {...props}
      >
        <button
          type="button"
          onClick={onEdit}
          className="group relative size-32 overflow-hidden rounded-full bg-background-neutral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={isAr ? editLabelAr : editLabel}
        >
          <Avatar className="size-full">
            {avatarSrc ? <AvatarImage src={avatarSrc} alt={displayName} /> : null}
            <AvatarFallback className="text-2xl font-semibold">
              {fallback}
            </AvatarFallback>
          </Avatar>
          <span className="absolute inset-x-0 bottom-0 bg-foreground/70 py-2 text-xs font-medium text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {isAr ? "تحديث الصورة" : "Update photo"}
          </span>
        </button>
        <p className="max-w-[220px] text-xs text-text-secondary">
          {isAr ? photoHintAr : photoHint}
        </p>
        {footer}
        {onDestructive ? (
          <Button
            type="button"
            variant="ghost"
            className="w-full bg-error-lighter text-error-darker hover:bg-error-lighter/80 hover:text-error-darker"
            onClick={onDestructive}
          >
            {isAr ? destructiveLabelAr : destructiveLabel}
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <div
      data-slot="settings-profile-card"
      data-variant="banner"
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:gap-5 sm:p-5",
        className,
      )}
      {...props}
    >
      <Avatar className="size-14 shrink-0 sm:size-16">
        {avatarSrc ? <AvatarImage src={avatarSrc} alt={displayName} /> : null}
        <AvatarFallback className="text-base font-semibold sm:text-lg">
          {fallback}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-base font-semibold text-foreground sm:text-lg">
            {displayName}
          </p>
          {badge ? (
            <Badge
              variant="secondary"
              className="rounded-md px-2 py-0.5 text-[11px] font-semibold"
            >
              {badge}
            </Badge>
          ) : null}
        </div>
        {displaySub ? (
          <p className="truncate text-sm text-text-secondary">{displaySub}</p>
        ) : null}
      </div>
      {onEdit ? (
        <Button type="button" variant="outline" size="sm" onClick={onEdit}>
          {isAr ? editLabelAr : editLabel}
        </Button>
      ) : null}
      {footer}
    </div>
  );
}
