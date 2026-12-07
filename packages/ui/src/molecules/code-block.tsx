"use client";

import {
  ArrowsOutSimple,
  ArrowsInSimple,
  Check,
  CopySimple,
} from "@phosphor-icons/react";
import * as React from "react";
import { Button } from "../atoms/button";
import { cn } from "../lib/utils";

export type CodeBlockProps = React.HTMLAttributes<HTMLDivElement> & {
  code: string;
  language?: string;
  /** Show copy control (default true). */
  showCopy?: boolean;
  /** Allow expand/collapse for tall blocks (default true). */
  expandable?: boolean;
  /** Collapsed max height in px when expandable (default 220). */
  collapsedMaxHeight?: number;
};

/** Syntax/code block display with language label, optional copy + expand. */
export function CodeBlock({
  code,
  language = "text",
  showCopy = true,
  expandable = true,
  collapsedMaxHeight = 220,
  className,
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const preRef = React.useRef<HTMLPreElement>(null);
  const [overflows, setOverflows] = React.useState(false);

  React.useEffect(() => {
    const el = preRef.current;
    if (!el || !expandable) return;
    const measure = () => setOverflows(el.scrollHeight > collapsedMaxHeight + 8);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [code, collapsedMaxHeight, expandable]);

  const onCopy = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  }, [code]);

  return (
    <div
      data-slot="code-block"
      data-language={language}
      className={cn(
        "ui-code-block group relative overflow-hidden rounded-lg border border-[hsl(222_30%_18%)] bg-[hsl(222_35%_12%)] text-[hsl(210_20%_92%)]",
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-1.5">
        <span className="text-[11px] font-medium uppercase tracking-wide text-text-secondary">
          {language}
        </span>
        <div className="flex items-center gap-1">
          {expandable && overflows ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-7"
              aria-label={expanded ? "Collapse code" : "Expand code"}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? (
                <ArrowsInSimple className="size-3.5" weight="bold" />
              ) : (
                <ArrowsOutSimple className="size-3.5" weight="bold" />
              )}
            </Button>
          ) : null}
          {showCopy ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-7"
              aria-label={copied ? "Copied" : "Copy code"}
              onClick={onCopy}
            >
              {copied ? (
                <Check className="size-3.5 text-success-main" weight="bold" />
              ) : (
                <CopySimple className="size-3.5" weight="bold" />
              )}
            </Button>
          ) : null}
        </div>
      </div>
      <pre
        ref={preRef}
        className={cn(
          "m-0 overflow-x-auto p-3 text-[13px] leading-relaxed text-foreground",
          expandable && !expanded && "overflow-y-hidden",
        )}
        style={
          expandable && !expanded
            ? { maxHeight: collapsedMaxHeight }
            : undefined
        }
      >
        <code className={language ? `language-${language}` : undefined}>
          {code}
        </code>
      </pre>
    </div>
  );
}
