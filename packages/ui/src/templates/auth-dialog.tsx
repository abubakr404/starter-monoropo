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
import { FormField } from "../molecules/form-field";
import { LogoWordmark } from "../atoms/logo-wordmark";
import { SocialIcon } from "../atoms/social-icon";

export interface AuthDialogProps {
  locale?: "en" | "ar";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  email?: string;
  onEmailChange?: (value: string) => void;
  onContinue?: (e: React.FormEvent) => void;
  onSocial?: (provider: "google" | "apple" | "facebook") => void;
  className?: string;
}

/**
 * Figma AuthDialog `86:68` — compact email + social continue dialog × EN/AR.
 */
export function AuthDialog({
  locale = "en",
  open,
  onOpenChange,
  email = "",
  onEmailChange,
  onContinue,
  onSocial,
  className,
}: AuthDialogProps) {
  const isAr = locale === "ar";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-slot="auth-dialog"
        dir={isAr ? "rtl" : "ltr"}
        className={cn(
          "max-w-[400px] gap-4 p-5 sm:rounded-2xl",
          isAr && "sm:text-right",
          className,
        )}
      >
        <DialogHeader className={cn(isAr && "sm:text-right")}>
          <LogoWordmark locale={locale} className="mb-2" />
          <DialogTitle>
            {isAr ? "تابع إلى ستارتر" : "Continue to Starter"}
          </DialogTitle>
          <DialogDescription>
            {isAr
              ? "أدخل بريدك للمتابعة أو استخدم حسابًا اجتماعيًا."
              : "Enter your email to continue, or use a social account."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onContinue} className="space-y-3">
          <FormField
            label={isAr ? "البريد" : "Email"}
            type="email"
            value={email}
            onChange={(e) => onEmailChange?.(e.target.value)}
            required
          />
          <Button
            type="submit"
            className="w-full bg-primary-main text-primary-contrast hover:bg-primary-darker"
          >
            {isAr ? "متابعة" : "Continue"}
          </Button>
        </form>

        <div
          className={cn(
            "flex items-center gap-3 text-[11px] text-text-secondary",
            isAr && "flex-row-reverse",
          )}
        >
          <span className="h-px flex-1 bg-border" />
          <span>{isAr ? "أو" : "or"}</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <div
          className={cn(
            "flex items-center justify-center gap-3",
            isAr && "flex-row-reverse",
          )}
        >
          <SocialIcon provider="google" onClick={() => onSocial?.("google")} />
          <SocialIcon provider="apple" onClick={() => onSocial?.("apple")} />
          <SocialIcon
            provider="facebook"
            onClick={() => onSocial?.("facebook")}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
