"use client";

import { CaretLeft as ChevronLeft, CaretRight as ChevronRight } from "../icons";
import * as React from "react";
import { DayPicker } from "react-day-picker";
import { buttonVariants } from "./button";
import { cn } from "../lib/utils";
import { useDirection } from "../lib/direction";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

/**
 * Token-driven calendar with continuous range band + circular start/end caps.
 * RTL swaps nav chevrons and uses logical range-cap rounding.
 */
export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  dir,
  ...props
}: CalendarProps) {
  const ctxDir = useDirection();
  const direction = dir ?? ctxDir;
  const isRtl = direction === "rtl";

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      dir={direction}
      className={cn(
        "rounded-lg border border-border bg-card p-ui-4 text-card-foreground",
        className,
      )}
      classNames={{
        months: "flex flex-col sm:flex-row gap-ui-4",
        month: "flex flex-col gap-2",
        month_caption: "relative flex h-8 items-center justify-center px-9",
        caption_label: "text-ui-sm font-semibold text-foreground",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous:
          "inline-flex size-7 items-center justify-center rounded-md bg-background-neutral text-foreground opacity-90 hover:opacity-100",
        button_next:
          "inline-flex size-7 items-center justify-center rounded-md bg-background-neutral text-foreground opacity-90 hover:opacity-100",
        month_grid: "w-full border-collapse",
        weekdays: "mb-1 flex",
        weekday:
          "flex h-6 w-[38px] items-center justify-center text-[11px] font-medium text-text-secondary",
        week: "flex w-full",
        day: "relative h-9 w-[38px] p-0 text-center text-[13px] focus-within:relative focus-within:z-20",
        day_button: cn(
          buttonVariants({ variant: "ghost" }),
          "size-9 w-full rounded-full p-0 font-normal hover:bg-background-neutral aria-selected:opacity-100",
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
          return <Glyph className="size-4" weight="regular" data-rtl-flip="true" />;
        },
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";
