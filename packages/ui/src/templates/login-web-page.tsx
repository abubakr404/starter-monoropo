"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuthLayout } from "./auth-layout";
import {
  LoginWebContent,
  type LoginWebContentProps,
} from "./login-web-content";

/**
 * Figma LoginWeb page `86:808` — split brand pane + LoginWebContent.
 */
export function LoginWebPage({
  locale = "en",
  className,
  ...contentProps
}: LoginWebContentProps) {
  return (
    <AuthLayout locale={locale} variant="split" className={className}>
      <div data-slot="login-web-page">
        <LoginWebContent locale={locale} {...contentProps} />
      </div>
    </AuthLayout>
  );
}
