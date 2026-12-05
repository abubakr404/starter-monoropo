"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "../atoms/button";
import { FormField } from "../molecules/form-field";
import { InputOTP } from "../atoms/input-otp";
import { LogoWordmark } from "../atoms/logo-wordmark";
import { AuthIconBadge } from "../atoms/auth-icon-badge";
import { SocialIcon } from "../atoms/social-icon";

export type LoginContentMode = "signIn" | "signUp" | "otp";
/** Figma Login page uses badge; dialogs/gallery may use wordmark. */
export type LoginContentHeader = "wordmark" | "badge" | "none";

export interface LoginContentProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "ar";
  mode?: LoginContentMode;
  header?: LoginContentHeader;
  email?: string;
  password?: string;
  name?: string;
  otp?: string;
  error?: string;
  loading?: boolean;
  onEmailChange?: (value: string) => void;
  onPasswordChange?: (value: string) => void;
  onNameChange?: (value: string) => void;
  onOtpChange?: (value: string) => void;
  onSubmit?: (e: React.FormEvent) => void;
  onModeChange?: (mode: LoginContentMode) => void;
  onSocial?: (provider: "google" | "apple" | "facebook") => void;
  onSkip?: () => void;
  showSkip?: boolean;
}

/**
 * Figma LoginContent `86:235` — Sign in / Sign up / OTP × EN/AR.
 */
export function LoginContent({
  locale = "en",
  mode = "signIn",
  header = "wordmark",
  email = "",
  password = "",
  name = "",
  otp = "",
  error,
  loading = false,
  onEmailChange,
  onPasswordChange,
  onNameChange,
  onOtpChange,
  onSubmit,
  onModeChange,
  onSocial,
  onSkip,
  showSkip = false,
  className,
  ...props
}: LoginContentProps) {
  const isAr = locale === "ar";

  const titles: Record<LoginContentMode, { en: string; ar: string }> = {
    signIn: { en: "Welcome back", ar: "مرحبًا بعودتك" },
    signUp: { en: "Create account", ar: "إنشاء حساب" },
    otp: { en: "Check your email", ar: "تحقق من بريدك" },
  };
  const subtitles: Record<LoginContentMode, { en: string; ar: string }> = {
    signIn: {
      en: "Sign in to continue to Starter.",
      ar: "سجّل الدخول للمتابعة إلى ستارتر.",
    },
    signUp: {
      en: "Start booking and hosting in minutes.",
      ar: "ابدأ الحجز والاستضافة خلال دقائق.",
    },
    otp: {
      en: "Enter the 6-digit code we sent you.",
      ar: "أدخل الرمز المكوّن من ٦ أرقام الذي أرسلناه.",
    },
  };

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
          header === "badge" ? "text-center" : isAr ? "text-right" : "text-left",
        )}
      >
        {header === "wordmark" ? <LogoWordmark locale={locale} /> : null}
        {header === "badge" ? (
          <div className="flex justify-center">
            <AuthIconBadge />
          </div>
        ) : null}
        <div>
          <h1 className="text-xl font-semibold text-foreground">
            {isAr ? titles[mode].ar : titles[mode].en}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {isAr ? subtitles[mode].ar : subtitles[mode].en}
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-3">
        {mode === "signUp" ? (
          <FormField
            label={isAr ? "الاسم" : "Full name"}
            value={name}
            onChange={(e) => onNameChange?.(e.target.value)}
            required
          />
        ) : null}
        {mode !== "otp" ? (
          <>
            <FormField
              label={isAr ? "البريد" : "Email"}
              type="email"
              value={email}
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
        ) : (
          <InputOTP value={otp} onValueChange={onOtpChange} length={6} />
        )}
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <Button
          type="submit"
          className="w-full bg-primary-main text-primary-contrast hover:bg-primary-darker"
          disabled={loading}
        >
          {loading
            ? isAr
              ? "جارٍ…"
              : "Working…"
            : mode === "otp"
              ? isAr
                ? "تأكيد"
                : "Verify"
              : mode === "signUp"
                ? isAr
                  ? "إنشاء حساب"
                  : "Create account"
                : isAr
                  ? "تسجيل الدخول"
                  : "Sign in"}
        </Button>
      </form>

      {mode !== "otp" ? (
        <>
          <div
            className={cn(
              "flex items-center gap-3 text-[11px] text-text-secondary",
              isAr && "flex-row-reverse",
            )}
          >
            <span className="h-px flex-1 bg-border" />
            <span>{isAr ? "أو المتابعة عبر" : "Or continue with"}</span>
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
        </>
      ) : null}

      <div className={cn("space-y-2 text-center text-sm", isAr && "text-right")}>
        {mode === "signIn" ? (
          <button
            type="button"
            className="text-text-secondary underline-offset-2 hover:underline"
            onClick={() => onModeChange?.("signUp")}
          >
            {isAr ? "ليس لديك حساب؟ أنشئ حسابًا" : "Need an account? Sign up"}
          </button>
        ) : mode === "signUp" ? (
          <button
            type="button"
            className="text-text-secondary underline-offset-2 hover:underline"
            onClick={() => onModeChange?.("signIn")}
          >
            {isAr ? "لديك حساب؟ سجّل الدخول" : "Have an account? Sign in"}
          </button>
        ) : (
          <button
            type="button"
            className="text-text-secondary underline-offset-2 hover:underline"
            onClick={() => onModeChange?.("signIn")}
          >
            {isAr ? "العودة لتسجيل الدخول" : "Back to sign in"}
          </button>
        )}
        {showSkip && onSkip ? (
          <div>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={onSkip}
              data-testid="skip-login"
            >
              {isAr ? "تخطّي تسجيل الدخول" : "Skip login"}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
