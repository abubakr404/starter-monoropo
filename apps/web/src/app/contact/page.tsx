"use client";

import * as React from "react";
import { Button } from "@starter-monoropo/ui/atoms/button";
import { Label } from "@starter-monoropo/ui/atoms/label";
import { Textarea } from "@starter-monoropo/ui/atoms/textarea";
import { FormField } from "@starter-monoropo/ui/molecules/form-field";
import {
  CalendarBlank,
  ChatCircleDots,
  EnvelopeSimple,
  Icon,
  ShieldCheck,
} from "@starter-monoropo/ui/icons";
import { PublicShell } from "@/components/public-shell";
import { publicCopy, t } from "@/lib/public-copy";
import { usePublicLocale } from "@/lib/public-locale";

const CHANNEL_ICONS = {
  envelope: EnvelopeSimple,
  chat: ChatCircleDots,
  shield: ShieldCheck,
  calendar: CalendarBlank,
} as const;

export default function ContactPage() {
  const [locale] = usePublicLocale();
  const copy = publicCopy.contact;
  const [sent, setSent] = React.useState(false);

  return (
    <PublicShell>
      <header className="mb-6 space-y-3 sm:mb-7">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t(locale, copy.title)}
        </h1>
        <p className="max-w-2xl text-ui-sm text-text-secondary sm:text-ui-base">
          {t(locale, copy.intro)}
        </p>
      </header>

      <div className="grid min-w-0 gap-5 sm:gap-7 lg:grid-cols-2">
        <aside className="order-2 flex min-w-0 flex-col gap-2 lg:order-1">
          {copy.channels.map((channel) => {
            const value =
              typeof channel.value === "string"
                ? channel.value
                : t(locale, channel.value);
            const Phosphor = CHANNEL_ICONS[channel.icon];
            return (
              <div
                key={channel.icon}
                className="flex min-w-0 items-center gap-3 rounded-[var(--ui-radius-lg,12px)] border border-border bg-card px-3 py-3.5 sm:px-4"
              >
                <Icon
                  icon={Phosphor}
                  size={24}
                  weight="regular"
                  className="shrink-0 text-foreground"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-ui-sm font-semibold text-foreground">
                    {t(locale, channel.title)}
                  </p>
                  <p className="break-words text-ui-sm text-text-secondary">
                    {value}
                  </p>
                </div>
              </div>
            );
          })}
        </aside>

        <form
          className="order-1 flex min-w-0 flex-col gap-4 rounded-[var(--ui-radius-lg,12px)] border border-border bg-card p-4 sm:p-6 lg:order-2"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <FormField
            label={t(locale, copy.name)}
            name="name"
            placeholder={t(locale, copy.namePh)}
            required
            className="w-full"
          />
          <FormField
            label={t(locale, copy.email)}
            name="email"
            type="email"
            placeholder={t(locale, copy.emailPh)}
            required
            className="w-full"
            autoComplete="email"
          />
          <div className="w-full space-y-2">
            <Label htmlFor="contact-message">{t(locale, copy.message)}</Label>
            <Textarea
              id="contact-message"
              name="message"
              placeholder={t(locale, copy.messagePh)}
              required
              rows={4}
              className="min-h-28 w-full"
            />
          </div>
          <div className="w-full">
            <Button type="submit" className="h-11 w-full sm:h-10 sm:w-auto">
              {t(locale, copy.send)}
            </Button>
            {sent ? (
              <p
                className="mt-2 text-ui-sm text-[hsl(var(--ui-success-main))]"
                role="status"
              >
                {locale === "ar"
                  ? "تم استلام رسالتك (عرض تجريبي)."
                  : "Message received (demo only)."}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </PublicShell>
  );
}
