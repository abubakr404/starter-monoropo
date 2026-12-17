import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export interface PolicyBlockProps {
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  /** Accent bar on the inline-start edge (Figma PolicyBlock `389:1872`). */
  accent?: boolean;
}

/**
 * Figma PolicyBlock `389:1872` — bordered content block with optional start accent.
 */
export function PolicyBlock({
  title,
  description,
  children,
  className,
  accent = true,
}: PolicyBlockProps) {
  return (
    <article
      data-slot="policy-block"
      className={cn(
        "relative overflow-hidden rounded-[var(--ui-radius-lg,12px)] border border-border bg-card p-5",
        accent &&
          "ps-5 before:absolute before:inset-y-0 before:start-0 before:w-1 before:bg-[hsl(var(--ui-secondary-main))]",
        className,
      )}
    >
      <h3 className="text-ui-base font-semibold text-foreground">{title}</h3>
      {description ? (
        <p className="mt-2 text-ui-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      ) : null}
      {children}
    </article>
  );
}
