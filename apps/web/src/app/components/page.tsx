"use client";

/**
 * Components gallery — Overview-style split UI (sidebar categories + main panel).
 * Mobile (≤md): full-bleed AppShell phone chrome. Desktop: WebShell + category nav.
 * Route: /components (alias intent: /overview)
 */
import * as React from "react";
import Link from "next/link";
import { themeTokenGroups } from "@starter-monoropo/ui/theme/tokens";
import {
  Icon,
  Calendar as CalendarIcon,
  House,
  LayoutDashboard,
  Search,
  Settings,
  Star,
  ImageIcon,
  User,
  Circle,
} from "@starter-monoropo/ui/icons";
import { Button } from "@starter-monoropo/ui/atoms/button";
import { Chip } from "@starter-monoropo/ui/atoms/chip";
import { Calendar } from "@starter-monoropo/ui/atoms/calendar";
import { IconMark } from "@starter-monoropo/ui/atoms/icon-mark";
import { IconTitle } from "@starter-monoropo/ui/atoms/icon-title";
import { ButtonIcon } from "@starter-monoropo/ui/atoms/button-icon";
import { PhoneField } from "@starter-monoropo/ui/molecules/phone-field";
import {
  Flag,
  PHONE_COUNTRIES,
} from "@starter-monoropo/ui/assets/flags";
import { EmptyState } from "@starter-monoropo/ui/molecules/empty-state";
import { StatusBar } from "@starter-monoropo/ui/atoms/status-bar";
import { AppBar } from "@starter-monoropo/ui/organisms/app-bar";
import { AppTabBar } from "@starter-monoropo/ui/organisms/app-tab-bar";
import { GlassFloatingNav } from "@starter-monoropo/ui/organisms/glass-floating-nav";
import { WebTopNav } from "@starter-monoropo/ui/organisms/web-top-nav";
import { DashboardHeader } from "@starter-monoropo/ui/organisms/dashboard-header";
import {
  HostSidebar,
  type HostSidebarItem,
} from "@starter-monoropo/ui/organisms/host-sidebar";
import {
  ChartBar,
  chartBarDemoItems,
} from "@starter-monoropo/ui/organisms/chart-bar";
import {
  ChartColumn,
  chartColumnDemoData,
} from "@starter-monoropo/ui/organisms/chart-column";
import {
  ChartLine,
  chartLineDemoData,
} from "@starter-monoropo/ui/organisms/chart-line";
import {
  ChartPie,
  chartPieDemoSlices,
} from "@starter-monoropo/ui/organisms/chart-pie";
import {
  ChartDonut,
  chartDonutDemoSlices,
} from "@starter-monoropo/ui/organisms/chart-donut";
import {
  ChartSparkline,
  chartSparklineDemoValues,
} from "@starter-monoropo/ui/organisms/chart-sparkline";
import { ChartApexGapsSlot } from "@starter-monoropo/ui/organisms/chart-apex-variants";
import { RatingsSummary } from "@starter-monoropo/ui/organisms/ratings-summary";
import { ListingCard } from "@starter-monoropo/ui/organisms/listing-card";
import { BookingCard } from "@starter-monoropo/ui/organisms/booking-card";
import { ReviewCard } from "@starter-monoropo/ui/organisms/review-card";
import { PromoCard } from "@starter-monoropo/ui/organisms/promo-card";
import { HostCard } from "@starter-monoropo/ui/organisms/host-card";
import { WalletCard } from "@starter-monoropo/ui/organisms/wallet-card";
import { LogoAppIcon } from "@starter-monoropo/ui/atoms/logo-app-icon";
import { LogoWordmark } from "@starter-monoropo/ui/atoms/logo-wordmark";
import { SocialIcon } from "@starter-monoropo/ui/atoms/social-icon";
import { NavLink } from "@starter-monoropo/ui/atoms/nav-link";
import { OnboardingStepper } from "@starter-monoropo/ui/organisms/onboarding-stepper";
import {
  DataTable,
  dataTableDemoColumns,
  dataTableDemoRows,
} from "@starter-monoropo/ui/organisms/data-table";
import { Pagination } from "@starter-monoropo/ui/organisms/pagination";
import {
  Stepper,
  stepperDemoSteps,
  stepperVerticalDemoSteps,
} from "@starter-monoropo/ui/molecules/stepper";
import {
  Skeleton,
  SkeletonCard,
  SkeletonListItem,
  SkeletonShell,
} from "@starter-monoropo/ui/atoms/skeleton";
import { Shape } from "@starter-monoropo/ui/atoms/shape";
import { BadgeDot } from "@starter-monoropo/ui/atoms/badge-dot";
import { AvatarLegacy } from "@starter-monoropo/ui/atoms/avatar-legacy";
import { PriceButton } from "@starter-monoropo/ui/atoms/price-button";
import { RatingButton } from "@starter-monoropo/ui/atoms/rating-button";
import { Walktour } from "@starter-monoropo/ui/molecules/walktour";
import { ColorUtility } from "@starter-monoropo/ui/organisms/color-utility";
import { Paper } from "@starter-monoropo/ui/organisms/paper";
import { SettingListItem } from "@starter-monoropo/ui/organisms/setting-list-item";
import { SettingsSlot } from "@starter-monoropo/ui/organisms/settings-slot";
import { SettingsContent } from "@starter-monoropo/ui/templates/settings-content";
import {
  BottomSheet,
  BottomSheetPanel,
  BottomSheetSlot,
} from "@starter-monoropo/ui/organisms/bottom-sheet";
import { AuthPatternSlot } from "@starter-monoropo/ui/organisms/auth-pattern";
import { PatternDemo } from "@starter-monoropo/ui/organisms/pattern-grid";
import {
  AdsAnnouncement,
  AdsSlider,
  AdsSliderSlot,
  adsAnnouncementDemo,
} from "@starter-monoropo/ui/organisms/ads-announcement";
import { CarouselPatternsSlot } from "@starter-monoropo/ui/organisms/carousel-patterns";
import { MotionPatternsSlot } from "@starter-monoropo/ui/organisms/motion-patterns";
import { MegaMenuPatternsSlot } from "@starter-monoropo/ui/organisms/mega-menu-patterns";
import { RichTextPatternsSlot } from "@starter-monoropo/ui/organisms/rich-text-patterns";
import { OnboardingContent } from "@starter-monoropo/ui/templates/onboarding-content";
import { LoginContent } from "@starter-monoropo/ui/templates/login-content";
import { AuthDialog } from "@starter-monoropo/ui/templates/auth-dialog";
import { AuthIconBadge } from "@starter-monoropo/ui/atoms/auth-icon-badge";
import { LoginPage } from "@starter-monoropo/ui/templates/login-page";
import { LoginWebPage } from "@starter-monoropo/ui/templates/login-web-page";
import { OnboardingPage } from "@starter-monoropo/ui/templates/onboarding-page";
import { LoginWebContent } from "@starter-monoropo/ui/templates/login-web-content";
import { AppShell } from "@starter-monoropo/ui/templates/app-shell";
import { ProductLayout } from "@starter-monoropo/ui/templates/product-layout";
import { useShellVariant } from "@starter-monoropo/ui/lib/use-shell-variant";
import { useAuth } from "@/hooks/use-auth";

type CategoryId =
  | "tokens"
  | "icons"
  | "calendar"
  | "phone"
  | "chips"
  | "empty"
  | "skeletons"
  | "tables"
  | "stepper"
  | "shells"
  | "charts"
  | "domain"
  | "authBrand"
  | "p3"
  | "settings"
  | "sheets"
  | "patterns"
  | "ads"
  | "carousel"
  | "motion"
  | "megaMenu"
  | "richText";

type DateRange = { from: Date | undefined; to?: Date };

const CATEGORIES: {
  id: CategoryId;
  label: string;
  labelAr: string;
  icon: HostSidebarItem["icon"];
}[] = [
  { id: "tokens", label: "Tokens", labelAr: "التوكنات", icon: Star },
  { id: "icons", label: "Icons", labelAr: "الأيقونات", icon: Circle },
  { id: "calendar", label: "Calendar", labelAr: "التقويم", icon: CalendarIcon },
  { id: "phone", label: "Phone", labelAr: "الهاتف", icon: User },
  { id: "chips", label: "Chips", labelAr: "الشرائح", icon: LayoutDashboard },
  { id: "empty", label: "Empty states", labelAr: "حالات فارغة", icon: ImageIcon },
  { id: "skeletons", label: "Skeletons", labelAr: "هياكل التحميل", icon: Circle },
  { id: "tables", label: "Tables", labelAr: "الجداول", icon: LayoutDashboard },
  { id: "stepper", label: "Stepper", labelAr: "الخطوات", icon: Settings },
  { id: "shells", label: "Shells", labelAr: "الهياكل", icon: House },
  { id: "charts", label: "Charts", labelAr: "الرسوم", icon: Settings },
  { id: "domain", label: "Domain cards", labelAr: "بطاقات المجال", icon: ImageIcon },
  { id: "authBrand", label: "Auth & brand", labelAr: "مصادقة وعلامة", icon: User },
  { id: "p3", label: "P3 utilities", labelAr: "أدوات P3", icon: Settings },
  { id: "settings", label: "Settings", labelAr: "الإعدادات", icon: Settings },
  { id: "sheets", label: "Bottom sheet", labelAr: "الورقة السفلية", icon: LayoutDashboard },
  { id: "patterns", label: "Patterns", labelAr: "الأنماط", icon: ImageIcon },
  { id: "ads", label: "Ads carousel", labelAr: "إعلانات", icon: LayoutDashboard },
  { id: "carousel", label: "Embla carousel", labelAr: "كاروسيل Embla", icon: LayoutDashboard },
  { id: "motion", label: "Motion", labelAr: "موشن", icon: LayoutDashboard },
  { id: "megaMenu", label: "Mega menu", labelAr: "قائمة عملاقة", icon: LayoutDashboard },
  { id: "richText", label: "Rich text", labelAr: "نص غني", icon: LayoutDashboard },
];

function Panel({
  title,
  titleAr,
  locale,
  children,
}: {
  title: string;
  titleAr: string;
  locale: "en" | "ar";
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-background-paper p-4 md:p-6">
      <h2 className="text-sm font-semibold tracking-wide text-text-secondary">
        {locale === "ar" ? titleAr : title}
      </h2>
      {children}
    </section>
  );
}

function TokensPanel({ locale }: { locale: "en" | "ar" }) {
  const families = themeTokenGroups.primitiveFamilies;
  const shades = themeTokenGroups.shadeSteps;
  const semantic = [
    { label: "primary/main", css: "hsl(var(--ui-primary-main))" },
    { label: "secondary/main", css: "hsl(var(--ui-secondary-main))" },
    { label: "info/main", css: "hsl(var(--ui-info))" },
    { label: "success/main", css: "hsl(var(--ui-success))" },
    { label: "warning/main", css: "hsl(var(--ui-warning))" },
    { label: "error/main", css: "hsl(var(--ui-error-main))" },
    { label: "background/default", css: "hsl(var(--ui-background))" },
    { label: "background/neutral", css: "hsl(var(--ui-background-neutral))" },
  ] as const;
  return (
    <Panel title="Foundations tokens" titleAr="توكنات الأسس" locale={locale}>
      <div className="space-y-4">
        <p className="text-xs text-text-secondary">
          {locale === "ar"
            ? `${families.length} عائلات × ${shades.length} ظلال + أدوار دلالية`
            : `${families.length} families × ${shades.length} shades + semantic roles`}
        </p>
        <div className="space-y-3">
          {families.map((family) => (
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
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {semantic.map(({ label, css }) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className="h-8 w-8 shrink-0 rounded-md border border-border"
                style={{ background: css }}
              />
              <span className="font-mono text-[11px]">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function IconsPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Icons + atoms" titleAr="أيقونات وعناصر" locale={locale}>
      <div className="flex flex-wrap items-center gap-4">
        <Icon icon={House} size={28} weight="regular" />
        <Icon icon={Search} size={28} weight="bold" />
        <Icon icon={Star} size={28} weight="fill" />
        <Icon icon={Settings} size={28} weight="duotone" />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <IconTitle
          icon={House}
          title={locale === "ar" ? "الرئيسية" : "Home"}
          description={locale === "ar" ? "عنوان مع أيقونة" : "Icon with title"}
        />
        <IconMark icon={Star} />
        <ButtonIcon icon={Search} aria-label="Search" />
      </div>
    </Panel>
  );
}

function CalendarPanel({ locale }: { locale: "en" | "ar" }) {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 10, 15),
    to: new Date(2026, 10, 19),
  });
  return (
    <Panel title="Calendar range" titleAr="نطاق التقويم" locale={locale}>
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        numberOfMonths={1}
        dir={locale === "ar" ? "rtl" : "ltr"}
        className="rounded-lg border border-border p-2"
      />
    </Panel>
  );
}

function PhonePanel({ locale }: { locale: "en" | "ar" }) {
  const [value, setValue] = React.useState("55 3787 3434");
  return (
    <Panel title="Phone field" titleAr="حقل الهاتف" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "أعلام فيجما · 130:2 · قائمة دول قابلة للتمرير والبحث (SearchableMenu)"
          : "Figma flags · 130:2 · scrollable searchable country menu (SearchableMenu)"}
      </p>
      <PhoneField
        value={value}
        onChange={(e) => setValue(e.target.value)}
        country="SA"
        countries={PHONE_COUNTRIES}
        countrySearchPlaceholder={
          locale === "ar" ? "ابحث عن دولة أو رمز…" : "Search country or code…"
        }
        countryEmptyText={
          locale === "ar" ? "لا توجد نتائج" : "No countries found"
        }
        label={locale === "ar" ? "الهاتف" : "Phone"}
        className="max-w-sm"
      />
      <div className="mt-6 space-y-2">
        <p className="text-xs font-medium text-text-secondary">
          Country Flags · 130:2
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {PHONE_COUNTRIES.map((c) => (
            <div
              key={c.code}
              className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2.5"
            >
              <Flag code={c.code} title={c.name} />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-foreground">
                  {c.name}
                </p>
                <p className="text-[11px] text-text-secondary">
                  {c.code} · {c.dial}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

function ChipsPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Chips" titleAr="الشرائح" locale={locale}>
      <div className="flex flex-wrap gap-2">
        <Chip tone="neutral">Neutral</Chip>
        <Chip tone="primary" selected>
          Primary
        </Chip>
        <Chip tone="info">Info</Chip>
        <Chip tone="success">Success</Chip>
        <Chip tone="warning">Warning</Chip>
        <Chip tone="destructive">Error</Chip>
      </div>
    </Panel>
  );
}

const EMPTY_GALLERY_VARIANTS: {
  illustration:
    | "no-data"
    | "no-results"
    | "no-messages"
    | "empty-cart"
    | "empty-files"
    | "error"
    | "success"
    | "upload"
    | "welcome"
    | "onboarding"
    | "no-connection"
    | "access-denied";
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  actionLabel?: string;
  actionLabelAr?: string;
}[] = [
  {
    illustration: "no-data",
    title: "No data",
    titleAr: "لا توجد بيانات",
    description: "Start by adding a new item.",
    descriptionAr: "ابدأ بإضافة عنصر جديد.",
    actionLabel: "Add",
    actionLabelAr: "إضافة",
  },
  {
    illustration: "no-results",
    title: "No results",
    titleAr: "لا نتائج",
    description: "Try a different search.",
    descriptionAr: "جرّب كلمات بحث أخرى.",
  },
  {
    illustration: "no-messages",
    title: "No messages",
    titleAr: "لا رسائل",
    description: "Your inbox is empty.",
    descriptionAr: "صندوق الوارد فارغ.",
  },
  {
    illustration: "empty-cart",
    title: "Empty cart",
    titleAr: "سلة فارغة",
    description: "Add products to continue.",
    descriptionAr: "أضف منتجات للمتابعة.",
    actionLabel: "Browse",
    actionLabelAr: "تصفح",
  },
  {
    illustration: "empty-files",
    title: "No files",
    titleAr: "لا ملفات",
    description: "Upload your first file.",
    descriptionAr: "ارفع أول ملف.",
    actionLabel: "Upload",
    actionLabelAr: "رفع",
  },
  {
    illustration: "error",
    title: "Something went wrong",
    titleAr: "حدث خطأ",
    description: "Please try again later.",
    descriptionAr: "حاول مرة أخرى لاحقاً.",
    actionLabel: "Retry",
    actionLabelAr: "إعادة",
  },
  {
    illustration: "success",
    title: "All set",
    titleAr: "تم بنجاح",
    description: "Your action completed.",
    descriptionAr: "اكتمل الإجراء بنجاح.",
  },
  {
    illustration: "upload",
    title: "Ready to upload",
    titleAr: "جاهز للرفع",
    description: "Drop files here or browse.",
    descriptionAr: "أسقط الملفات هنا أو تصفح.",
    actionLabel: "Choose files",
    actionLabelAr: "اختر ملفات",
  },
  {
    illustration: "welcome",
    title: "Welcome",
    titleAr: "مرحباً",
    description: "Let’s get you started.",
    descriptionAr: "لنبدأ معاً.",
    actionLabel: "Continue",
    actionLabelAr: "متابعة",
  },
  {
    illustration: "onboarding",
    title: "Onboarding",
    titleAr: "التهيئة",
    description: "A short tour of key features.",
    descriptionAr: "جولة قصيرة على المزايا الأساسية.",
  },
  {
    illustration: "no-connection",
    title: "No connection",
    titleAr: "لا اتصال",
    description: "Check your network and retry.",
    descriptionAr: "تحقق من الشبكة ثم أعد المحاولة.",
    actionLabel: "Retry",
    actionLabelAr: "إعادة",
  },
  {
    illustration: "access-denied",
    title: "Access denied",
    titleAr: "الوصول مرفوض",
    description: "You don’t have permission.",
    descriptionAr: "ليست لديك صلاحية لهذا المحتوى.",
  },
];

function EmptyPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Empty states" titleAr="حالات فارغة" locale={locale}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {EMPTY_GALLERY_VARIANTS.map((item) => (
          <EmptyState
            key={item.illustration}
            illustration={item.illustration}
            title={locale === "ar" ? item.titleAr : item.title}
            description={
              locale === "ar" ? item.descriptionAr : item.description
            }
            actionLabel={
              item.actionLabel
                ? locale === "ar"
                  ? item.actionLabelAr
                  : item.actionLabel
                : undefined
            }
            onAction={item.actionLabel ? () => undefined : undefined}
          />
        ))}
      </div>
    </Panel>
  );
}

function TablesPanel({ locale }: { locale: "en" | "ar" }) {
  const [page, setPage] = React.useState(1);
  return (
    <Panel title="Tables & pagination" titleAr="الجداول والترقيم" locale={locale}>
      <p className="text-xs text-muted-foreground">
        DataTable · Pagination — Figma Overview 88:2417 / 88:2317
      </p>
      <div className="space-y-6">
        <DataTable
          locale={locale}
          columns={dataTableDemoColumns}
          data={[...dataTableDemoRows]}
        />
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            {locale === "ar" ? "هيكل تحميل" : "Loading skeleton"}
          </p>
          <DataTable
            locale={locale}
            columns={dataTableDemoColumns}
            data={[]}
            loading
          />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">Pagination</p>
          <Pagination
            locale={locale}
            page={page}
            totalPages={12}
            onPageChange={setPage}
          />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            {locale === "ar" ? "ذرّات الجدول" : "Table primitives"}
          </p>
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-11 w-40" />
            <Skeleton className="h-[52px] w-40" />
          </div>
        </div>
      </div>
    </Panel>
  );
}

function StepperPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Stepper" titleAr="مكونات الخطوات" locale={locale}>
      <p className="text-xs text-muted-foreground">
        Stepper · StepperVertical · OnboardingStepper — 88:2105 / 88:2140 /
        88:3656
      </p>
      <div className="space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-medium text-text-secondary">
            {locale === "ar" ? "أفقي" : "Horizontal"}
          </p>
          <Stepper
            locale={locale}
            orientation="horizontal"
            activeStep={1}
            steps={stepperDemoSteps}
          />
          <Stepper
            locale={locale}
            orientation="horizontal"
            activeStep={2}
            steps={stepperDemoSteps}
          />
        </div>
        <div className="space-y-3">
          <p className="text-xs font-medium text-text-secondary">
            {locale === "ar" ? "عمودي" : "Vertical"}
          </p>
          <div className="flex flex-wrap gap-6">
            <Stepper
              locale={locale}
              orientation="vertical"
              activeStep={1}
              steps={stepperVerticalDemoSteps}
            />
            <Stepper
              locale={locale}
              orientation="vertical"
              activeStep={3}
              steps={stepperVerticalDemoSteps}
            />
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-xs font-medium text-text-secondary">
            OnboardingStepper
          </p>
          <div className="flex flex-wrap gap-6">
            <OnboardingStepper locale={locale} activeStep={1} />
            <OnboardingStepper locale={locale} activeStep={2} />
            <OnboardingStepper locale={locale} activeStep={3} />
          </div>
        </div>
      </div>
    </Panel>
  );
}

function SkeletonsPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Skeletons" titleAr="هياكل التحميل" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "Figma Skeleton 74:406 · Overview 88:1590 — Line / Circle / Block / Card + List / Shell"
          : "Figma Skeleton 74:406 · Overview 88:1590 — Line / Circle / Block / Card + List / Shell"}
      </p>
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            {locale === "ar" ? "ذرات Figma" : "Figma kinds"}
          </p>
          <div className="flex flex-wrap items-end gap-4">
            <Skeleton kind="line" />
            <Skeleton kind="line" className="w-[160px]" />
            <Skeleton kind="circle" />
            <Skeleton kind="block" />
            <SkeletonCard />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            {locale === "ar" ? "صف قائمة" : "List item"}
          </p>
          <div className="space-y-2">
            <SkeletonListItem />
            <SkeletonListItem />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            {locale === "ar" ? "هيكل صفحة / شريط" : "Shell chrome"}
          </p>
          <SkeletonShell />
        </div>
      </div>
    </Panel>
  );
}

function ShellsPanel({
  locale,
  theme,
  onLocaleChange,
  onThemeChange,
}: {
  locale: "en" | "ar";
  theme: "light" | "dark";
  onLocaleChange: (next: "en" | "ar") => void;
  onThemeChange: (next: "light" | "dark") => void;
}) {
  return (
    <Panel title="Shell atoms" titleAr="ذرات الهيكل" locale={locale}>
      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            {locale === "ar"
              ? "StatusBar — مساحة تخطيط فقط (بدون ساعة/إشارات)"
              : "StatusBar — layout spacer only (no clock/signal)"}
          </p>
          <div className="overflow-hidden rounded-xl border border-border">
            <StatusBar />
            <StatusBar tone="dark" />
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-border">
          <p className="border-b border-border px-3 py-2 text-xs font-medium text-text-secondary">
            {locale === "ar"
              ? "AppTabBar / BottomNav — كلاسيكي صلب (85:91)"
              : "AppTabBar / BottomNav — classic solid (85:91)"}
          </p>
          <AppTabBar locale={locale} activeTab="home" />
        </div>
        <div className="overflow-hidden rounded-xl border border-border">
          <p className="border-b border-border px-3 py-2 text-xs font-medium text-text-secondary">
            {locale === "ar"
              ? "GlassFloatingNav — زجاج حقيقي (blur) فوق صورة"
              : "GlassFloatingNav — real glass (blur) over photo"}
          </p>
          {/* Busy backdrop so backdrop-filter blur is visibly frosted */}
          <div
            className="relative bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(120deg, hsl(var(--ui-primary-200) / 0.55), hsl(var(--ui-secondary-200) / 0.45)), url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=60)",
            }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--ui-primary-100)/0.5),transparent_55%),radial-gradient(circle_at_80%_70%,hsl(var(--ui-secondary-100)/0.45),transparent_50%)]" />
            <div className="relative pt-16">
              <GlassFloatingNav locale={locale} activeTab="home" />
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[390px] overflow-hidden rounded-2xl border border-border">
          <AppShell
            maxWidth={390}
            locale={locale}
            direction={locale === "ar" ? "rtl" : "ltr"}
            navVariant="glass"
            appBarProps={{ title: "Home", titleAr: "الرئيسية", showBack: false }}
            className="min-h-[420px] h-[420px] shadow-none"
          >
            <div
              className="min-h-[280px] rounded-xl bg-cover bg-center p-4"
              style={{
                backgroundImage:
                  "linear-gradient(160deg, hsl(var(--ui-primary-100) / 0.7), hsl(var(--ui-info-100) / 0.5)), url(https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=60)",
              }}
            >
              <p className="rounded-lg bg-background-paper/70 px-3 py-2 text-sm text-foreground backdrop-blur-sm">
                {locale === "ar"
                  ? "المحتوى خلف الشريط الزجاجي — يجب أن يظهر التمويه."
                  : "Content behind the glass bar — blur should read clearly."}
              </p>
            </div>
          </AppShell>
        </div>
        <div className="overflow-hidden rounded-xl border border-border">
          <WebTopNav
            locale={locale}
            auth="guest"
            theme={theme}
            onLocaleClick={() =>
              onLocaleChange(locale === "en" ? "ar" : "en")
            }
            onThemeClick={() =>
              onThemeChange(theme === "light" ? "dark" : "light")
            }
          />
        </div>
        <div className="overflow-hidden rounded-xl border border-border">
          <WebTopNav
            locale={locale}
            auth="signedIn"
            theme={theme}
            onLocaleClick={() =>
              onLocaleChange(locale === "en" ? "ar" : "en")
            }
            onThemeClick={() =>
              onThemeChange(theme === "light" ? "dark" : "light")
            }
          />
        </div>
        <div className="overflow-hidden rounded-xl border border-border">
          <DashboardHeader locale={locale} title="Overview" titleAr="نظرة عامة" />
        </div>
        <div className="mx-auto max-w-[390px] overflow-hidden rounded-2xl border border-border">
          <AppShell
            maxWidth={390}
            locale={locale}
            direction={locale === "ar" ? "rtl" : "ltr"}
            navVariant="classic"
            appBarProps={{ title: "Home", titleAr: "الرئيسية", showBack: false }}
            className="min-h-[420px] h-[420px] shadow-none"
          >
            <p className="text-sm text-text-secondary">
              {locale === "ar"
                ? "معاينة AppShell الكلاسيكي مع مساحة StatusBar + AppTabBar."
                : "Framed classic AppShell with StatusBar spacer + AppTabBar."}
            </p>
          </AppShell>
        </div>
        <AppBar locale={locale} title="Overview" titleAr="نظرة عامة" />
      </div>
    </Panel>
  );
}

function AuthBrandPanel({ locale }: { locale: "en" | "ar" }) {
  const [authOpen, setAuthOpen] = React.useState(false);
  const [loginMode, setLoginMode] = React.useState<"phone" | "otp" | "email" | "error">(
    "phone",
  );
  const [onboardingStep, setOnboardingStep] = React.useState<1 | 2 | 3>(1);

  return (
    <Panel title="Auth & brand" titleAr="المصادقة والعلامة" locale={locale}>
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            LogoWordmark / LogoAppIcon
          </p>
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-background-paper p-4">
            <LogoWordmark locale={locale} tone="onLight" />
            <div className="rounded-lg bg-primary-main px-3 py-2">
              <LogoWordmark locale={locale} tone="onDark" />
            </div>
            <LogoAppIcon tone="primary" size="md" />
            <LogoAppIcon tone="onDark" size="md" className="bg-primary-main" />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            SocialIcon · NavLink
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <SocialIcon provider="google" />
            <SocialIcon provider="apple" />
            <SocialIcon provider="facebook" />
            <div className="flex gap-4 rounded-lg border border-border px-3 py-2">
              <NavLink locale={locale} active />
              <NavLink
                locale={locale}
                label="Pricing"
                labelAr="الأسعار"
                active={false}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            OnboardingStepper / OnboardingContent
          </p>
          <div className="flex flex-wrap items-start gap-4">
            <div className="space-y-2 rounded-xl border border-border p-3">
              <OnboardingStepper
                locale={locale}
                activeStep={onboardingStep}
              />
              <div className="flex gap-1">
                {([1, 2, 3] as const).map((s) => (
                  <Button
                    key={s}
                    size="sm"
                    variant={onboardingStep === s ? "default" : "outline"}
                    onClick={() => setOnboardingStep(s)}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>
            <OnboardingContent
              locale={locale}
              step={onboardingStep}
              onContinue={() =>
                setOnboardingStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s))
              }
            />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            AuthIconBadge · LoginContent · AuthDialog
          </p>
          <div className="flex flex-wrap items-start gap-4">
            <AuthIconBadge kind="mail" />
            <AuthIconBadge kind="error" />
            <LoginContent
              locale={locale}
              mode={loginMode}
              header="wordmark"
              onModeChange={setLoginMode}
              className="max-w-[360px]"
            />
            <div className="space-y-2">
              <Button onClick={() => setAuthOpen(true)}>
                {locale === "ar" ? "فتح AuthDialog" : "Open AuthDialog"}
              </Button>
              <AuthDialog
                locale={locale}
                open={authOpen}
                onOpenChange={setAuthOpen}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            Page frames · Login / LoginWeb / Onboarding
          </p>
          <div className="flex flex-wrap items-start gap-4">
            <LoginPage locale={locale} mode="phone" framed />
            <div className="w-full max-w-[640px] overflow-hidden rounded-xl border border-border">
              <div className="origin-top-left scale-[0.55]">
                <LoginWebPage locale={locale} mode="phone" />
              </div>
            </div>
            <OnboardingPage locale={locale} step={onboardingStep} framed />
            <LoginWebContent locale={locale} mode="phone" className="max-w-[320px] rounded-xl border border-border p-4" />
          </div>
        </div>
      </div>
    </Panel>
  );
}

function DomainCardsPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Domain cards" titleAr="بطاقات المجال" locale={locale}>
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            RatingsSummary · 54:309
          </p>
          <RatingsSummary locale={locale} />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            ListingCard · 80:49
          </p>
          <div className="flex flex-wrap gap-3">
            <ListingCard locale={locale} layout="vertical" />
            <ListingCard locale={locale} layout="horizontal" />
            <ListingCard locale={locale} layout="compact" />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            BookingCard · 46:6
          </p>
          <div className="flex flex-wrap gap-3">
            <BookingCard locale={locale} status="confirmed" />
            <BookingCard locale={locale} status="pending" />
            <BookingCard locale={locale} status="cancelled" />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            ReviewCard · 80:149
          </p>
          <ReviewCard locale={locale} />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            PromoCard · 80:177
          </p>
          <div className="flex flex-wrap gap-3">
            <PromoCard locale={locale} />
            <PromoCard locale={locale} selected />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            HostCard · 80:211
          </p>
          <HostCard locale={locale} />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            WalletCard · 80:225
          </p>
          <WalletCard locale={locale} />
        </div>
      </div>
    </Panel>
  );
}

function ChartsPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Charts" titleAr="الرسوم البيانية" locale={locale}>
      <div className="space-y-6">
        <ChartBar locale={locale} items={chartBarDemoItems} title="Bar" titleAr="شريطي" />
        <ChartColumn
          locale={locale}
          data={chartColumnDemoData}
          title="Column"
          titleAr="أعمدة"
        />
        <ChartLine
          locale={locale}
          data={chartLineDemoData}
          title="Line"
          titleAr="خطي"
        />
        <ChartPie
          locale={locale}
          slices={chartPieDemoSlices}
          title="Category share"
          titleAr="توزيع الفئات"
        />
        <ChartDonut
          locale={locale}
          slices={chartDonutDemoSlices}
          title="Total volume"
          titleAr="إجمالي الحجوزات"
        />
        <div className="space-y-2 rounded-xl border border-border bg-background-paper p-4">
          <p className="text-sm font-semibold">
            {locale === "ar" ? "شرارة الاتجاه" : "Sparklines"}
          </p>
          <div className="flex flex-wrap items-end gap-4">
            <div className="space-y-1">
              <p className="text-[11px] text-text-secondary">Primary</p>
              <ChartSparkline
                tone="primary"
                values={chartSparklineDemoValues.primary}
              />
            </div>
            <div className="space-y-1">
              <p className="text-[11px] text-text-secondary">Positive</p>
              <ChartSparkline
                tone="positive"
                values={chartSparklineDemoValues.positive}
              />
            </div>
            <div className="space-y-1">
              <p className="text-[11px] text-text-secondary">Negative</p>
              <ChartSparkline
                tone="negative"
                values={chartSparklineDemoValues.negative}
              />
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold">
            {locale === "ar"
              ? "فجوات ApexCharts (مرجع الأنواع)"
              : "ApexCharts gaps (type reference)"}
          </p>
          <p className="text-xs text-muted-foreground">
            {locale === "ar"
              ? "أنواع المرجع غير المغطاة نظيفاً بـ Chart.js — مغلفة بـ Apex + توكنات Starter."
              : "Reference types Chart.js cannot cover cleanly — wrapped with Apex + Starter tokens."}
          </p>
          <ChartApexGapsSlot locale={locale} />
        </div>
      </div>
    </Panel>
  );
}

function SettingsGalleryPanel({ locale }: { locale: "en" | "ar" }) {
  const [enChecked, setEnChecked] = React.useState(true);
  const [arChecked, setArChecked] = React.useState(false);
  const [push, setPush] = React.useState(true);

  return (
    <Panel title="Settings" titleAr="الإعدادات" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "Slot / SettingListItem · 139:972 · SettingsContent"
          : "Slot / SettingListItem · 139:972 · SettingsContent"}
      </p>
      <div className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            SettingsSlot · 139:972
          </p>
          <SettingsSlot
            enChecked={enChecked}
            onEnCheckedChange={setEnChecked}
            arChecked={arChecked}
            onArCheckedChange={setArChecked}
          />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            SettingsContent
          </p>
          <SettingsContent
            locale={locale}
            pushEnabled={push}
            onPushEnabledChange={setPush}
          />
        </div>
      </div>
    </Panel>
  );
}

function BottomSheetGalleryPanel({ locale }: { locale: "en" | "ar" }) {
  const [open, setOpen] = React.useState(false);
  const [openIcon, setOpenIcon] = React.useState(false);

  return (
    <Panel title="Bottom sheet" titleAr="الورقة السفلية" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "Slot / BottomSheet · 139:994 · set 80:299"
          : "Slot / BottomSheet · 139:994 · set 80:299"}
      </p>
      <div className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            BottomSheetSlot · 139:994
          </p>
          <BottomSheetSlot />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            BottomSheetPanel · static
          </p>
          <div className="flex flex-wrap gap-4">
            <BottomSheetPanel locale={locale} showIcon={false} />
            <BottomSheetPanel locale={locale} showIcon />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            BottomSheet · modal
          </p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={() => setOpen(true)}>
              {locale === "ar" ? "فتح بدون أيقونة" : "Open (no icon)"}
            </Button>
            <Button type="button" onClick={() => setOpenIcon(true)}>
              {locale === "ar" ? "فتح مع أيقونة" : "Open (with icon)"}
            </Button>
          </div>
          <BottomSheet
            locale={locale}
            open={open}
            onOpenChange={setOpen}
            showIcon={false}
          />
          <BottomSheet
            locale={locale}
            open={openIcon}
            onOpenChange={setOpenIcon}
            showIcon
          />
        </div>
      </div>
    </Panel>
  );
}

function PatternsGalleryPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Patterns" titleAr="الأنماط" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "Tour AuthPattern · 340:8666 · شبكة + نقاط + قناع"
          : "Tour AuthPattern · 340:8666 · grid + stars + mask"}
      </p>
      <div className="space-y-8">
        <AuthPatternSlot />
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            PatternDemo kinds
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ["grid", "Grid only"],
                ["stars", "Stars only"],
                ["gridStars", "Grid + stars"],
                ["auth", "Auth (masked)"],
              ] as const
            ).map(([kind, label]) => (
              <div key={kind} className="space-y-1">
                <p className="text-[11px] text-text-secondary">{label}</p>
                <PatternDemo kind={kind} tone="onLight" locale={locale} />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="text-[11px] text-text-secondary">OnBrand · EN</p>
              <PatternDemo kind="auth" tone="onBrand" locale="en" />
            </div>
            <div className="space-y-1">
              <p className="text-[11px] text-text-secondary">OnBrand · AR</p>
              <PatternDemo kind="auth" tone="onBrand" locale="ar" />
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}

function AdsCarouselGalleryPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Ads carousel" titleAr="إعلانات" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "Tour AdsSlider · 376:11134 · Carousel + AdsAnnouncement"
          : "Tour AdsSlider · 376:11134 · Carousel + AdsAnnouncement"}
      </p>
      <div className="space-y-8">
        <AdsSliderSlot />
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            AdsAnnouncement · static tones
          </p>
          <div className="flex flex-wrap gap-3">
            {adsAnnouncementDemo.map((item) => (
              <AdsAnnouncement key={item.tone} locale={locale} item={item} />
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            AdsSlider · live ({locale.toUpperCase()})
          </p>
          <AdsSlider locale={locale} />
        </div>
      </div>
    </Panel>
  );
}

function EmblaCarouselGalleryPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Embla carousel" titleAr="كاروسيل Embla" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "امتداد Carousel الحالي · Embla opts/plugins · بدون محرك ثانٍ"
          : "Extends shared Carousel · Embla opts/plugins · no second engine"}
      </p>
      <CarouselPatternsSlot locale={locale} />
    </Panel>
  );
}

function MotionGalleryPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Motion" titleAr="موشن" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "Motion for React · import من @starter-monoropo/ui/lib/motion · يحترم تقليل الحركة"
          : "Motion for React · import from @starter-monoropo/ui/lib/motion · respects reduced motion"}
      </p>
      <MotionPatternsSlot locale={locale} />
    </Panel>
  );
}

function MegaMenuGalleryPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Mega menu" titleAr="قائمة عملاقة" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "أفقي بمنتجات · قوائم منسدلة بسيطة · منبثق قصير · درج جوال · طي هرمي (ليس الدرج) · شارات +12"
          : "Horizontal + products · simple dropdowns · short flyout · mobile Drawer · hierarchical collapse (not drawer) · badges +12"}
      </p>
      <MegaMenuPatternsSlot locale={locale} />
    </Panel>
  );
}

function RichTextGalleryPanel({ locale }: { locale: "en" | "ar" }) {
  return (
    <Panel title="Rich text" titleAr="نص غني" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "TipTap للكتابة · react-markdown للعرض · نثر موحّد + CodeBlock"
          : "TipTap for authoring · react-markdown for display · shared prose + CodeBlock"}
      </p>
      <RichTextPatternsSlot locale={locale} />
    </Panel>
  );
}

function P3UtilitiesPanel({ locale }: { locale: "en" | "ar" }) {
  const [notif, setNotif] = React.useState(true);
  return (
    <Panel title="P3 utilities" titleAr="أدوات الأولوية المنخفضة" locale={locale}>
      <p className="text-xs text-muted-foreground">
        {locale === "ar"
          ? "Shape · BadgeDot · AvatarLegacy · Price/Rating · Walktour · ColorUtility · Paper · SettingListItem"
          : "Shape · BadgeDot · AvatarLegacy · Price/Rating · Walktour · ColorUtility · Paper · SettingListItem"}
      </p>
      <div className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">Shape</p>
          <div className="flex flex-wrap items-end gap-4">
            <Shape kind="header" className="w-40" />
            <Shape kind="bg" className="size-24" />
            <Shape kind="blob" className="size-24" />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">BadgeDot</p>
          <div className="flex flex-wrap items-center gap-3">
            {(
              ["primary", "error", "success", "neutral"] as const
            ).map((tone) => (
              <React.Fragment key={tone}>
                <BadgeDot tone={tone} size="sm" />
                <BadgeDot tone={tone} size="md" />
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">AvatarLegacy</p>
          <div className="flex flex-wrap items-end gap-3">
            <AvatarLegacy size={24} initials="AB" />
            <AvatarLegacy size={32} initials="AB" />
            <AvatarLegacy size={40} initials="AB" />
            <AvatarLegacy size={56} initials="AB" />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            PriceButton / RatingButton
          </p>
          <div className="flex flex-wrap gap-3">
            <PriceButton locale={locale} />
            <RatingButton locale={locale} />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">Walktour</p>
          <div className="flex flex-wrap gap-4">
            <Walktour locale={locale} step={1} />
            <Walktour locale={locale} step={3} />
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">ColorUtility</p>
          <div className="flex flex-wrap gap-4">
            <ColorUtility mode="light" />
            <div className="dark rounded-xl">
              <ColorUtility mode="dark" />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">Paper</p>
          <div className="flex flex-wrap gap-3">
            <Paper elevation={0} variant="outlined" className="min-h-24 w-40">
              <p className="text-[13px] font-semibold">Elevation 0</p>
              <p className="text-xs text-text-secondary">Outlined</p>
            </Paper>
            <Paper elevation={1} variant="filled" className="min-h-24 w-40">
              <p className="text-[13px] font-semibold">Elevation 1</p>
              <p className="text-xs text-text-secondary">Filled</p>
            </Paper>
            <Paper elevation={2} variant="outlined" className="min-h-24 w-40">
              <p className="text-[13px] font-semibold">Elevation 2</p>
              <p className="text-xs text-text-secondary">Outlined</p>
            </Paper>
            <Paper elevation={3} variant="filled" className="min-h-24 w-40">
              <p className="text-[13px] font-semibold">Elevation 3</p>
              <p className="text-xs text-text-secondary">Filled</p>
            </Paper>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">
            SettingListItem
          </p>
          <div className="space-y-2">
            <SettingListItem
              locale={locale}
              type="toggle"
              checked={notif}
              onCheckedChange={setNotif}
            />
            <SettingListItem locale={locale} type="value" />
            <SettingListItem locale={locale} type="chevron" />
            <SettingListItem locale={locale} type="badge" />
          </div>
        </div>
      </div>
    </Panel>
  );
}

function CategoryContent({
  id,
  locale,
  theme,
  onLocaleChange,
  onThemeChange,
}: {
  id: CategoryId;
  locale: "en" | "ar";
  theme: "light" | "dark";
  onLocaleChange: (next: "en" | "ar") => void;
  onThemeChange: (next: "light" | "dark") => void;
}) {
  switch (id) {
    case "tokens":
      return <TokensPanel locale={locale} />;
    case "icons":
      return <IconsPanel locale={locale} />;
    case "calendar":
      return <CalendarPanel locale={locale} />;
    case "phone":
      return <PhonePanel locale={locale} />;
    case "chips":
      return <ChipsPanel locale={locale} />;
    case "empty":
      return <EmptyPanel locale={locale} />;
    case "skeletons":
      return <SkeletonsPanel locale={locale} />;
    case "tables":
      return <TablesPanel locale={locale} />;
    case "stepper":
      return <StepperPanel locale={locale} />;
    case "shells":
      return (
        <ShellsPanel
          locale={locale}
          theme={theme}
          onLocaleChange={onLocaleChange}
          onThemeChange={onThemeChange}
        />
      );
    case "charts":
      return <ChartsPanel locale={locale} />;
    case "domain":
      return <DomainCardsPanel locale={locale} />;
    case "authBrand":
      return <AuthBrandPanel locale={locale} />;
    case "p3":
      return <P3UtilitiesPanel locale={locale} />;
    case "settings":
      return <SettingsGalleryPanel locale={locale} />;
    case "sheets":
      return <BottomSheetGalleryPanel locale={locale} />;
    case "patterns":
      return <PatternsGalleryPanel locale={locale} />;
    case "ads":
      return <AdsCarouselGalleryPanel locale={locale} />;
    case "carousel":
      return <EmblaCarouselGalleryPanel locale={locale} />;
    case "motion":
      return <MotionGalleryPanel locale={locale} />;
    case "megaMenu":
      return <MegaMenuGalleryPanel locale={locale} />;
    case "richText":
      return <RichTextGalleryPanel locale={locale} />;
    default:
      return null;
  }
}

export default function ComponentsGalleryPage() {
  const { user, loading, logout, isDemo } = useAuth();
  const shell = useShellVariant();
  const [locale, setLocale] = React.useState<"en" | "ar">("en");
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [active, setActive] = React.useState<CategoryId>("tokens");

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [theme, locale]);

  const category =
    CATEGORIES.find((c) => c.id === active) ??
    CATEGORIES[0] ??
    ({
      id: "tokens",
      label: "Tokens",
      labelAr: "التوكنات",
      icon: Star,
    } as const);

  const sidebarItems = CATEGORIES.map((c) => ({
    id: c.id,
    label: c.label,
    labelAr: c.labelAr,
    icon: c.icon,
    active: c.id === active,
  }));

  const toolbar = (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <Button
        size="sm"
        variant={theme === "light" ? "default" : "outline"}
        className={
          theme === "light" ? "text-primary-contrast hover:text-primary-contrast" : undefined
        }
        onClick={() => setTheme("light")}
      >
        Light
      </Button>
      <Button
        size="sm"
        variant={theme === "dark" ? "default" : "outline"}
        className={
          theme === "dark" ? "text-primary-contrast hover:text-primary-contrast" : undefined
        }
        onClick={() => setTheme("dark")}
      >
        Dark
      </Button>
      <Button
        size="sm"
        variant={locale === "en" ? "default" : "outline"}
        className={
          locale === "en" ? "text-primary-contrast hover:text-primary-contrast" : undefined
        }
        onClick={() => setLocale("en")}
      >
        EN
      </Button>
      <Button
        size="sm"
        variant={locale === "ar" ? "default" : "outline"}
        className={
          locale === "ar" ? "text-primary-contrast hover:text-primary-contrast" : undefined
        }
        onClick={() => setLocale("ar")}
      >
        AR
      </Button>
      <span className="ms-auto text-xs text-muted-foreground">
        {isDemo
          ? locale === "ar"
            ? "وضع تجريبي"
            : "Demo mode"
          : user?.email}
      </span>
      <Button size="sm" variant="ghost" onClick={() => void logout()}>
        {locale === "ar" ? "خروج" : "Logout"}
      </Button>
      <Button size="sm" variant="outline" asChild>
        <Link href="/dashboard">{locale === "ar" ? "لوحة التحكم" : "Dashboard"}</Link>
      </Button>
    </div>
  );

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-muted-foreground">
        Loading…
      </div>
    );
  }

  // Soft allow: middleware already gates; demo or session user may be present
  const content = (
    <>
      {toolbar}
      <header className="mb-4">
        <h1 className="text-2xl font-semibold tracking-tight">
          {locale === "ar" ? "معرض المكوّنات" : "Components"}
        </h1>
        <p className="text-sm text-text-secondary">
          {locale === "ar"
            ? "تصفّح المكوّنات المنفَّذة ومقارنتها مع Figma Overview."
            : "Browse implemented components and compare with the Figma Overview."}
        </p>
      </header>
      <CategoryContent
        id={active}
        locale={locale}
        theme={theme}
        onLocaleChange={setLocale}
        onThemeChange={setTheme}
      />
    </>
  );

  const mobileTabs = CATEGORIES.slice(0, 4).map((c) => ({
    id: c.id,
    label: c.label,
    labelAr: c.labelAr,
    icon: c.icon,
  }));

  return (
    <ProductLayout
      appShell={{
        locale,
        direction: locale === "ar" ? "rtl" : "ltr",
        navVariant: "glass",
        glassTabs: mobileTabs,
        activeTab: mobileTabs.some((t) => t.id === active) ? active : "tokens",
        onTabChange: (id) => setActive(id as CategoryId),
        appBarProps: {
          title: category.label,
          titleAr: category.labelAr,
          showBack: false,
          showBell: false,
        },
      }}
      webShell={{
        layout: "dashboard",
        locale,
        direction: locale === "ar" ? "rtl" : "ltr",
        brand: "Starter",
        brandAr: "ستارتر",
        auth: "signedIn",
        theme,
        onThemeClick: () => setTheme((t) => (t === "light" ? "dark" : "light")),
        onLocaleClick: () => setLocale((l) => (l === "en" ? "ar" : "en")),
      }}
      sidebar={
        <HostSidebar
          locale={locale}
          brand="Components"
          brandAr="المكوّنات"
          items={sidebarItems}
          onNavigate={(id) => setActive(id as CategoryId)}
          className="min-h-[calc(100vh-4rem)] rounded-none border-y-0 border-s-0"
        />
      }
    >
      {shell === "app" ? (
        <div className="space-y-3">
          <div className="flex gap-1 overflow-x-auto pb-1">
            {CATEGORIES.map((c) => (
              <Chip
                key={c.id}
                tone={c.id === active ? "primary" : "neutral"}
                selected={c.id === active}
                onClick={() => setActive(c.id)}
                className="shrink-0 cursor-pointer"
              >
                {locale === "ar" ? c.labelAr : c.label}
              </Chip>
            ))}
          </div>
          {toolbar}
          <CategoryContent
            id={active}
            locale={locale}
            theme={theme}
            onLocaleChange={setLocale}
            onThemeChange={setTheme}
          />
        </div>
      ) : (
        <div className="p-6">{content}</div>
      )}
    </ProductLayout>
  );
}
