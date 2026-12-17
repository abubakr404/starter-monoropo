"use client";

import * as React from "react";
import { COMING_SOON_TARGET_MS, publicCopy, t } from "@/lib/public-copy";
import type { PublicLocale } from "@/lib/public-locale";

export interface ComingSoonCountdownProps {
  locale: PublicLocale;
  /** Freeze sample digits for static demos / screenshots. */
  frozen?: boolean;
  targetMs?: number;
}

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function partsFromMs(remaining: number) {
  const total = Math.max(0, Math.floor(remaining / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return { days, hours, minutes, seconds, done: remaining <= 0 };
}

/** Sample values shown in Figma for demos when `frozen`. */
const FROZEN_SAMPLE = { days: 18, hours: 10, minutes: 31, seconds: 54, done: false };

export function ComingSoonCountdown({
  locale,
  frozen = false,
  targetMs = COMING_SOON_TARGET_MS,
}: ComingSoonCountdownProps) {
  const [now, setNow] = React.useState(() => Date.now());

  React.useEffect(() => {
    if (frozen) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [frozen]);

  const parts = frozen ? FROZEN_SAMPLE : partsFromMs(targetMs - now);
  const cells = [
    { value: pad(parts.days), label: t(locale, publicCopy.comingSoon.days) },
    { value: pad(parts.hours), label: t(locale, publicCopy.comingSoon.hours) },
    {
      value: pad(parts.minutes),
      label: t(locale, publicCopy.comingSoon.minutes),
    },
    {
      value: pad(parts.seconds),
      label: t(locale, publicCopy.comingSoon.seconds),
    },
  ];

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-col items-center gap-3 sm:gap-4">
      <div className="grid w-full min-w-0 grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="flex min-w-0 flex-col items-center overflow-hidden rounded-[var(--ui-radius-lg,12px)] border border-border bg-card px-1.5 py-3 sm:px-2 sm:py-4"
          >
            <span className="text-xl font-bold tabular-nums text-foreground sm:text-2xl md:text-3xl">
              {parts.done ? "00" : cell.value}
            </span>
            <span className="mt-1 max-w-full truncate text-center text-[10px] text-text-secondary sm:text-ui-xs">
              {cell.label}
            </span>
          </div>
        ))}
      </div>
      <p className="w-full px-1 text-center text-pretty break-words text-ui-sm text-text-secondary">
        {parts.done
          ? t(locale, publicCopy.comingSoon.done)
          : t(locale, publicCopy.comingSoon.until)}
      </p>
      {!parts.done ? (
        <p className="w-full px-1 text-center text-pretty break-words text-ui-xs text-text-disabled">
          {t(locale, publicCopy.comingSoon.zeroHint)}
        </p>
      ) : null}
    </div>
  );
}
