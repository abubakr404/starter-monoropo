import { CodeBlockLowlight } from "@tiptap/extension-code-block-lowlight";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { TableKit } from "@tiptap/extension-table";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import StarterKit from "@tiptap/starter-kit";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { common, createLowlight } from "lowlight";
import type { Extensions } from "@tiptap/core";
import { CodeHighlightBlock } from "../molecules/code-highlight-block";

const lowlight = createLowlight(common);

export type RichTextExtensionOptions = {
  placeholder?: string;
};

/** TipTap extensions shared by RichTextEditor (and any consumer needing the same schema). */
export function createRichTextExtensions(
  options: RichTextExtensionOptions = {},
): Extensions {
  return [
    StarterKit.configure({
      codeBlock: false,
      code: {
        HTMLAttributes: { class: "ui-prose-inline-code" },
      },
      blockquote: {
        HTMLAttributes: { class: "ui-prose-blockquote" },
      },
      link: {
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          class: "ui-prose-link",
        },
      },
    }),
    Underline,
    TextAlign.configure({
      types: ["heading", "paragraph"],
    }),
    CodeBlockLowlight.extend({
      addNodeView() {
        return ReactNodeViewRenderer(CodeHighlightBlock);
      },
    }).configure({
      lowlight,
      defaultLanguage: "javascript",
      HTMLAttributes: {
        class: "ui-prose-codeblock",
      },
    }),
    TaskList.configure({
      HTMLAttributes: { class: "ui-prose-task-list" },
    }),
    TaskItem.configure({
      nested: true,
      HTMLAttributes: { class: "ui-prose-task-item" },
    }),
    TableKit.configure({
      table: {
        resizable: false,
        HTMLAttributes: { class: "ui-prose-table" },
      },
    }),
    Image.configure({
      HTMLAttributes: { class: "ui-prose-image" },
    }),
    Placeholder.configure({
      placeholder: options.placeholder ?? "Start writing…",
    }),
  ];
}
