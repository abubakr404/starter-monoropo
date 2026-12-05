"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../molecules/dialog";
import { Button } from "../atoms/button";
import { AuthIconBadge } from "../atoms/auth-icon-badge";

export type AuthDialogVariant = "verificationFailed";

export interface AuthDialogProps {
  locale?: "en" | "ar";
  /** Figma AuthDialog `86:68` / EN `86:54` / AR `86:61` — verification failed. */
  variant?: AuthDialogVariant;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onTryAgain?: () => void;
  className?: string;
}

/**
 * Figma AuthDialog `86:68` — Verification failed × EN/AR.
 */
export function AuthDialog({
  locale = "en",
  variant = "verificationFailed",
  open,
  onOpenChange,
  onTryAgain,
  className,
}: AuthDialogProps) {
  const isAr = locale === "ar";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-slot="auth-dialog"
        data-variant={variant}
        dir={isAr ? "rtl" : "ltr"}
        className={cn(
          "max-w-[360px] gap-4 p-6 text-center sm:rounded-2xl",
          className,
        )}
      >
        <DialogHeader className="items-center space-y-3 text-center sm:text-center">
          <AuthIconBadge kind="error" size="lg" className="mx-auto" />
          <DialogTitle className="text-center text-lg font-semibold">
            {isAr ? "تعذر التحقق من الرمز" : "Verification failed"}
          </DialogTitle>
          <DialogDescription className="text-center text-sm text-text-secondary">
            {isAr
              ? "الرمز غير صالح أو منتهي الصلاحية. حاول مرة أخرى."
              : "The code entered is invalid or expired. Please try again."}
          </DialogDescription>
        </DialogHeader>

        <Button
          type="button"
          className="w-full bg-primary-main text-primary-contrast hover:bg-primary-darker"
          onClick={() => {
            onTryAgain?.();
            onOpenChange?.(false);
          }}
        >
          {isAr ? "إعادة المحاولة" : "Try again"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
