"use client";

import type { Editor } from "@tiptap/react";
import * as React from "react";
import { RichTextEditor } from "../molecules/rich-text-editor";
import { MarkdownContent } from "../molecules/markdown";
import { cn } from "../lib/utils";

export type RichTextWorkspaceProps = {
  defaultValue?: string;
  value?: string;
  onChange?: (html: string, editor: Editor) => void;
  placeholder?: string;
  className?: string;
  /** Preview pane title (default "Preview"). */
  previewLabel?: string;
  /** Editor pane title — omitted by default to match Minimal Full item chrome. */
  editorLabel?: string;
  /** Show full toolbar groups (default true). */
  fullItem?: boolean;
  locale?: "en" | "ar";
};

/**
 * Split pane: TipTap editor | live Markdown preview (HTML→MD like Minimal).
 */
export function RichTextWorkspace({
  defaultValue,
  value,
  onChange,
  placeholder,
  className,
  previewLabel,
  editorLabel,
  fullItem = true,
  locale = "en",
}: RichTextWorkspaceProps) {
  const [html, setHtml] = React.useState(value ?? defaultValue ?? "");

  React.useEffect(() => {
    if (value !== undefined) setHtml(value);
  }, [value]);

  const handleChange = React.useCallback(
    (next: string, editor: Editor) => {
      setHtml(next);
      onChange?.(next, editor);
    },
    [onChange],
  );

  const prevLabel =
    previewLabel ?? (locale === "ar" ? "معاينة" : "Preview");

  return (
    <div
      data-slot="rich-text-workspace"
      data-figma-node="rich-text-workspace"
      className={cn("grid w-full gap-4 lg:grid-cols-2", className)}
    >
      <div className="flex min-w-0 flex-col gap-2">
        {editorLabel ? (
          <p className="text-xs font-medium text-text-secondary">{editorLabel}</p>
        ) : null}
        <RichTextEditor
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          placeholder={placeholder}
          fullItem={fullItem}
          className="min-h-[28rem]"
        />
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="flex min-h-[28rem] flex-col overflow-hidden rounded-xl border border-border bg-background-paper">
          <div className="border-b border-border bg-background-neutral px-4 py-2.5">
            <p className="text-sm font-semibold text-foreground">{prevLabel}</p>
          </div>
          <div className="min-h-0 flex-1 overflow-auto px-4 py-3">
            <MarkdownContent>{html || ""}</MarkdownContent>
          </div>
        </div>
      </div>
    </div>
  );
}
