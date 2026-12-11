"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ProseEmbedProps = React.HTMLAttributes<HTMLElement> & {
  /** Media URL — iframe when `kind` is video/html, else image. */
  src: string;
  title?: string;
  caption?: string;
  kind?: "image" | "video" | "html";
  /** Aspect ratio CSS value (default 16 / 9). */
  aspectRatio?: string;
};

/**
 * Branded embed chrome for rich-text prose: accent tab, framed media, caption
 * with two-bar brand mark. Token-driven via `.ui-prose-embed` in globals.css.
 */
export function ProseEmbed({
  src,
  title,
  caption,
  kind = "image",
  aspectRatio = "16 / 9",
  className,
  ...props
}: ProseEmbedProps) {
  const mediaStyle = { aspectRatio } as React.CSSProperties;

  return (
    <figure
      data-slot="prose-embed"
      data-figma-node="prose-embed"
      className={cn("ui-prose-embed", className)}
      {...props}
    >
      {kind === "video" || kind === "html" ? (
        <iframe
          className="ui-prose-embed__media"
          src={src}
          title={title ?? caption ?? "Embedded content"}
          loading="lazy"
          referrerPolicy="no-referrer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={mediaStyle}
        />
      ) : (
        <img
          className="ui-prose-embed__media"
          src={src}
          alt={title ?? caption ?? ""}
          loading="lazy"
          style={mediaStyle}
        />
      )}
      {caption ? (
        <figcaption className="ui-prose-embed__caption">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
