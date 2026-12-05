"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuthLayout } from "./auth-layout";
import {
  LoginContent,
  type LoginContentProps,
} from "./login-content";

export type LoginPageProps = LoginContentProps & {
  /** Phone-frame chrome for gallery/QA demos. */
  framed?: boolean;
};

/**
 * Figma Login page `86:601` — mobile auth frame (AuthIconBadge header + LoginContent).
 */
export function LoginPage({
  locale = "en",
  framed = false,
  className,
  ...contentProps
}: LoginPageProps) {
  const body = (
    <LoginContent
      locale={locale}
      header="badge"
      className={cn(
        "border-0 bg-transparent p-0 shadow-none",
        className,
      )}
      {...contentProps}
    />
  );

  if (framed) {
    return (
      <div
        data-slot="login-page"
        data-framed="true"
        className="mx-auto w-[390px] overflow-hidden rounded-[28px] border border-border bg-card shadow-sm"
      >
        <div className="px-5 pb-8 pt-10">{body}</div>
      </div>
    );
  }

  return (
    <AuthLayout locale={locale} variant="centered">
      <div data-slot="login-page">{body}</div>
    </AuthLayout>
  );
}
