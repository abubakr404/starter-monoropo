"use client";

import type { NodeViewProps } from "@tiptap/react";
import { NodeViewContent, NodeViewWrapper } from "@tiptap/react";
import * as React from "react";

/** TipTap NodeView: dark code block with language chip (Minimal parity). */
export function CodeHighlightBlock({
  node,
  extension,
  updateAttributes,
}: NodeViewProps) {
  const language = (node.attrs.language as string | null) ?? "null";
  const lowlight = extension.options.lowlight as {
    listLanguages: () => string[];
  };

  const onLanguageChange = React.useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const next = event.target.value;
      updateAttributes({ language: next === "null" ? null : next });
    },
    [updateAttributes],
  );

  const languages = React.useMemo(() => {
    try {
      return lowlight.listLanguages();
    } catch {
      return ["javascript", "typescript", "tsx", "css", "html", "json"];
    }
  }, [lowlight]);

  return (
    <NodeViewWrapper
      className="ui-prose-codeblock"
      data-slot="code-highlight-block"
    >
      <select
        name="language"
        contentEditable={false}
        value={language || "null"}
        onChange={onLanguageChange}
        className="ui-prose-lang-select"
        aria-label="Code language"
      >
        <option value="null">auto</option>
        <option disabled>—</option>
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
      <pre>
        <NodeViewContent as="code" />
      </pre>
    </NodeViewWrapper>
  );
}
