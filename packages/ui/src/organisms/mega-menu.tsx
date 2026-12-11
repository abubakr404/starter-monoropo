"use client";

import * as React from "react";
import { CaretRight, List as ListIcon } from "@phosphor-icons/react";
import { Button } from "../atoms/button";
import { Separator } from "../atoms/separator";
import { ScrollArea } from "../atoms/scroll-area";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../molecules/carousel";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "../molecules/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../molecules/collapsible";
import { motion, useReducedMotion } from "../lib/motion";
import { useDirection, type UiDirection } from "../lib/direction";
import { cn } from "../lib/utils";

function useMenuDirection(): UiDirection {
  const ctx = useDirection();
  const [docDir, setDocDir] = React.useState<UiDirection>("ltr");
  React.useEffect(() => {
    const dir = document.documentElement.getAttribute("dir");
    if (dir === "rtl" || dir === "ltr") setDocDir(dir);
  }, []);
  // Prefer explicit provider value when consumers wrap with DirectionProvider.
  // Fall back to document dir for gallery/QA pages that only set <html dir>.
  return ctx === "ltr" && docDir === "rtl" ? "rtl" : ctx === "rtl" ? "rtl" : docDir;
}

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type MegaMenuSlide = {
  name: string;
  path: string;
  coverUrl: string;
};

export type MegaMenuChildGroup = {
  subheader?: string;
  items: { title: string; path: string }[];
};

export type MegaMenuItemData = {
  title: string;
  path: string;
  icon?: React.ReactNode;
  info?: React.ReactNode;
  disabled?: boolean;
  children?: MegaMenuChildGroup[];
  slides?: MegaMenuSlide[];
  moreLink?: { title: string; path: string };
  tags?: { title: string; path: string }[];
  /** Brand promo slot rendered beside multi-column lists and at the end of mobile panels. */
  featured?: MegaMenuFeatured;
};

export type MegaMenuFeatured = {
  eyebrow?: string;
  title: string;
  description?: string;
  path: string;
  cta?: string;
};

export type MegaMenuRenderProps = {
  navIcon?: Record<string, React.ReactNode>;
  navInfo?: (val: string) => Record<string, React.ReactElement>;
};

export type MegaMenuSlots = {
  button?: React.ReactElement<{ onClick?: () => void }>;
  topArea?: React.ReactNode;
  bottomArea?: React.ReactNode;
};

export type MegaMenuProps = Omit<React.ComponentProps<"nav">, "children"> & {
  data: MegaMenuItemData[];
  render?: MegaMenuRenderProps;
  slots?: MegaMenuSlots;
  enabledRootRedirect?: boolean;
  /** CSS variable overrides (e.g. --nav-width). */
  cssVars?: React.CSSProperties;
  /** Columns for multi-list masonry. Default 4 (horizontal) / 3 (vertical). */
  columns?: number;
  /** Embla slides visible in product carousel. */
  slidesToShow?: number;
  /** Prefill open accordion keys (mobile collapse demos / QA). */
  defaultOpenTitles?: string[];
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function resolveIcon(
  icon: MegaMenuItemData["icon"],
  render?: MegaMenuRenderProps,
): React.ReactNode {
  if (typeof icon === "string" && render?.navIcon?.[icon]) {
    return render.navIcon[icon];
  }
  return icon ?? null;
}

function resolveInfo(
  info: MegaMenuItemData["info"],
  render?: MegaMenuRenderProps,
): React.ReactNode {
  if (Array.isArray(info) && render?.navInfo) {
    const [key, value] = info;
    return render.navInfo(String(value))[String(key)] ?? null;
  }
  return info ?? null;
}

function isExternal(path: string) {
  return /^https?:\/\//i.test(path);
}

function isMultiList(children?: MegaMenuChildGroup[]) {
  return (children?.length ?? 0) > 1;
}

/**
 * Brand signature defaults shared by every variant. All values resolve to theme
 * tokens so a consumer can restyle the accent, icon tile, or panel via `cssVars`.
 */
const BRAND_VARS = {
  "--nav-accent": "hsl(var(--ui-secondary-main))",
  "--nav-accent-contrast": "hsl(var(--ui-secondary-contrast))",
  "--nav-accent-soft": "var(--ui-secondary-8)",
  "--nav-item-hover-bg": "var(--ui-action-hover)",
  "--nav-item-open-bg": "var(--ui-primary-8)",
  "--nav-item-active-bg": "var(--ui-primary-8)",
  "--nav-item-active-hover-bg": "var(--ui-primary-12)",
  "--nav-icon-tile-size": "32px",
  "--nav-icon-tile-radius": "var(--ui-radius-md)",
  "--nav-icon-tile-bg": "var(--ui-primary-8)",
  "--nav-icon-tile-fg": "hsl(var(--ui-foreground))",
  "--nav-icon-tile-active-bg": "hsl(var(--ui-primary-main))",
  "--nav-icon-tile-active-fg": "hsl(var(--ui-primary-contrast))",
  "--nav-panel-radius": "var(--ui-radius-xl)",
  "--nav-panel-shadow":
    "0 24px 48px -24px var(--ui-primary-32), 0 4px 12px -6px var(--ui-primary-12)",
  "--nav-featured-bg": "hsl(var(--ui-primary-main))",
  "--nav-featured-fg": "hsl(var(--ui-primary-contrast))",
} as React.CSSProperties;

/** Two-bar glyph lifted from the LogoAppIcon plate — the menu's brand mark. */
function MegaBrandMark({ className }: { className?: string }) {
  return (
    <span
      data-slot="mega-menu-brand-mark"
      aria-hidden
      className={cn("inline-flex w-3 shrink-0 flex-col items-start gap-[2px]", className)}
    >
      <span className="h-[3px] w-[58%] rounded-full bg-[var(--nav-accent)]" />
      <span className="h-[3px] w-full rounded-full bg-[var(--nav-accent)]" />
    </span>
  );
}

function MegaFeaturedCard({
  featured,
  onNavigate,
  compact,
}: {
  featured: MegaMenuFeatured;
  onNavigate?: () => void;
  compact?: boolean;
}) {
  return (
    <a
      data-slot="mega-menu-featured"
      href={featured.path}
      onClick={onNavigate}
      className={cn(
        "group/featured relative flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-[var(--nav-panel-radius)] bg-[var(--nav-featured-bg)] text-[var(--nav-featured-fg)] no-underline",
        compact ? "p-4" : "p-5",
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -end-7 -top-7 flex size-24 flex-col items-start justify-center gap-2.5 rounded-[28%] bg-[var(--nav-accent)] p-4 opacity-90 transition-transform duration-300 group-hover/featured:scale-105"
      >
        <span className="h-2.5 w-[58%] rounded-full bg-[var(--nav-featured-bg)] opacity-60" />
        <span className="h-2.5 w-full rounded-full bg-[var(--nav-featured-bg)] opacity-60" />
      </span>
      <span className="relative flex min-w-0 flex-col gap-1.5">
        {featured.eyebrow ? (
          <span className="pe-14 text-[11px] font-bold uppercase tracking-[0.08em] opacity-70">
            {featured.eyebrow}
          </span>
        ) : null}
        <span className="break-words pe-12 text-base font-bold leading-tight">
          {featured.title}
        </span>
        {featured.description ? (
          <span className="mt-1 break-words text-xs leading-relaxed opacity-75">
            {featured.description}
          </span>
        ) : null}
      </span>
      {featured.cta ? (
        <span className="relative inline-flex items-center gap-1 self-start rounded-full bg-[var(--nav-accent)] px-3 py-1.5 text-xs font-semibold text-[var(--nav-accent-contrast)]">
          {featured.cta}
          <CaretRight weight="bold" className="size-3 rtl:rotate-180" />
        </span>
      ) : null}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Shared atoms                                                        */
/* ------------------------------------------------------------------ */

const MegaNavItem = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  {
    item: MegaMenuItemData;
    open?: boolean;
    active?: boolean;
    render?: MegaMenuRenderProps;
    enabledRootRedirect?: boolean;
    onActivate?: () => void;
    /** Accent marker shown while open/active: inline-start rail or bottom underline. */
    indicator?: "rail" | "underline";
    className?: string;
  } & React.HTMLAttributes<HTMLElement>
>(function MegaNavItem(
  {
    item,
    open,
    active,
    render,
    enabledRootRedirect,
    onActivate,
    indicator = "rail",
    className,
    ...props
  },
  ref,
) {
  const hasChild = !!item.children?.length;
  const icon = resolveIcon(item.icon, render);
  const info = resolveInfo(item.info, render);
  const disabled = item.disabled;
  const highlighted = !!(open || active);

  const content = (
    <>
      <span
        data-slot="mega-menu-item-indicator"
        aria-hidden
        data-state={highlighted ? "on" : "off"}
        className={cn(
          "pointer-events-none absolute rounded-full bg-[var(--nav-accent)] transition-[opacity,transform] duration-200",
          indicator === "rail"
            ? "inset-y-2 start-0 w-[3px] origin-center data-[state=off]:scale-y-0"
            : "inset-x-[var(--nav-item-padding-x,8px)] -bottom-px h-[2px] origin-center data-[state=off]:scale-x-0",
          "data-[state=off]:opacity-0",
        )}
      />
      {icon ? (
        <span
          data-slot="mega-menu-item-icon"
          data-state={highlighted ? "on" : "off"}
          className={cn(
            "inline-flex size-[var(--nav-icon-tile-size)] shrink-0 items-center justify-center rounded-[var(--nav-icon-tile-radius)] bg-[var(--nav-icon-tile-bg)] text-[var(--nav-icon-tile-fg)] transition-colors duration-200",
            "[&_svg]:size-[calc(var(--nav-icon-tile-size)*0.58)]",
            "data-[state=on]:bg-[var(--nav-icon-tile-active-bg)] data-[state=on]:text-[var(--nav-icon-tile-active-fg)]",
          )}
        >
          {icon}
        </span>
      ) : null}
      <span
        data-slot="mega-menu-item-title"
        className={cn("flex-1 truncate text-sm font-medium", active && "font-semibold")}
      >
        {item.title}
      </span>
      {info ? (
        <span
          data-slot="mega-menu-item-info"
          className="ms-1 shrink-0 text-xs text-text-secondary"
        >
          {info}
        </span>
      ) : null}
      {hasChild ? (
        <CaretRight
          data-slot="mega-menu-item-arrow"
          weight="bold"
          className="ms-1 size-3.5 shrink-0 opacity-60 rtl:rotate-180"
        />
      ) : null}
    </>
  );

  const stateClass = cn(
    "group/item relative inline-flex w-full min-h-[var(--nav-item-height,40px)] items-center gap-2.5 rounded-[var(--nav-item-radius,0)] px-[var(--nav-item-padding-x,12px)] py-[var(--nav-item-padding-y,8px)] text-start text-foreground transition-colors",
    "hover:bg-[var(--nav-item-hover-bg)]",
    open && "bg-[var(--nav-item-open-bg)] hover:bg-[var(--nav-item-open-bg)]",
    active &&
      "text-primary-main bg-[var(--nav-item-active-bg)] hover:bg-[var(--nav-item-active-hover-bg)]",
    disabled && "pointer-events-none cursor-not-allowed opacity-40",
    className,
  );

  if (hasChild && !enabledRootRedirect) {
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        aria-label={item.title}
        aria-expanded={open}
        disabled={disabled}
        className={stateClass}
        onClick={onActivate}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }

  const linkProps = isExternal(item.path)
    ? { href: item.path, target: "_blank", rel: "noopener noreferrer" }
    : { href: item.path };

  return (
    <a
      ref={ref as React.Ref<HTMLAnchorElement>}
      aria-label={item.title}
      aria-disabled={disabled || undefined}
      className={stateClass}
      onClick={onActivate}
      {...linkProps}
      {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
    >
      {content}
    </a>
  );
});
MegaNavItem.displayName = "MegaNavItem";

const subLinkClass =
  "block max-w-full break-words text-[13px] leading-snug text-text-secondary transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-[var(--nav-accent)] rtl:hover:-translate-x-0.5";

function MegaSubList({
  groups,
  onNavigate,
  open = true,
}: {
  groups: MegaMenuChildGroup[];
  onNavigate?: () => void;
  /** Drives the staggered column entrance when the parent panel opens. */
  open?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <>
      {groups.map((group, index) => (
        <motion.li
          key={group.subheader ?? group.items[0]?.title}
          data-slot="mega-menu-sub-group"
          className="min-w-0 max-w-full overflow-hidden"
          initial={false}
          animate={open || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{
            duration: reduce ? 0 : 0.22,
            delay: open && !reduce ? 0.04 + index * 0.035 : 0,
            ease: "easeOut",
          }}
        >
          {group.subheader ? (
            <div
              data-slot="mega-menu-subheader"
              className="mb-2.5 flex items-center gap-2 break-words text-[11px] font-bold uppercase tracking-[0.08em] text-foreground"
            >
              <MegaBrandMark />
              <span className="min-w-0">{group.subheader}</span>
            </div>
          ) : null}
          <ul className="flex w-full min-w-0 flex-col items-stretch gap-1.5">
            {group.items.map((sub) => (
              <li key={sub.title} className="w-full min-w-0 max-w-full">
                <a href={sub.path} onClick={onNavigate} className={subLinkClass}>
                  {sub.title}
                </a>
              </li>
            ))}
          </ul>
        </motion.li>
      ))}
    </>
  );
}

function MegaNavCarousel({
  slides,
  slidesToShow = 8,
  className,
}: {
  slides: MegaMenuSlide[];
  slidesToShow?: number;
  className?: string;
}) {
  const basis = `${100 / Math.max(1, slidesToShow)}%`;

  return (
    <div data-slot="mega-menu-carousel" className={cn("relative pt-2", className)}>
      <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
        <CarouselContent className="-ml-2">
          {slides.map((slide) => (
            <CarouselItem
              key={`${slide.name}-${slide.path}`}
              className="pl-2"
              style={{ flexBasis: basis, maxWidth: basis }}
            >
              <a
                href={slide.path}
                className="group/slide flex flex-col gap-2 px-1 text-inherit no-underline transition-colors hover:text-[var(--nav-accent)]"
              >
                <div className="aspect-square overflow-hidden rounded-[var(--nav-icon-tile-radius)] bg-background-neutral ring-2 ring-transparent ring-offset-2 ring-offset-background transition-shadow group-hover/slide:ring-[var(--nav-accent)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.coverUrl}
                    alt={slide.name}
                    className="size-full object-cover"
                    loading="lazy"
                  />
                </div>
                <span className="line-clamp-2 text-xs font-semibold">{slide.name}</span>
              </a>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="relative flex h-8 w-20 items-center">
            <CarouselPrevious className="static left-auto top-auto h-7 w-7 translate-y-0" />
            <CarouselNext className="static right-auto top-auto ms-1 h-7 w-7 translate-y-0" />
          </div>
          <CarouselDots className="justify-end" />
        </div>
      </Carousel>
    </div>
  );
}

function MegaDropdownContent({
  item,
  columns = 4,
  slidesToShow,
  onNavigate,
  open = true,
}: {
  item: MegaMenuItemData;
  columns?: number;
  slidesToShow?: number;
  onNavigate?: () => void;
  open?: boolean;
}) {
  if (!item.children?.length) return null;

  const multi = isMultiList(item.children);

  if (!multi) {
    return (
      <ul data-slot="mega-menu-dropdown-single" className="flex flex-col gap-1">
        <MegaSubList groups={item.children} onNavigate={onNavigate} open={open} />
      </ul>
    );
  }

  const grid = (
    <ul
      className="m-0 grid w-full min-w-0 list-none gap-x-6 gap-y-5 p-0"
      style={{
        // Floor width lives on the panel (--nav-dropdown-width). Tracks use
        // minmax(0,1fr) so long labels wrap inside the cell instead of bleeding.
        gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))`,
      }}
    >
      <MegaSubList groups={item.children} onNavigate={onNavigate} open={open} />
    </ul>
  );

  return (
    <div data-slot="mega-menu-dropdown-multi" className="flex flex-col gap-4">
      {item.featured ? (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(180px,220px)] gap-6">
          {grid}
          <MegaFeaturedCard featured={item.featured} onNavigate={onNavigate} />
        </div>
      ) : (
        grid
      )}

      {item.moreLink ? (
        <a
          data-slot="mega-menu-more-link"
          href={item.moreLink.path}
          onClick={onNavigate}
          className="group/more inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[var(--nav-accent)]"
        >
          {item.moreLink.title}
          <CaretRight
            weight="bold"
            className="size-3.5 transition-transform group-hover/more:translate-x-0.5 rtl:rotate-180 rtl:group-hover/more:-translate-x-0.5"
          />
        </a>
      ) : null}

      {item.slides?.length ? (
        <>
          <Separator className="border-dashed" />
          <MegaNavCarousel slides={item.slides} slidesToShow={slidesToShow} />
        </>
      ) : null}

      {item.tags?.length ? (
        <>
          <Separator className="border-dashed" />
          <div
            data-slot="mega-menu-hot-products"
            className="flex flex-wrap items-center gap-2 text-xs"
          >
            <span className="me-1 inline-flex items-center gap-2 font-bold text-foreground">
              <MegaBrandMark />
              Hot products
            </span>
            {item.tags.map((tag) => (
              <a
                key={tag.title}
                data-slot="mega-menu-hot-tag"
                href={tag.path}
                onClick={onNavigate}
                className="rounded-full border border-border px-2.5 py-1 text-text-secondary transition-colors hover:border-[var(--nav-accent)] hover:bg-[var(--nav-accent-soft)] hover:text-[var(--nav-accent)]"
              >
                {tag.title}
              </a>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

function MegaDropdownPanel({
  open,
  variant,
  isMulti,
  children,
  className,
  onMouseEnter,
  onMouseLeave,
}: {
  open: boolean;
  variant: "horizontal" | "vertical";
  isMulti: boolean;
  children: React.ReactNode;
  className?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      data-slot="mega-menu-dropdown"
      data-variant={variant}
      data-open={open ? "true" : "false"}
      initial={false}
      animate={
        open
          ? { opacity: 1, y: 0, scale: 1, visibility: "visible" as const }
          : {
              opacity: 0,
              y: reduce ? 0 : -6,
              scale: reduce ? 1 : 0.985,
              visibility: "hidden" as const,
            }
      }
      transition={{ duration: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "absolute z-50 pointer-events-none",
        open && "pointer-events-auto",
        // Horizontal multi must NOT use w-full (trigger <li> is only as wide as the label).
        // Containing block is the nav (li drops `relative` when multi) so start-0 stays on-screen.
        variant === "horizontal" &&
          cn(
            "pt-1.5",
            isMulti
              ? "start-0 top-full w-full min-w-[min(100%,var(--nav-dropdown-width,960px))] max-w-[var(--nav-dropdown-width,960px)]"
              : "start-0 min-w-[180px]",
          ),
        variant === "vertical" &&
          cn(
            "start-[var(--nav-width,260px)] top-[-24px] ps-1.5",
            isMulti ? "w-[var(--nav-dropdown-width,800px)]" : "min-w-[240px]",
          ),
        className,
      )}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ transformOrigin: "top center" }}
    >
      <div
        data-slot="mega-menu-dropdown-paper"
        className={cn(
          "relative w-full overflow-visible rounded-[var(--nav-panel-radius)] border border-border bg-background shadow-[var(--nav-panel-shadow)]",
          isMulti ? "p-6" : "p-4",
        )}
      >
        <span
          data-slot="mega-menu-dropdown-accent"
          aria-hidden
          className={cn(
            "pointer-events-none absolute -top-px h-[3px] w-12 rounded-b-full bg-[var(--nav-accent)]",
            isMulti ? "start-6" : "start-4",
          )}
        />
        {children}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* List item (desktop)                                                 */
/* ------------------------------------------------------------------ */

function MegaDesktopListItem({
  item,
  variant,
  render,
  enabledRootRedirect,
  columns,
  slidesToShow,
}: {
  item: MegaMenuItemData;
  variant: "horizontal" | "vertical";
  render?: MegaMenuRenderProps;
  enabledRootRedirect?: boolean;
  columns: number;
  slidesToShow?: number;
}) {
  const [open, setOpen] = React.useState(false);
  const multi = isMultiList(item.children);
  const hasChild = !!item.children?.length;
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  // Wide horizontal mega panels position against the nav; a short close delay
  // keeps hover alive while the pointer travels from the trigger to the panel.
  const positionAgainstNav = variant === "horizontal" && multi;

  const openMenu = React.useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (hasChild) setOpen(true);
  }, [hasChild]);
  const closeMenu = React.useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
      closeTimerRef.current = null;
    }, positionAgainstNav ? 140 : 0);
  }, [positionAgainstNav]);

  React.useEffect(
    () => () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    },
    [],
  );

  return (
    <li
      data-slot="mega-menu-li"
      className={cn(
        !positionAgainstNav && "relative",
        variant === "horizontal" && "inline-block",
        item.disabled && "cursor-not-allowed",
      )}
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
    >
      <MegaNavItem
        item={item}
        open={open}
        render={render}
        enabledRootRedirect={enabledRootRedirect}
        indicator={variant === "horizontal" ? "underline" : "rail"}
        className={cn(
          variant === "horizontal" &&
            "min-h-[var(--nav-item-height,32px)] gap-2 rounded-[var(--nav-item-radius,8px)] px-2 py-1 [&_[data-slot=mega-menu-item-arrow]]:transition-transform [&_[data-slot=mega-menu-item-arrow]]:rotate-90",
          variant === "horizontal" &&
            open &&
            "[&_[data-slot=mega-menu-item-arrow]]:-rotate-90",
        )}
      />
      {hasChild ? (
        <MegaDropdownPanel
          open={open}
          variant={variant}
          isMulti={multi}
          onMouseEnter={openMenu}
          onMouseLeave={closeMenu}
        >
          <MegaDropdownContent
            item={item}
            columns={columns}
            slidesToShow={slidesToShow}
            onNavigate={closeMenu}
            open={open}
          />
        </MegaDropdownPanel>
      ) : null}
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Horizontal                                                          */
/* ------------------------------------------------------------------ */

export function MegaMenuHorizontal({
  data,
  render,
  enabledRootRedirect,
  cssVars,
  columns = 4,
  slidesToShow = 8,
  className,
  style,
  ...props
}: MegaMenuProps) {
  return (
    <nav
      data-slot="mega-menu-horizontal"
      className={cn("relative flex w-full overflow-visible", className)}
      style={
        {
          ...BRAND_VARS,
          "--nav-item-gap": "0.625rem",
          "--nav-item-height": "36px",
          "--nav-item-radius": "var(--ui-radius-md)",
          "--nav-item-padding-x": "0.5rem",
          "--nav-item-padding-y": "0.25rem",
          "--nav-icon-tile-size": "26px",
          "--nav-icon-tile-radius": "7px",
          "--nav-dropdown-width": "960px",
          ...cssVars,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <ul
        data-slot="mega-menu-ul"
        className="m-0 flex list-none flex-row items-center gap-[var(--nav-item-gap)] overflow-visible p-0"
      >
        {data.map((item) => (
          <MegaDesktopListItem
            key={item.title}
            item={item}
            variant="horizontal"
            render={render}
            enabledRootRedirect={enabledRootRedirect}
            columns={columns}
            slidesToShow={slidesToShow}
          />
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Vertical                                                            */
/* ------------------------------------------------------------------ */

export function MegaMenuVertical({
  data,
  render,
  enabledRootRedirect,
  cssVars,
  columns = 3,
  slidesToShow = 6,
  className,
  style,
  ...props
}: MegaMenuProps) {
  return (
    <nav
      data-slot="mega-menu-vertical"
      className={cn("relative flex w-[var(--nav-width,260px)] flex-1 flex-col", className)}
      style={
        {
          ...BRAND_VARS,
          "--nav-width": "260px",
          "--nav-dropdown-width": "800px",
          "--nav-item-gap": "0.5rem",
          "--nav-item-height": "44px",
          "--nav-item-radius": "0",
          "--nav-item-padding-x": "1rem",
          "--nav-item-padding-y": "0.375rem",
          ...cssVars,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <ul
        data-slot="mega-menu-ul"
        className="m-0 flex list-none flex-col gap-[var(--nav-item-gap)] p-0"
      >
        {data.map((item) => (
          <MegaDesktopListItem
            key={item.title}
            item={item}
            variant="vertical"
            render={render}
            enabledRootRedirect={enabledRootRedirect}
            columns={columns}
            slidesToShow={slidesToShow}
          />
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile drawer                                                       */
/* ------------------------------------------------------------------ */

function MobileSubDrawer({
  item,
  open,
  onBack,
  onDismissStack,
  onCloseRoot,
  cssVars,
  render,
}: {
  item: MegaMenuItemData;
  open: boolean;
  onBack: () => void;
  onDismissStack: () => void;
  onCloseRoot: () => void;
  cssVars?: React.CSSProperties;
  render?: MegaMenuRenderProps;
}) {
  const icon = resolveIcon(item.icon, render);
  const direction = useMenuDirection();
  const side = direction === "rtl" ? "right" : "left";
  const backOnlyRef = React.useRef(false);

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) return;
        if (backOnlyRef.current) {
          backOnlyRef.current = false;
          onBack();
          return;
        }
        onDismissStack();
      }}
    >
      <SheetContent
        side={side}
        className="flex w-[calc(var(--nav-width,280px)-8px)] max-w-[calc(100vw-1rem)] flex-col gap-0 p-0 [&>button]:hidden"
        style={cssVars}
      >
        <SheetHeader className="relative flex-row items-center gap-2.5 space-y-0 border-b border-border px-2 py-3 text-start">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Back"
            onClick={() => {
              backOnlyRef.current = true;
              onBack();
            }}
          >
            <CaretRight weight="bold" className="size-4 rotate-180 rtl:rotate-0" />
          </Button>
          {icon ? (
            <span
              data-slot="mega-menu-item-icon"
              data-state="on"
              className="inline-flex size-[var(--nav-icon-tile-size)] shrink-0 items-center justify-center rounded-[var(--nav-icon-tile-radius)] bg-[var(--nav-icon-tile-active-bg)] text-[var(--nav-icon-tile-active-fg)] [&_svg]:size-[calc(var(--nav-icon-tile-size)*0.58)]"
            >
              {icon}
            </span>
          ) : null}
          <SheetTitle className="text-base font-semibold">{item.title}</SheetTitle>
          <SheetDescription className="sr-only">{item.title} submenu</SheetDescription>
          <span
            data-slot="mega-menu-dropdown-accent"
            aria-hidden
            className="pointer-events-none absolute -bottom-px start-4 h-[3px] w-12 rounded-t-full bg-[var(--nav-accent)]"
          />
        </SheetHeader>
        <ScrollArea className="flex-1 p-5">
          <ul className="flex flex-col gap-6">
            {item.children ? <MegaSubList groups={item.children} onNavigate={onCloseRoot} /> : null}
          </ul>
          {item.featured ? (
            <div className="mt-6">
              <MegaFeaturedCard featured={item.featured} onNavigate={onCloseRoot} compact />
            </div>
          ) : null}
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

function MobileNavListItem({
  item,
  render,
  cssVars,
  onCloseRoot,
}: {
  item: MegaMenuItemData;
  render?: MegaMenuRenderProps;
  cssVars?: React.CSSProperties;
  onCloseRoot: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  const hasChild = !!item.children?.length;

  return (
    <li data-slot="mega-menu-li" className={cn(item.disabled && "cursor-not-allowed")}>
      <MegaNavItem
        item={item}
        open={open}
        render={render}
        onActivate={() => {
          if (hasChild) setOpen(true);
          else onCloseRoot();
        }}
      />
      {hasChild ? (
        <MobileSubDrawer
          item={item}
          open={open}
          onBack={() => setOpen(false)}
          onDismissStack={() => {
            setOpen(false);
            onCloseRoot();
          }}
          onCloseRoot={onCloseRoot}
          cssVars={cssVars}
          render={render}
        />
      ) : null}
    </li>
  );
}

export function MegaMenuMobile({
  data,
  render,
  slots,
  cssVars,
  className,
  style,
  ...props
}: MegaMenuProps) {
  const [open, setOpen] = React.useState(false);
  const direction = useMenuDirection();
  const side = direction === "rtl" ? "right" : "left";

  const vars = {
    ...BRAND_VARS,
    "--nav-width": "280px",
    "--nav-item-gap": "0.25rem",
    "--nav-item-height": "44px",
    "--nav-item-radius": "0",
    "--nav-item-padding-x": "1.25rem",
    "--nav-item-padding-y": "0.375rem",
    ...cssVars,
  } as React.CSSProperties;

  const trigger = slots?.button ? (
    React.cloneElement(slots.button, {
      onClick: () => setOpen(true),
    })
  ) : (
    <Button type="button" variant="outline" size="icon" aria-label="Open menu" onClick={() => setOpen(true)}>
      <ListIcon weight="bold" className="size-5" />
    </Button>
  );

  return (
    <>
      {trigger}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side={side}
          className="flex w-[var(--nav-width,280px)] max-w-[90vw] flex-col gap-0 p-0"
          style={{ ...vars, ...style }}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription>Mobile navigation drawer</SheetDescription>
          </SheetHeader>
          <span
            data-slot="mega-menu-dropdown-accent"
            aria-hidden
            className="pointer-events-none absolute start-5 top-0 z-10 h-[3px] w-12 rounded-b-full bg-[var(--nav-accent)]"
          />
          {slots?.topArea}
          <ScrollArea className="flex-1">
            <nav
              data-slot="mega-menu-mobile"
              className={cn("py-2", className)}
              style={vars}
              {...props}
            >
              <ul
                data-slot="mega-menu-ul"
                className="m-0 flex list-none flex-col gap-[var(--nav-item-gap)] p-0"
              >
                {data.map((item) => (
                  <MobileNavListItem
                    key={item.title}
                    item={item}
                    render={render}
                    cssVars={vars}
                    onCloseRoot={() => setOpen(false)}
                  />
                ))}
              </ul>
            </nav>
          </ScrollArea>
          {slots?.bottomArea}
        </SheetContent>
      </Sheet>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile collapse (hierarchical accordion — NOT drawer)               */
/* ------------------------------------------------------------------ */

function CollapseGroup({
  group,
  onNavigate,
  defaultOpen,
}: {
  group: MegaMenuChildGroup;
  onNavigate?: () => void;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = React.useState(!!defaultOpen);
  const key = group.subheader ?? group.items[0]?.title ?? "group";

  if (!group.subheader) {
    return (
      <ul data-slot="mega-menu-collapse-leaf" className="ms-8 flex list-none flex-col gap-1.5 p-0">
        {group.items.map((sub) => (
          <li key={sub.title}>
            <a href={sub.path} onClick={onNavigate} className={subLinkClass}>
              {sub.title}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen} data-slot="mega-menu-collapse-group">
      <CollapsibleTrigger asChild>
        <button
          type="button"
          aria-expanded={open}
          className="flex w-full min-h-9 items-center gap-2 rounded-md px-2 py-1.5 text-start text-[11px] font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:bg-[var(--nav-item-hover-bg)]"
        >
          <MegaBrandMark className={cn("transition-opacity", !open && "opacity-40")} />
          <span className="flex-1 truncate">{group.subheader}</span>
          <CaretRight
            weight="bold"
            className={cn(
              "size-3.5 shrink-0 opacity-60 transition-transform rtl:rotate-180",
              open && "rotate-90 rtl:rotate-90",
            )}
          />
        </button>
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <ul className="mb-1 ms-[13px] mt-1 flex list-none flex-col gap-1.5 border-s border-border ps-4">
          {group.items.map((sub) => (
            <li key={`${key}-${sub.title}`}>
              <a href={sub.path} onClick={onNavigate} className={subLinkClass}>
                {sub.title}
              </a>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}

function CollapseNavListItem({
  item,
  render,
  enabledRootRedirect,
  defaultOpen,
  onNavigate,
}: {
  item: MegaMenuItemData;
  render?: MegaMenuRenderProps;
  enabledRootRedirect?: boolean;
  defaultOpen?: boolean;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = React.useState(!!defaultOpen);
  const hasChild = !!item.children?.length;
  const multi = isMultiList(item.children);

  if (!hasChild) {
    return (
      <li data-slot="mega-menu-li" className={cn(item.disabled && "cursor-not-allowed")}>
        <MegaNavItem
          item={item}
          render={render}
          enabledRootRedirect={enabledRootRedirect}
          onActivate={onNavigate}
        />
      </li>
    );
  }

  return (
    <li data-slot="mega-menu-li" className={cn(item.disabled && "cursor-not-allowed")}>
      <Collapsible open={open} onOpenChange={setOpen} data-slot="mega-menu-collapse-item">
        <CollapsibleTrigger asChild>
          <MegaNavItem
            item={item}
            open={open}
            render={render}
            enabledRootRedirect={enabledRootRedirect}
            className={cn(
              "[&_[data-slot=mega-menu-item-arrow]]:transition-transform",
              open &&
                "[&_[data-slot=mega-menu-item-arrow]]:rotate-90",
            )}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
          <div
            data-slot="mega-menu-collapse-panel"
            className="ms-[27px] mt-1 flex flex-col gap-1 border-s-2 border-[var(--nav-accent-soft)] py-1 ps-3"
          >
            {multi
              ? item.children!.map((group) => (
                  <CollapseGroup
                    key={group.subheader ?? group.items[0]?.title}
                    group={group}
                    onNavigate={onNavigate}
                    defaultOpen={defaultOpen && group === item.children![0]}
                  />
                ))
              : (
                  <ul className="ms-2 flex list-none flex-col gap-1.5 p-0">
                    <MegaSubList groups={item.children!} onNavigate={onNavigate} />
                  </ul>
                )}
            {item.featured ? (
              <div className="mt-2 pe-1">
                <MegaFeaturedCard featured={item.featured} onNavigate={onNavigate} compact />
              </div>
            ) : null}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </li>
  );
}

/**
 * Inline hierarchical mobile menu (nested accordion / collapse).
 * Distinct from {@link MegaMenuMobile} Drawer/Sheet navigation.
 */
export function MegaMenuMobileCollapse({
  data,
  render,
  slots,
  enabledRootRedirect,
  cssVars,
  defaultOpenTitles,
  className,
  style,
  ...props
}: MegaMenuProps) {
  const openSet = React.useMemo(
    () => new Set(defaultOpenTitles ?? []),
    [defaultOpenTitles],
  );

  const vars = {
    ...BRAND_VARS,
    "--nav-width": "100%",
    "--nav-item-gap": "0.25rem",
    "--nav-item-height": "44px",
    "--nav-item-radius": "var(--ui-radius-md)",
    "--nav-item-padding-x": "0.75rem",
    "--nav-item-padding-y": "0.375rem",
    ...cssVars,
  } as React.CSSProperties;

  return (
    <div
      data-slot="mega-menu-mobile-collapse-shell"
      className="relative flex w-full max-w-md flex-col overflow-hidden rounded-[var(--nav-panel-radius)] border border-border bg-background shadow-[var(--nav-panel-shadow)]"
      style={{ ...vars, ...style }}
    >
      <span
        data-slot="mega-menu-dropdown-accent"
        aria-hidden
        className="pointer-events-none absolute start-4 top-0 z-10 h-[3px] w-12 rounded-b-full bg-[var(--nav-accent)]"
      />
      {slots?.topArea}
      <nav
        data-slot="mega-menu-mobile-collapse"
        className={cn("py-2", className)}
        style={vars}
        {...props}
      >
        <ul
          data-slot="mega-menu-ul"
          className="m-0 flex list-none flex-col gap-[var(--nav-item-gap)] px-2 py-0"
        >
          {data.map((item) => (
            <CollapseNavListItem
              key={item.title}
              item={item}
              render={render}
              enabledRootRedirect={enabledRootRedirect}
              defaultOpen={openSet.has(item.title)}
            />
          ))}
        </ul>
      </nav>
      {slots?.bottomArea}
    </div>
  );
}
