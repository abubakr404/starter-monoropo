import * as React from "react";
import { cn } from "../../lib/utils";
import noResults from "./no-results.svg";
import noData from "./no-data.svg";
import noMessages from "./no-messages.svg";
import emptyCart from "./empty-cart.svg";
import errorSvg from "./error.svg";
import successSvg from "./success.svg";
import uploadSvg from "./upload.svg";
import emptyFiles from "./empty-files.svg";
import welcomeSvg from "./welcome.svg";
import onboardingSvg from "./onboarding.svg";

export type EmptyIllustrationName =
  | "no-results"
  | "no-data"
  | "no-messages"
  | "empty-cart"
  | "error"
  | "success"
  | "upload"
  | "empty-files"
  | "welcome"
  | "onboarding"
  | "no-connection"
  | "access-denied";

const ILLUSTRATION_SRC: Partial<Record<EmptyIllustrationName, string>> = {
  "no-results": noResults,
  "no-data": noData,
  "no-messages": noMessages,
  "empty-cart": emptyCart,
  error: errorSvg,
  success: successSvg,
  upload: uploadSvg,
  "empty-files": emptyFiles,
  welcome: welcomeSvg,
  onboarding: onboardingSvg,
};

function GeometricCloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden>
      <rect width="240" height="180" fill="hsl(var(--ui-background-paper))" rx="16" />
      <path
        d="M70 110c-18 0-32-12-32-28s14-28 32-28c4-18 20-30 40-30 22 0 40 16 42 36 16 2 28 14 28 30 0 18-14 30-32 30H70z"
        fill="hsl(var(--ui-primary-lighter))"
        stroke="hsl(var(--ui-primary-main))"
        strokeWidth="3"
      />
      <path
        d="M118 118v18M106 128h24M112 136h12"
        stroke="hsl(var(--ui-grey-900))"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GeometricLock({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden>
      <rect width="240" height="180" fill="hsl(var(--ui-background-paper))" rx="16" />
      <rect
        x="78"
        y="78"
        width="84"
        height="58"
        rx="12"
        fill="hsl(var(--ui-primary-lighter))"
        stroke="hsl(var(--ui-primary-main))"
        strokeWidth="3"
      />
      <path
        d="M96 78v-14a24 24 0 0 1 48 0v14"
        fill="none"
        stroke="hsl(var(--ui-primary-main))"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="120" cy="104" r="6" fill="hsl(var(--ui-primary-main))" />
    </svg>
  );
}

export interface EmptyIllustrationProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  name: EmptyIllustrationName;
}

export function EmptyIllustration({
  name,
  className,
  alt = "",
  ...props
}: EmptyIllustrationProps) {
  if (name === "no-connection") {
    return <GeometricCloud className={cn("h-[180px] w-[240px]", className)} />;
  }
  if (name === "access-denied") {
    return <GeometricLock className={cn("h-[180px] w-[240px]", className)} />;
  }
  const src = ILLUSTRATION_SRC[name];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={alt}
      className={cn("h-[180px] w-[240px] object-contain", className)}
      {...props}
    />
  );
}
