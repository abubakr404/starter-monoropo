"use client";

import * as React from "react";
import { motion, useReducedMotion } from "../lib/motion";
import { cn } from "../lib/utils";

function PatternBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2" data-slot="motion-pattern">
      <p className="text-xs font-medium text-text-secondary">{title}</p>
      {children}
    </div>
  );
}

/** Small Motion demos using Starter tokens — gallery / future animation reference. */
export function MotionPatternsSlot({
  locale = "en",
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { locale?: "en" | "ar" }) {
  const reduce = useReducedMotion();
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <div
      data-slot="motion-patterns"
      data-figma-node="motion-note"
      dir={direction}
      className={cn("flex w-full flex-col gap-8", className)}
      {...props}
    >
      <PatternBlock title={locale === "ar" ? "دخول · opacity" : "Enter · opacity"}>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex h-20 w-full max-w-xs items-center justify-center rounded-2xl bg-primary-lighter text-sm font-semibold text-primary-darker"
        >
          {locale === "ar" ? "ظهور" : "Fade in"}
        </motion.div>
      </PatternBlock>

      <PatternBlock title={locale === "ar" ? "ضغط · whileHover / whileTap" : "Press · whileHover / whileTap"}>
        <motion.button
          type="button"
          whileHover={reduce ? undefined : { scale: 1.04 }}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className="h-control-md rounded-md bg-primary px-ui-4 text-sm font-medium text-primary-foreground"
        >
          {locale === "ar" ? "جرّب" : "Try me"}
        </motion.button>
      </PatternBlock>

      <PatternBlock title={locale === "ar" ? "تخطيط · layout" : "Layout · layout"}>
        <LayoutToggleDemo locale={locale} reduce={!!reduce} />
      </PatternBlock>
    </div>
  );
}

function LayoutToggleDemo({
  locale,
  reduce,
}: {
  locale: "en" | "ar";
  reduce: boolean;
}) {
  const [wide, setWide] = React.useState(false);

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => setWide((v) => !v)}
        className="w-fit text-xs font-medium text-text-secondary underline-offset-2 hover:underline"
      >
        {locale === "ar" ? "تبديل العرض" : "Toggle width"}
      </button>
      <motion.div
        layout={!reduce}
        className={cn(
          "flex h-16 items-center justify-center rounded-2xl bg-info-lighter text-sm font-semibold text-info-darker",
          wide ? "w-full max-w-md" : "w-32",
        )}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
      >
        {wide ? (locale === "ar" ? "عريض" : "Wide") : locale === "ar" ? "ضيق" : "Narrow"}
      </motion.div>
    </div>
  );
}
