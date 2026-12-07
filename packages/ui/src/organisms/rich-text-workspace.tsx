"use client";

import type { Editor } from "@tiptap/react";
import * as React from "react";
import { RichTextEditor } from "../molecules/rich-text-editor";
import { ProseHtml } from "../molecules/prose";
import { cn } from "../lib/utils";

export type RichTextWorkspaceProps = {
  defaultValue?: string;
  value?: string;
  onChange?: (html: string, editor: Editor) => void;
  placeholder?: string;
  className?: string;
  /** Preview pane title (default "Preview"). */
  previewLabel?: string;
  /** Editor pane title (default "Editor"). */
  editorLabel?: string;
  locale?: "en" | "ar";
};

/**
 * Split pane: TipTap editor | live HTML preview (shared prose styles).
 * Matches the reference editor + Preview layout.
 */
export function RichTextWorkspace({
  defaultValue,
  value,
  onChange,
  placeholder,
  className,
  previewLabel,
  editorLabel,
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

  const edLabel =
    editorLabel ?? (locale === "ar" ? "المحرّر" : "Editor");
  const prevLabel =
    previewLabel ?? (locale === "ar" ? "معاينة" : "Preview");

  return (
    <div
      data-slot="rich-text-workspace"
      data-figma-node="rich-text-workspace"
      className={cn(
        "grid w-full gap-4 lg:grid-cols-2",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-2">
        <p className="text-xs font-medium text-text-secondary">{edLabel}</p>
        <RichTextEditor
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          placeholder={placeholder}
          className="min-h-[28rem]"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-2">
        <p className="text-xs font-medium text-text-secondary">{prevLabel}</p>
        <div className="min-h-[28rem] overflow-auto rounded-xl border border-border bg-background-paper px-4 py-3">
          <ProseHtml html={html || "<p></p>"} />
        </div>
      </div>
    </div>
  );
}
