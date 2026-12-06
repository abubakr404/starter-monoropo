"use client";

import {
  Buildings,
  CurrencyCircleDollar,
  GlobeHemisphereEast,
  House,
  Moon,
  PlusCircle,
  Question,
  Swap,
  Wallet,
} from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "../atoms/button";
import { FormField } from "../molecules/form-field";
import { PageHeader } from "../molecules/page-header";
import { SettingsSection } from "../molecules/settings-section";
import {
  SettingsToggleGroup,
  type SettingsToggleItem,
} from "../molecules/settings-toggle-group";
import { SettingListItem } from "../organisms/setting-list-item";
import { SettingsNav, type SettingsNavItem } from "../organisms/settings-nav";
import { SettingsProfileCard } from "../organisms/settings-profile-card";
import {
  DEFAULT_SETTINGS_TABS,
  SettingsTabs,
  type SettingsTabItem,
} from "../organisms/settings-tabs";
import { Switch } from "../molecules/switch";

export type SettingsPageVariant = "tour" | "account";

export interface SettingsPageProps
  extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  /** `tour` = host-style layout; `account` = Minimal tabbed account. */
  variant?: SettingsPageVariant;
  title?: string;
  titleAr?: string;
  description?: string;
  descriptionAr?: string;
  profileName?: string;
  profileNameAr?: string;
  profileSubtitle?: string;
  profileSubtitleAr?: string;
  profileBadge?: string;
  profileBadgeAr?: string;
  profileInitials?: string;
  navItems?: SettingsNavItem[];
  activeNavId?: string;
  onNavSelect?: (id: string) => void;
  onLogout?: () => void;
  onEditProfile?: () => void;
  tabs?: SettingsTabItem[];
  activeTabId?: string;
  onTabSelect?: (id: string) => void;
  /** Controlled notification toggles for account/notifications. */
  activityToggles?: SettingsToggleItem[];
  applicationToggles?: SettingsToggleItem[];
  onSave?: () => void;
  saveLabel?: string;
  saveLabelAr?: string;
  darkMode?: boolean;
  onDarkModeChange?: (checked: boolean) => void;
  /** Optional form defaults for account/general. */
  formDefaults?: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    zip?: string;
    about?: string;
  };
  /** Extra content appended after the default panels. */
  children?: React.ReactNode;
}

const DEFAULT_NAV: SettingsNavItem[] = [
  {
    id: "hosting",
    label: "Hosting & properties",
    labelAr: "الاستضافة والعقارات",
    icon: Buildings,
  },
  {
    id: "wallet",
    label: "Wallet & profits",
    labelAr: "المحفظة والأرباح",
    icon: Wallet,
  },
  {
    id: "locale",
    label: "Language & region",
    labelAr: "اللغة والمنطقة",
    icon: GlobeHemisphereEast,
  },
  {
    id: "help",
    label: "Help & terms",
    labelAr: "المساعدة والشروط",
    icon: Question,
  },
];

/**
 * Reusable Settings page template.
 * Adapts Tour Host Settings (`458:35329`) and Minimal_Web Account
 * (`4029:142581` / `4029:142528`) into Starter tokens — not a hard fork.
 */
export function SettingsPage({
  locale = "en",
  variant = "tour",
  title = "Settings",
  titleAr = "الإعدادات",
  description = "Account, preferences, and security",
  descriptionAr = "الحساب والتفضيلات والأمان",
  profileName = "Alex Morgan",
  profileNameAr = "أليكس مورغان",
  profileSubtitle = "+966 50 000 0000",
  profileSubtitleAr = "+٩٦٦ ٥٠ ٠٠٠ ٠٠٠٠",
  profileBadge = "Host",
  profileBadgeAr = "مضيف",
  profileInitials = "AM",
  navItems = DEFAULT_NAV,
  activeNavId = "hosting",
  onNavSelect,
  onLogout,
  onEditProfile,
  tabs = DEFAULT_SETTINGS_TABS,
  activeTabId = "general",
  onTabSelect,
  activityToggles,
  applicationToggles,
  onSave,
  saveLabel = "Save changes",
  saveLabelAr = "حفظ التغييرات",
  darkMode = false,
  onDarkModeChange,
  formDefaults,
  className,
  children,
  ...props
}: SettingsPageProps) {
  const isAr = locale === "ar";
  const pageTitle = isAr ? titleAr : title;
  const pageDesc = isAr ? descriptionAr : description;

  const [localActivity, setLocalActivity] = React.useState<SettingsToggleItem[]>(
    activityToggles ?? [
      {
        id: "comments",
        label: "Email me when someone comments on my article",
        labelAr: "أرسل لي بريداً عند التعليق على مقالتي",
        checked: true,
      },
      {
        id: "answers",
        label: "Email me when someone answers on my form",
        labelAr: "أرسل لي بريداً عند الرد على نموذجي",
        checked: true,
      },
      {
        id: "follows",
        label: "Email me when someone follows me",
        labelAr: "أرسل لي بريداً عند متابعتي",
        checked: false,
      },
    ],
  );
  const [localApplication, setLocalApplication] = React.useState<
    SettingsToggleItem[]
  >(
    applicationToggles ?? [
      {
        id: "news",
        label: "News and announcements",
        labelAr: "الأخبار والإعلانات",
        checked: true,
      },
      {
        id: "product",
        label: "Weekly product updates",
        labelAr: "تحديثات المنتج الأسبوعية",
        checked: true,
      },
      {
        id: "digest",
        label: "Weekly blog digest",
        labelAr: "ملخص المدونة الأسبوعي",
        checked: false,
      },
    ],
  );

  React.useEffect(() => {
    if (activityToggles) setLocalActivity(activityToggles);
  }, [activityToggles]);
  React.useEffect(() => {
    if (applicationToggles) setLocalApplication(applicationToggles);
  }, [applicationToggles]);

  const bindToggles = (
    items: SettingsToggleItem[],
    setItems: React.Dispatch<React.SetStateAction<SettingsToggleItem[]>>,
  ) =>
    items.map((item) => ({
      ...item,
      onCheckedChange: (checked: boolean) => {
        item.onCheckedChange?.(checked);
        setItems((prev) =>
          prev.map((row) =>
            row.id === item.id ? { ...row, checked } : row,
          ),
        );
      },
    }));

  if (variant === "account") {
    const tab = activeTabId;
    return (
      <div
        data-slot="settings-page"
        data-variant="account"
        data-locale={locale}
        dir={isAr ? "rtl" : "ltr"}
        className={cn("mx-auto w-full max-w-5xl space-y-6", className)}
        {...props}
      >
        <PageHeader title={pageTitle} description={pageDesc} />
        <SettingsTabs
          locale={locale}
          items={tabs}
          activeId={tab}
          onSelect={onTabSelect}
        />

        {tab === "general" ? (
          <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <SettingsProfileCard
              locale={locale}
              variant="panel"
              name={profileName}
              nameAr={profileNameAr}
              initials={profileInitials}
              onEdit={onEditProfile}
              footer={
                <div className="flex w-full items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5">
                  <span className="text-sm font-medium text-foreground">
                    {isAr ? "ملف عام" : "Public profile"}
                  </span>
                  <Switch
                    checked
                    aria-label={isAr ? "ملف عام" : "Public profile"}
                    className="h-5 w-9 border-0 data-[state=checked]:bg-primary-main data-[state=unchecked]:bg-input [&>span]:size-4 data-[state=checked]:[&>span]:translate-x-4 data-[state=unchecked]:[&>span]:translate-x-0.5"
                  />
                </div>
              }
              onDestructive={() => undefined}
            />
            <SettingsSection
              locale={locale}
              title="Personal info"
              titleAr="المعلومات الشخصية"
              bordered
              actions={
                <Button type="button" onClick={onSave}>
                  {isAr ? saveLabelAr : saveLabel}
                </Button>
              }
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  label={isAr ? "الاسم" : "Name"}
                  defaultValue={formDefaults?.name ?? profileName}
                />
                <FormField
                  label={isAr ? "البريد" : "Email"}
                  type="email"
                  defaultValue={
                    formDefaults?.email ?? "alex@example.com"
                  }
                />
                <FormField
                  label={isAr ? "الهاتف" : "Phone number"}
                  defaultValue={formDefaults?.phone ?? profileSubtitle}
                />
                <FormField
                  label={isAr ? "العنوان" : "Address"}
                  defaultValue={
                    formDefaults?.address ?? "19034 Verna Unions Apt. 164"
                  }
                />
                <FormField
                  label={isAr ? "المدينة" : "City"}
                  defaultValue={formDefaults?.city ?? "Riyadh"}
                />
                <FormField
                  label={isAr ? "الرمز البريدي" : "Zip/code"}
                  defaultValue={formDefaults?.zip ?? "11564"}
                />
              </div>
              <div className="mt-4 space-y-2">
                <label className="text-sm font-medium text-foreground">
                  {isAr ? "نبذة" : "About"}
                </label>
                <textarea
                  className="min-h-28 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  defaultValue={
                    formDefaults?.about ??
                    "Product-minded host focused on clear stays and reliable support."
                  }
                />
              </div>
            </SettingsSection>
          </div>
        ) : null}

        {tab === "notifications" ? (
          <SettingsSection
            locale={locale}
            title="Notifications"
            titleAr="الإشعارات"
            bordered
            actions={
              <Button type="button" onClick={onSave}>
                {isAr ? saveLabelAr : saveLabel}
              </Button>
            }
          >
            <div className="space-y-8">
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start">
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-foreground">
                    {isAr ? "النشاط" : "Activity"}
                  </h4>
                  <p className="text-sm text-text-secondary">
                    {isAr
                      ? "تحكم في تنبيهات التفاعل حول محتواك."
                      : "Control alerts about activity on your content."}
                  </p>
                </div>
                <SettingsToggleGroup
                  locale={locale}
                  items={bindToggles(localActivity, setLocalActivity)}
                />
              </div>
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start">
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-foreground">
                    {isAr ? "التطبيق" : "Application"}
                  </h4>
                  <p className="text-sm text-text-secondary">
                    {isAr
                      ? "النشرات وتحديثات المنتج والملخصات."
                      : "News, product updates, and digests."}
                  </p>
                </div>
                <SettingsToggleGroup
                  locale={locale}
                  items={bindToggles(localApplication, setLocalApplication)}
                />
              </div>
            </div>
          </SettingsSection>
        ) : null}

        {tab !== "general" && tab !== "notifications" ? (
          <SettingsSection
            locale={locale}
            title={
              tabs.find((t) => t.id === tab)?.label ?? "Settings"
            }
            titleAr={
              tabs.find((t) => t.id === tab)?.labelAr ?? "الإعدادات"
            }
            description="Placeholder panel — wire product content here."
            descriptionAr="لوحة مؤقتة — اربط محتوى المنتج هنا."
            bordered
          >
            <p className="text-sm text-text-secondary">
              {isAr
                ? "هذه التبويبة جاهزة للتوسع بنفس جزيئات الإعدادات."
                : "This tab is ready to extend with the same settings molecules."}
            </p>
          </SettingsSection>
        ) : null}

        {children}
      </div>
    );
  }

  return (
    <div
      data-slot="settings-page"
      data-variant="tour"
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn("mx-auto w-full max-w-6xl space-y-5", className)}
      {...props}
    >
      <PageHeader title={pageTitle} description={pageDesc} />
      <SettingsProfileCard
        locale={locale}
        variant="banner"
        name={profileName}
        nameAr={profileNameAr}
        subtitle={profileSubtitle}
        subtitleAr={profileSubtitleAr}
        badgeLabel={profileBadge}
        badgeLabelAr={profileBadgeAr}
        initials={profileInitials}
        onEdit={onEditProfile}
      />
      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <SettingsNav
          locale={locale}
          items={navItems}
          activeId={activeNavId}
          onSelect={onNavSelect}
          onLogout={onLogout}
          className="max-w-none lg:sticky lg:top-4 lg:self-start"
        />
        <div className="space-y-4">
          <SettingsSection
            locale={locale}
            title="Hosting & payments"
            titleAr="الاستضافة والمدفوعات"
            bordered
          >
            <div className="space-y-2.5">
              <SettingListItem
                locale={locale}
                type="chevron"
                icon={House}
                title="My properties"
                titleAr="عقاراتي"
              />
              <SettingListItem
                locale={locale}
                type="chevron"
                icon={PlusCircle}
                title="Add new property"
                titleAr="إضافة عقار جديد"
              />
              <SettingListItem
                locale={locale}
                type="chevron"
                icon={Swap}
                title="Switch to guest mode"
                titleAr="التبديل إلى وضع الضيف"
              />
              <SettingListItem
                locale={locale}
                type="value"
                icon={Wallet}
                title="Wallet"
                titleAr="المحفظة"
                value="14,820 SAR"
                valueAr="١٤٬٨٢٠ ر.س"
              />
              <SettingListItem
                locale={locale}
                type="value"
                icon={CurrencyCircleDollar}
                title="Payout methods"
                titleAr="طرق الصرف"
                value="Al Rajhi ···· 4821"
                valueAr="الراجحي ···· ٤٨٢١"
              />
            </div>
          </SettingsSection>
          <SettingsSection
            locale={locale}
            title="Preferences & support"
            titleAr="التفضيلات والدعم"
            bordered
          >
            <div className="space-y-2.5">
              <SettingListItem
                locale={locale}
                type="value"
                icon={GlobeHemisphereEast}
                title="Language"
                titleAr="اللغة"
                value="English"
                valueAr="العربية"
              />
              <SettingListItem
                locale={locale}
                type="value"
                icon={Buildings}
                title="Country"
                titleAr="الدولة"
                value="Saudi Arabia"
                valueAr="المملكة العربية السعودية"
              />
              <SettingListItem
                locale={locale}
                type="value"
                icon={CurrencyCircleDollar}
                title="Currency"
                titleAr="العملة"
                value="SAR"
                valueAr="ر.س"
              />
              <SettingListItem
                locale={locale}
                type="toggle"
                icon={Moon}
                title="Dark mode"
                titleAr="الوضع الداكن"
                checked={darkMode}
                onCheckedChange={onDarkModeChange}
              />
              <SettingListItem
                locale={locale}
                type="chevron"
                icon={Question}
                title="Help & complaints"
                titleAr="مركز المساعدة والشكاوى"
              />
            </div>
          </SettingsSection>
        </div>
      </div>
      {children}
    </div>
  );
}
