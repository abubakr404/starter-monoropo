"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { toEasternDigits } from "../lib/locale-digits";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "../molecules/carousel";

export type AdsTone = "primary" | "info" | "success";

export interface AdsAnnouncementItem {
  tone: AdsTone;
  title: string;
  titleAr: string;
  titleLine2?: string;
  titleLine2Ar?: string;
  value: string;
  valueAr?: string;
  caption: string;
  captionAr: string;
}

/** Tour AdsSlider demos `376:11134` — three announcement cards. */
export const adsAnnouncementDemo: AdsAnnouncementItem[] = [
  {
    tone: "primary",
    title: "All bookings",
    titleLine2: "for a full week",
    titleAr: "كل الحجوزات",
    titleLine2Ar: "ولمدة أسبوع",
    value: "99",
    caption: "SAR only",
    captionAr: "ريال فقط",
  },
  {
    tone: "info",
    title: "Weekend getaways",
    titleLine2: "start from",
    titleAr: "عروض نهاية الأسبوع",
    titleLine2Ar: "تبدأ من",
    value: "249",
    caption: "SAR / night",
    captionAr: "ريال / ليلة",
  },
  {
    tone: "success",
    title: "Welcome offer",
    titleLine2: "for new guests",
    titleAr: "عرض ترحيبي",
    titleLine2Ar: "للضيوف الجدد",
    value: "20%",
    valueAr: "٢٠٪",
    caption: "off",
    captionAr: "خصم",
  },
];

const TONE_STYLES: Record<
  AdsTone,
  {
    surface: string;
    title: string;
    value: string;
    caption: string;
    glow: string;
    dot: string;
  }
> = {
  primary: {
    surface: "bg-primary-lighter",
    title: "text-primary-dark",
    value: "text-primary-main",
    caption: "text-primary-dark",
    glow: "bg-primary-main/20",
    dot: "bg-primary-main",
  },
  info: {
    surface: "bg-info-lighter",
    title: "text-info-darker",
    value: "text-info-main",
    caption: "text-info-darker",
    glow: "bg-info-main/25",
    dot: "bg-info-main",
  },
  success: {
    surface: "bg-success-lighter",
    title: "text-success-darker",
    value: "text-success-main",
    caption: "text-success-darker",
    glow: "bg-success-main/25",
    dot: "bg-success-main",
  },
};

export interface AdsAnnouncementProps
  extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  item: AdsAnnouncementItem;
}

/**
 * Tour Ads announcement card — used inside AdsSlider / Carousel.
 * Figma AdsSlider slides under `376:11134`.
 */
export function AdsAnnouncement({
  locale = "en",
  item,
  className,
  ...props
}: AdsAnnouncementProps) {
  const isAr = locale === "ar";
  const tone = TONE_STYLES[item.tone];
  const valueLabel = isAr
    ? (item.valueAr ??
      (item.value.includes("%")
        ? `${toEasternDigits(item.value.replace("%", ""))}٪`
        : toEasternDigits(item.value)))
    : item.value;

  return (
    <div
      data-slot="ads-announcement"
      data-tone={item.tone}
      data-locale={locale}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "relative flex h-[128px] w-full max-w-[335px] items-center gap-3 overflow-hidden rounded-2xl px-5 py-4",
        tone.surface,
        className,
      )}
      {...props}
    >
      {/* Concentric glow behind the value — Figma Glow layers */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-[-76px] size-[240px] rounded-full blur-2xl",
          tone.glow,
          isAr ? "start-[-60px]" : "end-[-60px]",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-[-41px] size-[170px] rounded-full blur-xl",
          tone.glow,
          isAr ? "start-[-25px]" : "end-[-25px]",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-[-6px] size-[100px] rounded-full blur-lg",
          tone.glow,
          isAr ? "start-[10px]" : "end-[10px]",
        )}
      />

      <div className={cn("relative z-[1] min-w-0 flex-1 text-[18px] font-semibold leading-[1.5]", tone.title)}>
        <p>{isAr ? item.titleAr : item.title}</p>
        {(item.titleLine2 || item.titleLine2Ar) ? (
          <p>{isAr ? (item.titleLine2Ar ?? item.titleLine2) : item.titleLine2}</p>
        ) : null}
      </div>
      <div
        className={cn(
          "relative z-[1] flex shrink-0 flex-col leading-[1.5]",
          isAr ? "items-start" : "items-end",
        )}
      >
        <p className={cn("text-[48px] font-bold", tone.value)}>{valueLabel}</p>
        <p className={cn("text-sm font-semibold", tone.caption)}>
          {isAr ? item.captionAr : item.caption}
        </p>
      </div>
    </div>
  );
}

export interface AdsDotsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  count: number;
  active: number;
  tone?: AdsTone;
  onDotSelect?: (index: number) => void;
}

/** Pill active + circle inactive pagination — Tour AdsDots. */
export function AdsDots({
  count,
  active,
  tone = "primary",
  onDotSelect,
  className,
  ...props
}: AdsDotsProps) {
  const activeTone = TONE_STYLES[tone].dot;
  return (
    <div
      data-slot="ads-dots"
      className={cn("flex items-center justify-center gap-2", className)}
      {...props}
    >
      {Array.from({ length: count }).map((_, i) => {
        const isActive = i === active;
        return (
          <button
            key={i}
            type="button"
            aria-label={`Slide ${i + 1}`}
            aria-current={isActive ? "true" : undefined}
            onClick={() => onDotSelect?.(i)}
            className={cn(
              "rounded transition-all",
              isActive
                ? cn("h-2 w-5", activeTone)
                : "size-2 bg-border",
            )}
          />
        );
      })}
    </div>
  );
}

export interface AdsSliderProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  items?: AdsAnnouncementItem[];
  /** Controlled active index (0-based). */
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
}

/**
 * Tour **AdsSlider** `376:11134` — system Carousel of Ads announcements + dots.
 * Built on Embla {@link Carousel}.
 */
export function AdsSlider({
  locale = "en",
  items = adsAnnouncementDemo,
  activeIndex: activeProp,
  onActiveIndexChange,
  className,
  ...props
}: AdsSliderProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [active, setActive] = React.useState(activeProp ?? 0);

  React.useEffect(() => {
    if (activeProp !== undefined) setActive(activeProp);
  }, [activeProp]);

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => {
      const next = api.selectedScrollSnap();
      setActive(next);
      onActiveIndexChange?.(next);
    };
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onActiveIndexChange]);

  React.useEffect(() => {
    if (api && activeProp !== undefined) {
      api.scrollTo(activeProp);
    }
  }, [api, activeProp]);

  const currentTone = items[active]?.tone ?? "primary";

  return (
    <div
      data-slot="ads-slider"
      data-figma-node="376:11134"
      data-locale={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={cn("flex w-full max-w-[375px] flex-col gap-3", className)}
      {...props}
    >
      <Carousel
        setApi={setApi}
        opts={{ align: "center", loop: true, direction: locale === "ar" ? "rtl" : "ltr" }}
        className="w-full"
      >
        <CarouselContent className="-ml-0">
          {items.map((item, i) => (
            <CarouselItem key={i} className="basis-full pl-0">
              <div className="flex justify-center px-5">
                <AdsAnnouncement locale={locale} item={item} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <AdsDots
        count={items.length}
        active={active}
        tone={currentTone}
        onDotSelect={(i) => api?.scrollTo(i)}
      />
    </div>
  );
}

/** Overview slot — EN/AR × Active 1/2/3 static frames for gallery. */
export function AdsSliderSlot({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="ads-slider-slot"
      data-figma-node="376:11134"
      className={cn("flex w-full flex-col gap-3", className)}
      {...props}
    >
      <p className="text-xs font-semibold text-text-secondary">AdsSlider</p>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AdsSlider locale="en" />
        <AdsSlider locale="ar" />
      </div>
    </div>
  );
}
