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
    className,
    ...props
  },
  ref,
) {
  const hasChild = !!item.children?.length;
  const icon = resolveIcon(item.icon, render);
  const info = resolveInfo(item.info, render);
  const disabled = item.disabled;

  const content = (
    <>
      {icon ? (
        <span
          data-slot="mega-menu-item-icon"
          className="inline-flex size-[22px] shrink-0 items-center justify-center text-current [&_svg]:size-[22px]"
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
    "group/item inline-flex w-full min-h-[var(--nav-item-height,40px)] items-center gap-2 rounded-[var(--nav-item-radius,0)] px-[var(--nav-item-padding-x,12px)] py-[var(--nav-item-padding-y,8px)] text-start text-foreground transition-colors",
    "hover:bg-[var(--nav-item-hover-bg,hsl(var(--muted)))]",
    open && "bg-[var(--nav-item-hover-bg,hsl(var(--muted)))]",
    active &&
      "text-primary-main bg-[var(--nav-item-active-bg,transparent)] hover:bg-[var(--nav-item-active-hover-bg,hsl(var(--muted)))]",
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

function MegaSubList({
  groups,
  onNavigate,
}: {
  groups: MegaMenuChildGroup[];
  onNavigate?: () => void;
}) {
  return (
    <>
      {groups.map((group) => (
        <li
          key={group.subheader ?? group.items[0]?.title}
          data-slot="mega-menu-sub-group"
          className="min-w-0 max-w-full overflow-hidden"
        >
          {group.subheader ? (
            <div
              data-slot="mega-menu-subheader"
              className="mb-2 break-words text-sm font-semibold text-foreground"
            >
              {group.subheader}
            </div>
          ) : null}
          <ul className="flex w-full min-w-0 flex-col items-stretch gap-1.5">
            {group.items.map((sub) => (
              <li key={sub.title} className="w-full min-w-0 max-w-full">
                <a
                  href={sub.path}
                  onClick={onNavigate}
                  className="block max-w-full break-words text-[13px] leading-snug text-text-secondary transition-colors hover:text-foreground"
                >
                  {sub.title}
                </a>
              </li>
            ))}
          </ul>
        </li>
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
                className="flex flex-col gap-2 px-1 text-inherit no-underline transition-colors hover:text-primary-main"
              >
                <div className="aspect-square overflow-hidden rounded-lg bg-background-neutral">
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
}: {
  item: MegaMenuItemData;
  columns?: number;
  slidesToShow?: number;
  onNavigate?: () => void;
}) {
  if (!item.children?.length) return null;

  const multi = isMultiList(item.children);

  if (!multi) {
    return (
      <ul data-slot="mega-menu-dropdown-single" className="flex flex-col gap-1">
        <MegaSubList groups={item.children} onNavigate={onNavigate} />
      </ul>
    );
  }

  return (
    <div data-slot="mega-menu-dropdown-multi" className="flex flex-col gap-3">
      <ul
        className="m-0 grid w-full list-none gap-x-6 gap-y-4 p-0"
        style={{
          // Floor width lives on the panel (--nav-dropdown-width). Tracks use
          // minmax(0,1fr) so long labels wrap inside the cell instead of bleeding.
          gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))`,
        }}
      >
        <MegaSubList groups={item.children} onNavigate={onNavigate} />
      </ul>

      {item.moreLink ? (
        <a
          href={item.moreLink.path}
          onClick={onNavigate}
          className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"
        >
          {item.moreLink.title}
          <CaretRight weight="bold" className="size-3.5 rtl:rotate-180" />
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
          <div data-slot="mega-menu-hot-products" className="text-xs">
            <span className="me-1 font-bold text-foreground">Hot products:</span>
            {item.tags.map((tag, index) => (
              <a
                key={tag.title}
                href={tag.path}
                onClick={onNavigate}
                className="text-text-secondary transition-colors hover:text-foreground"
              >
                {index === 0 ? tag.title : `, ${tag.title}`}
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
          ? { opacity: 1, scale: 1, visibility: "visible" as const }
          : {
              opacity: 0,
              scale: reduce ? 1 : 0.96,
              visibility: "hidden" as const,
            }
      }
      transition={{ duration: reduce ? 0 : 0.16, ease: "easeOut" }}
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
      style={{ transformOrigin: variant === "vertical" ? "left top" : "top center" }}
    >
      <div
        data-slot="mega-menu-dropdown-paper"
        className={cn(
          "w-full overflow-visible rounded-2xl border border-border bg-background p-4 shadow-ui-lg",
          isMulti ? "p-5" : "p-4",
        )}
      >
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
        className={cn(
          variant === "horizontal" &&
            "min-h-[var(--nav-item-height,32px)] rounded-[var(--nav-item-radius,8px)] px-2 py-1 [&_[data-slot=mega-menu-item-arrow]]:rotate-90 rtl:[&_[data-slot=mega-menu-item-arrow]]:-rotate-90",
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
          "--nav-item-gap": "0.625rem",
          "--nav-item-height": "32px",
          "--nav-item-radius": "0.5rem",
          "--nav-item-padding-x": "0.5rem",
          "--nav-item-padding-y": "0.25rem",
          "--nav-item-hover-bg": "hsl(var(--muted))",
          "--nav-item-active-bg": "transparent",
          "--nav-item-active-hover-bg": "color-mix(in oklab, hsl(var(--primary)) 8%, transparent)",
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
          "--nav-width": "260px",
          "--nav-dropdown-width": "800px",
          "--nav-item-gap": "0.5rem",
          "--nav-item-height": "40px",
          "--nav-item-radius": "0",
          "--nav-item-padding-x": "1rem",
          "--nav-item-padding-y": "0.5rem",
          "--nav-item-hover-bg": "hsl(var(--muted))",
          "--nav-item-active-bg": "color-mix(in oklab, hsl(var(--primary)) 8%, transparent)",
          "--nav-item-active-hover-bg": "color-mix(in oklab, hsl(var(--primary)) 16%, transparent)",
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
}: {
  item: MegaMenuItemData;
  open: boolean;
  onBack: () => void;
  onDismissStack: () => void;
  onCloseRoot: () => void;
  cssVars?: React.CSSProperties;
}) {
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
        <SheetHeader className="flex-row items-center gap-2 space-y-0 border-b border-border px-2 py-3 text-start">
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
          <SheetTitle className="text-base font-semibold">{item.title}</SheetTitle>
          <SheetDescription className="sr-only">{item.title} submenu</SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-1 p-4">
          <ul className="flex flex-col gap-6">
            {item.children ? <MegaSubList groups={item.children} onNavigate={onCloseRoot} /> : null}
          </ul>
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
    "--nav-width": "280px",
    "--nav-item-gap": "0.5rem",
    "--nav-item-height": "40px",
    "--nav-item-radius": "0",
    "--nav-item-padding-x": "1rem",
    "--nav-item-padding-y": "0.5rem",
    "--nav-item-hover-bg": "hsl(var(--muted))",
    "--nav-item-active-bg": "color-mix(in oklab, hsl(var(--primary)) 8%, transparent)",
    "--nav-item-active-hover-bg": "color-mix(in oklab, hsl(var(--primary)) 16%, transparent)",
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
            <a
              href={sub.path}
              onClick={onNavigate}
              className="text-[13px] text-text-secondary transition-colors hover:text-foreground"
            >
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
          className="flex w-full min-h-9 items-center gap-2 rounded-md px-2 py-1.5 text-start text-sm font-semibold text-foreground transition-colors hover:bg-[var(--nav-item-hover-bg,hsl(var(--muted)))]"
        >
          <span className="flex-1 truncate">{group.subheader}</span>
          <CaretRight
            weight="bold"
            className={cn(
              "size-3.5 shrink-0 opacity-60 transition-transform rtl:rotate-180",
              open && "rotate-90 rtl:-rotate-90",
            )}
          />
        </button>
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <ul className="ms-6 mb-1 mt-1 flex list-none flex-col gap-1.5 border-s border-border ps-3">
          {group.items.map((sub) => (
            <li key={`${key}-${sub.title}`}>
              <a
                href={sub.path}
                onClick={onNavigate}
                className="text-[13px] text-text-secondary transition-colors hover:text-foreground"
              >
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
                "[&_[data-slot=mega-menu-item-arrow]]:rotate-90 rtl:[&_[data-slot=mega-menu-item-arrow]]:-rotate-90",
            )}
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
          <div
            data-slot="mega-menu-collapse-panel"
            className="ms-2 flex flex-col gap-1 border-s border-border py-1 ps-2"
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
                  <ul className="ms-6 flex list-none flex-col gap-1.5 p-0">
                    <MegaSubList groups={item.children!} onNavigate={onNavigate} />
                  </ul>
                )}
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
    "--nav-width": "100%",
    "--nav-item-gap": "0.25rem",
    "--nav-item-height": "40px",
    "--nav-item-radius": "0.5rem",
    "--nav-item-padding-x": "0.75rem",
    "--nav-item-padding-y": "0.5rem",
    "--nav-item-hover-bg": "hsl(var(--muted))",
    "--nav-item-active-bg": "color-mix(in oklab, hsl(var(--primary)) 8%, transparent)",
    "--nav-item-active-hover-bg": "color-mix(in oklab, hsl(var(--primary)) 16%, transparent)",
    ...cssVars,
  } as React.CSSProperties;

  return (
    <div
      data-slot="mega-menu-mobile-collapse-shell"
      className="flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-ui-sm"
      style={{ ...vars, ...style }}
    >
      {slots?.topArea}
      <nav
        data-slot="mega-menu-mobile-collapse"
        className={cn("py-2", className)}
        style={vars}
        {...props}
      >
        <ul
          data-slot="mega-menu-ul"
          className="m-0 flex list-none flex-col gap-[var(--nav-item-gap)] p-0"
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
