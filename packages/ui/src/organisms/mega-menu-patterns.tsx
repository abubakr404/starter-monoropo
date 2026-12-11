"use client";

import * as React from "react";
import {
  Atom,
  ChartBar,
  Confetti,
  Images,
  House,
  List as ListIcon,
  EnvelopeSimple,
  Headphones,
} from "@phosphor-icons/react";
import { Badge } from "../atoms/badge";
import { Button } from "../atoms/button";
import { Separator } from "../atoms/separator";
import { LogoWordmark } from "../atoms/logo-wordmark";
import { cn } from "../lib/utils";
import {
  MegaMenuHorizontal,
  MegaMenuMobile,
  MegaMenuMobileCollapse,
  MegaMenuVertical,
  type MegaMenuItemData,
  type MegaMenuProps,
} from "./mega-menu";

const ARR_1 = [
  { title: "Metallic processing machinery", path: "#" },
  { title: "Machinery for food, beverage & cereal", path: "#" },
  { title: "Laser equipment", path: "#" },
  { title: "Mould", path: "#" },
  { title: "Textile machinery & parts", path: "#" },
  { title: "Cutting & fold-bend machine", path: "#" },
  { title: "Paper machinery", path: "#" },
  { title: "Rubber machinery", path: "#" },
];

const ARR_2 = [
  { title: "Plastic machinery", path: "#" },
  { title: "Woodworking machinery", path: "#" },
  { title: "Blow molding machine", path: "#" },
  { title: "Plastic recycling machine", path: "#" },
  { title: "Injection molding machine", path: "#" },
];

const ARR_3 = [
  { title: "Building material making machinery", path: "#" },
  { title: "Lifting equipment", path: "#" },
  { title: "Excavator", path: "#" },
  { title: "Concrete machinery", path: "#" },
  { title: "Stone processing machinery", path: "#" },
];

const ARR_4 = [
  { title: "Agriculture machinery", path: "#" },
  { title: "Livestock machineryfeed", path: "#" },
  { title: "Feed processing machinery", path: "#" },
  { title: "Tiller", path: "#" },
  { title: "Harvesting machine", path: "#" },
];

const ARR_5 = [
  { title: "Cnc machine tools", path: "#" },
  { title: "Lathe", path: "#" },
  { title: "Grinding machine", path: "#" },
  { title: "Drilling machine", path: "#" },
  { title: "Milling machine", path: "#" },
];

const PRODUCT_NAMES = [
  "Nike Air Force 1 NDESTRUKT",
  "Foundations Matte Flip Flop",
  "Nike Air Zoom Pegasus 37 A.I.R. Chaz Bear",
  "Arizona Soft Footbed Sandal",
  "Boston Soft Footbed Sandal",
  "Zoom Freak 2",
  "Gazelle Vintage sneakers",
  "Jordan Delta",
  "Air Jordan XXXV PF",
  "Rod Laver vintage sneakers",
  "Lunar Force 1 Duckboot",
  "Air Jordan XXXV PF Twin",
  "Air Zoom Terra Kiger 7",
  "Air Force 1 Mid '07",
  "Yeezy Boost 350 V2",
  "Air Max 270 React ENG",
];

function productCover(index: number) {
  return `https://picsum.photos/seed/mega-product-${index}/160/160`;
}

const DEMO_SLIDES = Array.from({ length: 16 }, (_, index) => ({
  name: PRODUCT_NAMES[index % PRODUCT_NAMES.length]!,
  coverUrl: productCover(index),
  path: "#",
}));

const HOT_TAGS = [
  { title: "Paper cup", path: "#" },
  { title: "Lotion pump", path: "#" },
  { title: "Brush cutter", path: "#" },
  { title: "Display rack", path: "#" },
  { title: "Glass bottle", path: "#" },
];

const MULTI_CHILDREN = [
  { subheader: "Other machinery & parts", items: ARR_1 },
  { subheader: "Plastic & woodworking", items: ARR_2 },
  { subheader: "Construction machinery", items: ARR_3 },
  { subheader: "Agriculture machinery", items: ARR_4 },
  { subheader: "Machine tools", items: ARR_5 },
];

const FEATURED = {
  eyebrow: "Featured",
  title: "Machinery sourcing week",
  description: "Verified suppliers, ready specs and fast quotes in one place.",
  path: "#",
  cta: "Explore",
};

const SHORT_CHILDREN = [
  {
    items: [
      { title: "Foods", path: "#" },
      { title: "Cosmetics", path: "#" },
      { title: "Clothes", path: "#" },
    ],
  },
];

export const MEGA_MENU_DEMO_ITEMS: MegaMenuItemData[] = [
  {
    title: "Item 1",
    path: "#",
    icon: <House weight="duotone" className="size-[22px]" />,
    slides: DEMO_SLIDES,
    moreLink: { title: "More categories", path: "#" },
    tags: HOT_TAGS,
    children: MULTI_CHILDREN,
  },
  {
    title: "Item 2",
    path: "#",
    icon: <Atom weight="duotone" className="size-[22px]" />,
    featured: FEATURED,
    children: MULTI_CHILDREN,
  },
  {
    title: "Item 3",
    path: "#",
    icon: <ChartBar weight="duotone" className="size-[22px]" />,
    info: <Badge variant="secondary">+3</Badge>,
    children: [{ items: ARR_1 }],
  },
  {
    title: "Item 4",
    path: "#",
    icon: <Confetti weight="duotone" className="size-[22px]" />,
    info: "+72",
    children: SHORT_CHILDREN,
  },
  {
    title: "Item 5",
    path: "#",
    icon: <Images weight="duotone" className="size-[22px]" />,
    info: <Badge variant="secondary">+12</Badge>,
    children: SHORT_CHILDREN,
  },
  {
    title: "Item 6",
    path: "#",
    icon: <Headphones weight="duotone" className="size-[22px]" />,
    children: SHORT_CHILDREN,
  },
  {
    title: "Item 7",
    path: "#",
    icon: <EnvelopeSimple weight="duotone" className="size-[22px]" />,
  },
  {
    title: "Item 8",
    path: "https://www.google.com/",
    icon: <Atom weight="duotone" className="size-[22px]" />,
    disabled: true,
  },
];

export const MEGA_MENU_DEMO_WITH_RENDER: MegaMenuProps["data"] = [
  {
    title: "Item 1",
    path: "#",
    icon: "icon.item1",
    slides: DEMO_SLIDES,
    moreLink: { title: "More categories", path: "#" },
    tags: HOT_TAGS,
    children: MULTI_CHILDREN,
  },
  {
    title: "Item 2",
    path: "#",
    icon: "icon.item2",
    featured: FEATURED,
    children: MULTI_CHILDREN,
  },
  {
    title: "Item 3",
    path: "#",
    icon: "icon.item3",
    info: ["info.item3", "+3"],
    children: [{ items: ARR_1 }],
  },
  {
    title: "Item 4",
    path: "#",
    icon: "icon.item4",
    info: ["info.item4", "+72"],
    children: SHORT_CHILDREN,
  },
  {
    title: "Item 5",
    path: "#",
    icon: "icon.item5",
    info: ["info.item5", "+12"],
    children: SHORT_CHILDREN,
  },
];

/** Horizontal strip focused on simple single-column dropdown. */
export const MEGA_MENU_SIMPLE_DROPDOWN: MegaMenuItemData[] = [
  MEGA_MENU_DEMO_ITEMS[2]!,
  MEGA_MENU_DEMO_ITEMS[4]!,
  MEGA_MENU_DEMO_ITEMS[5]!,
];

/** Vertical short-list flyout demos. */
export const MEGA_MENU_SHORT_FLYOUT: MegaMenuItemData[] = [
  MEGA_MENU_DEMO_ITEMS[3]!,
  MEGA_MENU_DEMO_ITEMS[4]!,
  MEGA_MENU_DEMO_ITEMS[5]!,
  MEGA_MENU_DEMO_ITEMS[6]!,
];

const NAV_ICONS = {
  "icon.item1": <House weight="duotone" className="size-[22px]" />,
  "icon.item2": <Atom weight="duotone" className="size-[22px]" />,
  "icon.item3": <ChartBar weight="duotone" className="size-[22px]" />,
  "icon.item4": <Confetti weight="duotone" className="size-[22px]" />,
  "icon.item5": <Images weight="duotone" className="size-[22px]" />,
};

const NAV_INFO = (val: string) => ({
  "info.item3": <Badge variant="secondary">{val}</Badge>,
  "info.item4": <>{val}</>,
  "info.item5": <Badge variant="secondary">{val}</Badge>,
});

function PatternBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3" data-slot="mega-menu-pattern">
      <p className="text-xs font-medium text-text-secondary">{title}</p>
      {children}
    </div>
  );
}

/** Gallery demos: horizontal mega, simple dropdown, vertical flyout, drawer, collapse. */
export function MegaMenuPatternsSlot({
  locale = "en",
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { locale?: "en" | "ar" }) {
  const direction = locale === "ar" ? "rtl" : "ltr";
  const ar = locale === "ar";

  return (
    <div
      data-slot="mega-menu-patterns"
      data-figma-node="mega-menu-patterns"
      dir={direction}
      className={cn("flex w-full flex-col gap-10", className)}
      {...props}
    >
      <PatternBlock title={ar ? "أفقي · قائمة عملاقة بمنتجات" : "Horizontal · mega with products"}>
        <div className="overflow-visible rounded-2xl border border-border bg-background shadow-ui-sm">
          <div className="flex items-center gap-4 border-b border-border px-4 py-3">
            <p className="shrink-0 text-base font-semibold">
              {ar ? "قائمة أفقية" : "Horizontal menu"}
            </p>
            <MegaMenuHorizontal
              data={MEGA_MENU_DEMO_WITH_RENDER}
              render={{ navIcon: NAV_ICONS, navInfo: NAV_INFO }}
              cssVars={{ "--nav-item-gap": "8px" } as React.CSSProperties}
              className="min-w-0 flex-1 justify-end"
            />
          </div>
          <div className="h-40 bg-background-neutral/40" />
        </div>
      </PatternBlock>

      <PatternBlock title={ar ? "أفقي · قائمة منسدلة بسيطة" : "Horizontal · simple dropdown list"}>
        <div className="overflow-visible rounded-2xl border border-border bg-background shadow-ui-sm">
          <div className="flex items-center gap-4 border-b border-border px-4 py-3">
            <p className="shrink-0 text-base font-semibold">
              {ar ? "قوائم بسيطة" : "Simple lists"}
            </p>
            <MegaMenuHorizontal
              data={MEGA_MENU_SIMPLE_DROPDOWN}
              cssVars={{ "--nav-item-gap": "8px" } as React.CSSProperties}
              className="min-w-0 flex-1 justify-end"
            />
          </div>
          <div className="h-28 bg-background-neutral/40" />
        </div>
      </PatternBlock>

      <PatternBlock title={ar ? "عمودي · منبثق قصير" : "Vertical · short flyout lists"}>
        <div className="flex h-[420px] w-full gap-3">
          <div className="flex w-[280px] shrink-0 flex-col overflow-visible rounded-2xl border border-border bg-background">
            <p className="p-4 text-base font-semibold">{ar ? "قائمة قصيرة" : "Short flyout"}</p>
            <Separator className="mb-2" />
            <MegaMenuVertical
              data={MEGA_MENU_SHORT_FLYOUT}
              columns={1}
              cssVars={
                {
                  "--nav-item-gap": "8px",
                  "--nav-width": "260px",
                  "--nav-dropdown-width": "240px",
                } as React.CSSProperties
              }
            />
          </div>
          <div className="min-w-0 flex-1 rounded-2xl border border-dashed border-border bg-background-neutral/30" />
        </div>
      </PatternBlock>

      <PatternBlock title={ar ? "عمودي · منبثق أعمدة + منتجات" : "Vertical · multi flyout + products"}>
        <div className="flex h-[640px] w-full gap-3">
          <div className="flex w-[280px] shrink-0 flex-col overflow-visible rounded-2xl border border-border bg-background">
            <p className="p-4 text-base font-semibold">{ar ? "قائمة عمودية" : "Vertical menu"}</p>
            <Separator className="mb-2" />
            <MegaMenuVertical
              data={MEGA_MENU_DEMO_ITEMS}
              columns={3}
              slidesToShow={6}
              cssVars={
                {
                  "--nav-item-gap": "8px",
                  "--nav-width": "260px",
                  "--nav-dropdown-width": "900px",
                } as React.CSSProperties
              }
            />
          </div>
          <div className="min-w-0 flex-1 rounded-2xl border border-dashed border-border bg-background-neutral/30" />
        </div>
      </PatternBlock>

      <PatternBlock title={ar ? "جوال · درج (Drawer)" : "Mobile · Drawer"}>
        <MegaMenuMobile
          data={MEGA_MENU_DEMO_ITEMS}
          cssVars={{ "--nav-item-gap": "8px" } as React.CSSProperties}
          slots={{
            button: (
              <Button type="button" variant="default" className="mb-2 self-start">
                <ListIcon weight="bold" className="size-4" />
                {ar ? "قائمة الجوال" : "Mobile menu"}
              </Button>
            ),
            topArea: (
              <div className="border-b border-border px-5 py-4">
                <LogoWordmark locale={locale} />
              </div>
            ),
            bottomArea: (
              <div className="border-t border-border p-4 text-center text-sm font-semibold text-text-secondary">
                Bottom
              </div>
            ),
          }}
        />
      </PatternBlock>

      <PatternBlock
        title={ar ? "جوال · طي هرمي (ليس الدرج)" : "Mobile · hierarchical collapse (not drawer)"}
      >
        <MegaMenuMobileCollapse
          data={MEGA_MENU_DEMO_ITEMS}
          defaultOpenTitles={["Item 1", "Item 3"]}
          cssVars={{ "--nav-item-gap": "4px" } as React.CSSProperties}
          slots={{
            topArea: (
              <div className="border-b border-border px-4 py-3">
                <p className="text-sm font-semibold">
                  {ar ? "قائمة متدرجة" : "Collapse menu"}
                </p>
              </div>
            ),
            bottomArea: (
              <div className="border-t border-border p-3 text-center text-xs font-medium text-text-secondary">
                {ar ? "بدون درج" : "Not a drawer"}
              </div>
            ),
          }}
        />
      </PatternBlock>
    </div>
  );
}
