"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { ShareNetwork } from "@phosphor-icons/react";
import * as React from "react";
import { cn } from "../lib/utils";
import { Icon } from "../icons";
import { Button } from "../atoms/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "../molecules/sheet";

/** Figma BottomSheet `80:299` / Overview slot `139:994` — Locale × Icon. */
export interface BottomSheetPanelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  /** Figma Icon=True — share glyph in a soft circle above the title. */
  showIcon?: boolean;
  icon?: PhosphorIcon;
  title?: string;
  titleAr?: string;
  description?: string;
  descriptionAr?: string;
  cancelLabel?: string;
  cancelLabelAr?: string;
  confirmLabel?: string;
  confirmLabelAr?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
}

/**
 * Visual BottomSheet surface (handle · optional icon · copy · actions).
 * Use alone in galleries, or wrap with {@link BottomSheet}.
 */
export function BottomSheetPanel({
  locale = "en",
  showIcon = false,
  icon = ShareNetwork,
  title = "Confirm selection",
  titleAr = "تأكيد الإجراء",
  description = "You can change this preference anytime in settings.",
  descriptionAr = "يمكنك تعديل هذا الاختيار لاحقاً من الإعدادات.",
  cancelLabel = "Cancel",
  cancelLabelAr = "إلغاء",
  confirmLabel = "Continue",
  confirmLabelAr = "تأكيد",
  onCancel,
  onConfirm,
  className,
  ...props
}: BottomSheetPanelProps) {
  const isAr = locale === "ar";

  return (
    <div
      data-slot="bottom-sheet-panel"
      data-locale={locale}
      data-icon={showIcon ? "true" : "false"}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "flex w-full max-w-[360px] flex-col items-center gap-3 rounded-t-2xl border border-border bg-card px-5 pb-5 pt-2.5",
        className,
      )}
      {...props}
    >
      <div
        className="h-1 w-10 shrink-0 rounded-full bg-border"
        aria-hidden
      />
      {showIcon ? (
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background-neutral">
          <Icon icon={icon} size={24} weight="regular" />
        </span>
      ) : null}
      <p className="text-center text-base font-semibold text-foreground">
        {isAr ? titleAr : title}
      </p>
      <p className="w-full max-w-[320px] text-center text-xs text-text-secondary">
        {isAr ? descriptionAr : description}
      </p>
      <div className="flex h-10 w-full max-w-[320px] gap-2.5">
        {/* DOM order Cancel → Confirm; `dir=rtl` mirrors to Confirm|Cancel for AR. */}
        <Button
          type="button"
          variant="secondary"
          className="h-10 flex-1 rounded-lg text-[13px] font-medium"
          onClick={onCancel}
        >
          {isAr ? cancelLabelAr : cancelLabel}
        </Button>
        <Button
          type="button"
          variant="default"
          className="h-10 flex-1 rounded-lg text-[13px] font-semibold"
          onClick={onConfirm}
        >
          {isAr ? confirmLabelAr : confirmLabel}
        </Button>
      </div>
    </div>
  );
}

export interface BottomSheetProps extends BottomSheetPanelProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Modal BottomSheet — Sheet `side=bottom` + Figma panel chrome.
 */
export function BottomSheet({
  open,
  onOpenChange,
  onCancel,
  onConfirm,
  locale = "en",
  title,
  titleAr,
  description,
  descriptionAr,
  ...panelProps
}: BottomSheetProps) {
  const isAr = locale === "ar";
  const handleCancel = () => {
    onCancel?.();
    onOpenChange?.(false);
  };
  const handleConfirm = () => {
    onConfirm?.();
    onOpenChange?.(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="inset-x-0 bottom-0 mx-auto flex w-full max-w-[360px] flex-col items-center border-0 bg-transparent p-0 shadow-none [&>button]:hidden"
      >
        <SheetTitle className="sr-only">
          {isAr ? (titleAr ?? "تأكيد الإجراء") : (title ?? "Confirm selection")}
        </SheetTitle>
        <SheetDescription className="sr-only">
          {isAr
            ? (descriptionAr ?? "يمكنك تعديل هذا الاختيار لاحقاً من الإعدادات.")
            : (description ??
              "You can change this preference anytime in settings.")}
        </SheetDescription>
        <BottomSheetPanel
          locale={locale}
          title={title}
          titleAr={titleAr}
          description={description}
          descriptionAr={descriptionAr}
          onCancel={handleCancel}
          onConfirm={handleConfirm}
          className="shadow-ui-lg"
          {...panelProps}
        />
      </SheetContent>
    </Sheet>
  );
}

/** Overview Slot / BottomSheet `139:994` — EN/AR × Icon false/true. */
export function BottomSheetSlot({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="bottom-sheet-slot"
      data-figma-node="139:994"
      className={cn("flex w-full max-w-[768px] flex-col gap-0", className)}
      {...props}
    >
      <p className="text-xs font-semibold text-text-secondary">BottomSheet</p>
      <div className="mt-2 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <BottomSheetPanel locale="en" showIcon={false} />
        <BottomSheetPanel locale="en" showIcon />
        <BottomSheetPanel locale="ar" showIcon={false} />
        <BottomSheetPanel locale="ar" showIcon />
      </div>
    </div>
  );
}
