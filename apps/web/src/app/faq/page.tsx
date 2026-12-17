"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@starter-monoropo/ui/molecules/accordion";
import { PublicShell } from "@/components/public-shell";
import { publicCopy, t } from "@/lib/public-copy";
import { usePublicLocale } from "@/lib/public-locale";

export default function FaqPage() {
  const [locale] = usePublicLocale();
  const copy = publicCopy.faq;

  return (
    <PublicShell>
      <header className="mb-6 space-y-3 sm:mb-7">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {t(locale, copy.title)}
        </h1>
        <p className="max-w-2xl text-ui-sm text-text-secondary sm:text-ui-base">
          {t(locale, copy.intro)}{" "}
          <Link
            href="/contact"
            className="text-foreground underline-offset-2 hover:underline"
          >
            {t(locale, copy.contactLink)}
          </Link>
          .
        </p>
      </header>

      <div className="w-full min-w-0 overflow-hidden rounded-[var(--ui-radius-lg,12px)] border border-border bg-card px-3 sm:px-5">
        <Accordion type="single" collapsible defaultValue="item-0">
          {copy.items.map((item, index) => (
            <AccordionItem key={item.q.en} value={`item-${index}`}>
              <AccordionTrigger className="min-h-11 gap-3 text-start text-ui-sm [&>svg]:shrink-0">
                <span className="min-w-0 flex-1 break-words text-start">
                  {t(locale, item.q)}
                </span>
              </AccordionTrigger>
              <AccordionContent className="break-words">
                {t(locale, item.a)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </PublicShell>
  );
}
