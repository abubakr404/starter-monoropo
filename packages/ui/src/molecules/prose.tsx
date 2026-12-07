"use client";

import * as React from "react";
import { PROSE_CLASS } from "../lib/prose";
import { cn } from "../lib/utils";

export type ProseProps = React.HTMLAttributes<HTMLDivElement> & {
  as?: "div" | "article" | "section";
};

/** Shared prose shell — apply to TipTap surface, HTML preview, and Markdown. */
export function Prose({
  as: Comp = "div",
  className,
  children,
  ...props
}: ProseProps) {
  return (
    <Comp
      data-slot="prose"
      className={cn(PROSE_CLASS, className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

export type ProseHtmlProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  html: string;
};

/** Render sanitized-by-caller HTML with the shared prose classes. */
export function ProseHtml({ html, className, ...props }: ProseHtmlProps) {
  return (
    <div
      data-slot="prose-html"
      className={cn(PROSE_CLASS, className)}
      dangerouslySetInnerHTML={{ __html: html }}
      {...props}
    />
  );
}
