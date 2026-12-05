"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/utils";

export type SocialProvider = "google" | "apple" | "facebook";

const socialIconVariants = cva(
  "inline-flex size-10 items-center justify-center rounded-lg border transition-colors",
  {
    variants: {
      tone: {
        light:
          "border-border bg-background text-foreground hover:bg-background-neutral",
        dark: "border-white/20 bg-transparent text-white hover:bg-white/10",
      },
    },
    defaultVariants: {
      tone: "light",
    },
  },
);

export interface SocialIconProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof socialIconVariants> {
  provider: SocialProvider;
}

function GoogleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="#4285F4"
        d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 5-0.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"
      />
      <path
        fill="#FBBC05"
        d="M6.4 13.9a6 6 0 0 1 0-3.8V7.5H3.1a10 10 0 0 0 0 9l3.3-2.6z"
      />
      <path
        fill="#EA4335"
        d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z"
      />
    </svg>
  );
}

function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M16.4 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.1 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1 2.6-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.2-.8-2.5-3.8zM14.3 6.5c.6-.7 1-1.7.9-2.7-1 .1-2.1.6-2.7 1.4-.6.7-1.1 1.7-.9 2.7 1.1.1 2.1-.5 2.7-1.4z" />
    </svg>
  );
}

function FacebookGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="#1877F2">
      <path d="M14.5 8.5V6.9c0-.7.1-1.1 1.1-1.1h1.4V3h-2.3C11.8 3 10.5 4.5 10.5 7v1.5H8.5V11h2v8h3v-8h2.1l.4-2.5h-2.5z" />
    </svg>
  );
}

const LABELS: Record<SocialProvider, string> = {
  google: "Google",
  apple: "Apple",
  facebook: "Facebook",
};

/**
 * Figma SocialIcon `87:295` — Google / Apple / Facebook × Light/Dark.
 */
export function SocialIcon({
  provider,
  tone = "light",
  className,
  ...props
}: SocialIconProps) {
  return (
    <button
      type="button"
      data-slot="social-icon"
      data-provider={provider}
      aria-label={LABELS[provider]}
      className={cn(socialIconVariants({ tone }), className)}
      {...props}
    >
      {provider === "google" ? (
        <GoogleGlyph className="size-5" />
      ) : provider === "apple" ? (
        <AppleGlyph className="size-5" />
      ) : (
        <FacebookGlyph className="size-5" />
      )}
    </button>
  );
}

export { socialIconVariants };
