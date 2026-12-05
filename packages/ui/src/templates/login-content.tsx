"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "../atoms/button";
import { FormField } from "../molecules/form-field";
import { InputOTP } from "../atoms/input-otp";
import { LogoWordmark } from "../atoms/logo-wordmark";
import { AuthIconBadge } from "../atoms/auth-icon-badge";
import { CaretDown, Icon } from "../icons";

/** Figma LoginContent steps: phone · OTP · email (+ error badge state). */
export type LoginContentMode = "phone" | "otp" | "email" | "error";
/** Legacy aliases kept for route wiring during migration. */
export type LoginContentModeLegacy = "signIn" | "signUp";
export type LoginContentHeader = "wordmark" | "badge" | "none";

export interface LoginContentProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  mode?: LoginContentMode | LoginContentModeLegacy;
  header?: LoginContentHeader;
  email?: string;
  phone?: string;
  otp?: string;
  error?: string;
  loading?: boolean;
  onEmailChange?: (value: string) => void;
  onPhoneChange?: (value: string) => void;
  onOtpChange?: (value: string) => void;
  onSubmit?: (e: React.FormEvent) => void;
  onModeChange?: (mode: LoginContentMode) => void;
  onSkip?: () => void;
  showSkip?: boolean;
  /** @deprecated Password retained for /login route email demo login. */
  password?: string;
  onPasswordChange?: (value: string) => void;
  name?: string;
  onNameChange?: (value: string) => void;
  onSocial?: (provider: "google" | "apple" | "facebook") => void;
}

function normalizeMode(
  mode: LoginContentMode | LoginContentModeLegacy,
): LoginContentMode {
  if (mode === "signIn") return "email";
  if (mode === "signUp") return "phone";
  return mode;
}

/**
 * Figma LoginContent `86:235` — Phone / OTP / Email × EN/AR.
 */
export function LoginContent({
  locale = "en",
  mode: modeProp = "phone",
  header = "wordmark",
  email = "",
  phone = "50 123 4567",
  otp = "48",
  error,
  loading = false,
  onEmailChange,
  onPhoneChange,
  onOtpChange,
  onSubmit,
  onModeChange,
  onSkip,
  showSkip = false,
  password = "",
  onPasswordChange,
  className,
  ...props
}: LoginContentProps) {
  const isAr = locale === "ar";
  const mode = normalizeMode(modeProp);

  const copy = {
    phone: {
      title: isAr ? "تسجيل الدخول برقم الجوال" : "Sign in with phone",
      body: isAr
        ? "أدخل رقم جوالك لاستلام رمز التحقق لمرة واحدة."
        : "Enter your mobile number to receive a one-time code.",
      cta: isAr ? "متابعة" : "Continue",
    },
    otp: {
      title: isAr ? "أدخل رمز التحقق" : "Enter verification code",
      body: isAr
        ? "تم إرسال رمز مكون من ٦ أرقام إلى رقمك."
        : "We sent a 6-digit code to +966 50 123 4567.",
      cta: isAr ? "تحقق" : "Verify",
    },
    email: {
      title: isAr ? "تسجيل الدخول بالبريد" : "Sign in with email",
      body: isAr
        ? "استخدم بريدك الإلكتروني وكلمة المرور."
        : "Use your workspace email and password.",
      cta: isAr ? "متابعة" : "Continue",
    },
    error: {
      title: isAr ? "تعذر التحقق من الرمز" : "Verification failed",
      body: isAr
        ? "الرمز غير صالح أو منتهي الصلاحية. حاول مرة أخرى."
        : "The code entered is invalid or expired. Please try again.",
      cta: isAr ? "إعادة المحاولة" : "Try again",
    },
  }[mode];

  return (
    <div
      data-slot="login-content"
      data-mode={mode}
      data-header={header}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        "w-full max-w-[400px] space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "space-y-3",
          header === "badge" || mode === "error"
            ? "text-center"
            : "text-start",
        )}
      >
        {header === "wordmark" && mode !== "error" ? (
          <LogoWordmark locale={locale} />
        ) : null}
        {header === "badge" || mode === "error" ? (
          <div className="flex justify-center">
            <AuthIconBadge kind={mode === "error" ? "error" : "mail"} />
          </div>
        ) : null}
        <div>
          <h1 className="text-xl font-semibold text-foreground">
            {copy.title}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">{copy.body}</p>
        </div>
      </div>

      {mode === "error" ? (
        <Button
          type="button"
          className="w-full bg-primary-main text-primary-contrast hover:bg-primary-darker"
          onClick={() => onModeChange?.("otp")}
        >
          {copy.cta}
        </Button>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          {mode === "phone" ? (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">
                {isAr ? "رقم الجوال" : "Phone number"}
              </label>
              <div className="flex h-11 items-center gap-2 rounded-lg border border-input bg-background px-2.5">
                <button
                  type="button"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-sm text-foreground"
                  aria-label="Country code"
                >
                  <span aria-hidden>🇸🇦</span>
                  <span dir="ltr">+966</span>
                  <Icon icon={CaretDown} size={12} />
                </button>
                <input
                  dir="ltr"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => onPhoneChange?.(e.target.value)}
                  placeholder="50 123 4567"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-text-secondary"
                />
              </div>
            </div>
          ) : null}

          {mode === "otp" ? (
            <InputOTP
              value={otp}
              onValueChange={onOtpChange}
              length={6}
              className="w-full justify-between"
            />
          ) : null}

          {mode === "email" ? (
            <>
              <FormField
                label={isAr ? "البريد الإلكتروني" : "Email address"}
                type="email"
                value={email}
                placeholder="name@company.com"
                onChange={(e) => onEmailChange?.(e.target.value)}
                required
              />
              <FormField
                label={isAr ? "كلمة المرور" : "Password"}
                type="password"
                value={password}
                onChange={(e) => onPasswordChange?.(e.target.value)}
                required
              />
            </>
          ) : null}

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <Button
            type="submit"
            className="w-full bg-primary-main text-primary-contrast hover:bg-primary-darker"
            disabled={loading}
          >
            {loading ? (isAr ? "جارٍ…" : "Working…") : copy.cta}
          </Button>
        </form>
      )}

      {mode !== "error" && mode !== "otp" ? (
        <div className="flex flex-wrap justify-center gap-3 text-sm text-text-secondary">
          {mode === "phone" ? (
            <button
              type="button"
              className="underline-offset-2 hover:underline"
              onClick={() => onModeChange?.("email")}
            >
              {isAr ? "استخدم البريد بدلاً من ذلك" : "Use email instead"}
            </button>
          ) : (
            <button
              type="button"
              className="underline-offset-2 hover:underline"
              onClick={() => onModeChange?.("phone")}
            >
              {isAr ? "استخدم الجوال بدلاً من ذلك" : "Use phone instead"}
            </button>
          )}
        </div>
      ) : null}

      {mode === "otp" ? (
        <button
          type="button"
          className="block w-full text-center text-sm text-text-secondary underline-offset-2 hover:underline"
          onClick={() => onModeChange?.("phone")}
        >
          {isAr ? "تغيير الرقم" : "Change number"}
        </button>
      ) : null}

      {showSkip && onSkip ? (
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onSkip}
          data-testid="skip-login"
        >
          {isAr ? "تخطّي تسجيل الدخول" : "Skip login"}
        </Button>
      ) : null}
    </div>
  );
}
