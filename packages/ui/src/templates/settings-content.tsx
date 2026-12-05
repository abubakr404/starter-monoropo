"use client";

import {
  Bell,
  CreditCard,
  GearSix,
  Globe,
  Lock,
  User,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { SettingListItem } from "../organisms/setting-list-item";

export interface SettingsContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  title?: string;
  titleAr?: string;
  pushEnabled?: boolean;
  onPushEnabledChange?: (checked: boolean) => void;
  languageValue?: string;
  languageValueAr?: string;
  onLanguageClick?: () => void;
  onBillingClick?: () => void;
  onProfileClick?: () => void;
  onSecurityClick?: () => void;
}

/**
 * Product settings stack composed from SettingListItem rows
 * (Figma types under Overview slot `139:972` / set `79:167`).
 */
export function SettingsContent({
  locale = "en",
  title = "Settings",
  titleAr = "الإعدادات",
  pushEnabled = true,
  onPushEnabledChange,
  languageValue = "English",
  languageValueAr = "العربية",
  onLanguageClick,
  onBillingClick,
  onProfileClick,
  onSecurityClick,
  className,
  ...props
}: SettingsContentProps) {
  const isAr = locale === "ar";

  return (
    <div
      data-slot="settings-content"
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn("mx-auto w-full max-w-[320px] space-y-4", className)}
      {...props}
    >
      <h2 className="text-base font-semibold text-foreground">
        {isAr ? titleAr : title}
      </h2>
      <div className="space-y-2.5">
        <SettingListItem
          locale={locale}
          type="toggle"
          icon={Bell}
          title="Push notifications"
          titleAr="الإشعارات الفورية"
          checked={pushEnabled}
          onCheckedChange={onPushEnabledChange}
        />
        <SettingListItem
          locale={locale}
          type="value"
          icon={Globe}
          title="Language"
          titleAr="اللغة"
          value={languageValue}
          valueAr={languageValueAr}
          onClick={onLanguageClick}
        />
        <SettingListItem
          locale={locale}
          type="chevron"
          icon={CreditCard}
          title="Billing & plans"
          titleAr="الفوترة والخطط"
          onClick={onBillingClick}
        />
        <SettingListItem
          locale={locale}
          type="chevron"
          icon={User}
          title="Profile"
          titleAr="الملف الشخصي"
          onClick={onProfileClick}
        />
        <SettingListItem
          locale={locale}
          type="badge"
          icon={Lock}
          title="Security status"
          titleAr="حالة الأمان"
          onClick={onSecurityClick}
        />
        <SettingListItem
          locale={locale}
          type="chevron"
          icon={GearSix}
          title="Advanced"
          titleAr="متقدم"
        />
      </div>
    </div>
  );
}
