"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import {
  LoginContent,
  type LoginContentMode,
  type LoginContentProps,
} from "./login-content";

export type LoginWebContentProps = Omit<LoginContentProps, "header"> & {
  /** Defaults to signIn — same modes as LoginContent. */
  mode?: LoginContentMode;
};

/**
 * Figma LoginWebContent `86:332` — form panel for LoginWeb split (no brand chrome;
 * wordmark lives on the AuthLayout brand pane).
 */
export function LoginWebContent({
  className,
  ...props
}: LoginWebContentProps) {
  return (
    <LoginContent
      data-slot="login-web-content"
      header="none"
      className={cn(
        "max-w-none border-0 bg-transparent p-0 shadow-none",
        className,
      )}
      {...props}
    />
  );
}
