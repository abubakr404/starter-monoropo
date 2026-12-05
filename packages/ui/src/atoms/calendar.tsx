"use client";

import { CaretLeft as ChevronLeft, CaretRight as ChevronRight } from "../icons";
import * as React from "react";
import { DayPicker } from "react-day-picker";
import { buttonVariants } from "./button";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

const AR_MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

function toEasternDigits(input: string): string {
  return input.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)] ?? d);
}

/**
 * Token-driven calendar with continuous range band + circular start/end caps.
 * Fixed 7-column grid prevents day-cell collapse; RTL uses logical range caps.
 */
export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  dir,
  locale,
  formatters,
  ...props
}: CalendarProps) {
  const ctxDir = useDirection();
  const direction = dir ?? ctxDir;
  const isRtl = direction === "rtl";
  const isAr =
    isRtl ||
    (typeof locale === "object" &&
      locale &&
      "code" in locale &&
      String((locale as { code?: string }).code ?? "").startsWith("ar"));

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      dir={direction}
      className={cn(
        "w-[298px] rounded-xl border border-border bg-card p-4 text-card-foreground",
        className,
      )}
      formatters={{
        formatCaption: (date) => {
          if (isAr) {
            return toEasternDigits(
              `${AR_MONTHS[date.getMonth()]} ${date.getFullYear()}`,
            );
          }
          return date.toLocaleString("en-US", {
            month: "long",
            year: "numeric",
          });
        },
        formatWeekdayName: (date) => {
          if (isAr) {
            return ["ح", "ن", "ث", "ر", "خ", "ج", "س"][date.getDay()] ?? "";
          }
          return ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][date.getDay()] ?? "";
        },
        ...formatters,
      }}
      classNames={{
        months: "flex flex-col gap-2",
        month: "flex w-full flex-col gap-2",
        month_caption: "relative flex h-8 items-center justify-center",
        caption_label: "text-sm font-semibold text-foreground",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous:
          "inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-background-neutral text-foreground",
        button_next:
          "inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-background-neutral text-foreground",
        month_grid: "w-full border-collapse",
        weekdays: "grid grid-cols-7",
        weekday:
          "flex h-6 items-center justify-center text-[11px] font-medium text-text-secondary",
        week: "grid grid-cols-7",
        day: "relative flex h-9 items-center justify-center p-0 text-center text-[13px]",
        day_button: cn(
          buttonVariants({ variant: "ghost" }),
          "size-9 shrink-0 rounded-full p-0 font-normal hover:bg-background-neutral aria-selected:opacity-100",
        ),
        selected:
          "[&>button]:bg-primary-main [&>button]:font-semibold [&>button]:text-primary-contrast [&>button]:hover:bg-primary-main [&>button]:hover:text-primary-contrast",
        today: "[&>button]:bg-background-neutral [&>button]:font-semibold",
        outside: "text-muted-foreground opacity-40",
        disabled: "text-muted-foreground opacity-40",
        range_middle:
          "bg-primary-lighter [&>button]:rounded-none [&>button]:bg-transparent [&>button]:font-semibold [&>button]:text-primary-darker hover:[&>button]:bg-transparent",
        range_start: cn(
          "bg-primary-lighter [&>button]:rounded-full [&>button]:bg-primary-main [&>button]:font-semibold [&>button]:text-primary-contrast",
          isRtl ? "rounded-e-full" : "rounded-s-full",
        ),
        range_end: cn(
          "bg-primary-lighter [&>button]:rounded-full [&>button]:bg-primary-main [&>button]:font-semibold [&>button]:text-primary-contrast",
          isRtl ? "rounded-s-full" : "rounded-e-full",
        ),
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) => {
          const Glyph = orientation === "left" ? ChevronLeft : ChevronRight;
          return (
            <Glyph className="size-4" weight="regular" data-rtl-flip="true" />
          );
        },
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";
