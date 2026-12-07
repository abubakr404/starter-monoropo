"use client";

import {
  ArrowClockwise,
  ArrowCounterClockwise,
  Code,
  CodeBlock as CodeBlockIcon,
  Image as ImageIcon,
  LinkSimple as LinkIcon,
  ListBullets,
  ListChecks,
  ListNumbers,
  Minus,
  Quotes,
  Table as TableIcon,
  TextB,
  TextH,
  TextItalic,
  TextStrikethrough,
} from "@phosphor-icons/react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import * as React from "react";
import { Toggle } from "../atoms/toggle";
import { Separator } from "../atoms/separator";
import { PROSE_EDITOR_CLASS } from "../lib/prose";
import { createRichTextExtensions } from "../lib/rich-text-extensions";
import { cn } from "../lib/utils";

export type RichTextEditorProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (html: string, editor: Editor) => void;
  placeholder?: string;
  editable?: boolean;
  className?: string;
  editorClassName?: string;
  toolbarClassName?: string;
  /** Hide the formatting toolbar. */
  hideToolbar?: boolean;
  "aria-label"?: string;
};

type ToolbarBtnProps = {
  pressed?: boolean;
  disabled?: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
};

function ToolbarBtn({
  pressed,
  disabled,
  label,
  onClick,
  children,
}: ToolbarBtnProps) {
  return (
    <Toggle
      type="button"
      size="sm"
      pressed={pressed}
      disabled={disabled}
      aria-label={label}
      title={label}
      onPressedChange={() => onClick()}
      className="size-8 shrink-0 p-0 data-[state=on]:bg-primary-lighter data-[state=on]:text-primary-darker"
    >
      {children}
    </Toggle>
  );
}

function RichTextToolbar({ editor }: { editor: Editor }) {
  const setLink = React.useCallback(() => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const next = window.prompt("URL", prev ?? "https://");
    if (next === null) return;
    if (next.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: next.trim() })
      .run();
  }, [editor]);

  const addImage = React.useCallback(() => {
    const src = window.prompt("Image URL", "https://");
    if (!src) return;
    editor.chain().focus().setImage({ src: src.trim() }).run();
  }, [editor]);

  const insertTable = React.useCallback(() => {
    editor
      .chain()
      .focus()
      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
      .run();
  }, [editor]);

  return (
    <div
      data-slot="rich-text-toolbar"
      className="flex flex-wrap items-center gap-0.5 border-b border-border bg-background-paper px-2 py-1.5"
      role="toolbar"
      aria-label="Formatting"
    >
      <ToolbarBtn
        label="Bold"
        pressed={editor.isActive("bold")}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <TextB className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        label="Italic"
        pressed={editor.isActive("italic")}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <TextItalic className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        label="Strike"
        pressed={editor.isActive("strike")}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <TextStrikethrough className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        label="Inline code"
        pressed={editor.isActive("code")}
        onClick={() => editor.chain().focus().toggleCode().run()}
      >
        <Code className="size-4" weight="bold" />
      </ToolbarBtn>
      <Separator orientation="vertical" className="mx-1 h-5" />
      <ToolbarBtn
        label="Heading 1"
        pressed={editor.isActive("heading", { level: 1 })}
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 1 }).run()
        }
      >
        <span className="flex items-center gap-0.5 text-[11px] font-bold">
          <TextH className="size-3.5" weight="bold" />1
        </span>
      </ToolbarBtn>
      <ToolbarBtn
        label="Heading 2"
        pressed={editor.isActive("heading", { level: 2 })}
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
      >
        <span className="flex items-center gap-0.5 text-[11px] font-bold">
          <TextH className="size-3.5" weight="bold" />2
        </span>
      </ToolbarBtn>
      <Separator orientation="vertical" className="mx-1 h-5" />
      <ToolbarBtn
        label="Bullet list"
        pressed={editor.isActive("bulletList")}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <ListBullets className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        label="Ordered list"
        pressed={editor.isActive("orderedList")}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListNumbers className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        label="Task list"
        pressed={editor.isActive("taskList")}
        onClick={() => editor.chain().focus().toggleTaskList().run()}
      >
        <ListChecks className="size-4" weight="bold" />
      </ToolbarBtn>
      <Separator orientation="vertical" className="mx-1 h-5" />
      <ToolbarBtn
        label="Blockquote"
        pressed={editor.isActive("blockquote")}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <Quotes className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        label="Code block"
        pressed={editor.isActive("codeBlock")}
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
      >
        <CodeBlockIcon className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn label="Link" pressed={editor.isActive("link")} onClick={setLink}>
        <LinkIcon className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn label="Image" onClick={addImage}>
        <ImageIcon className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn label="Insert table" onClick={insertTable}>
        <TableIcon className="size-4" weight="bold" />
      </ToolbarBtn>
      <Separator orientation="vertical" className="mx-1 h-5" />
      <ToolbarBtn
        label="Undo"
        disabled={!editor.can().undo()}
        onClick={() => editor.chain().focus().undo().run()}
      >
        <ArrowCounterClockwise className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        label="Redo"
        disabled={!editor.can().redo()}
        onClick={() => editor.chain().focus().redo().run()}
      >
        <ArrowClockwise className="size-4" weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        label="Horizontal rule"
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
      >
        <Minus className="size-4" weight="bold" />
      </ToolbarBtn>
    </div>
  );
}

/**
 * TipTap-based rich text editor with toolbar.
 * Prefer for authoring; use MarkdownContent for Markdown display.
 */
export function RichTextEditor({
  value,
  defaultValue,
  onChange,
  placeholder,
  editable = true,
  className,
  editorClassName,
  toolbarClassName,
  hideToolbar = false,
  "aria-label": ariaLabel = "Rich text editor",
}: RichTextEditorProps) {
  const onChangeRef = React.useRef(onChange);
  onChangeRef.current = onChange;

  const editor = useEditor({
    immediatelyRender: false,
    editable,
    extensions: createRichTextExtensions({ placeholder }),
    content: value ?? defaultValue ?? "",
    editorProps: {
      attributes: {
        class: cn(PROSE_EDITOR_CLASS, editorClassName),
        "aria-label": ariaLabel,
      },
    },
    onUpdate: ({ editor: ed }) => {
      onChangeRef.current?.(ed.getHTML(), ed);
    },
  });

  React.useEffect(() => {
    if (!editor || value === undefined) return;
    const current = editor.getHTML();
    if (value !== current) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [editor, value]);

  React.useEffect(() => {
    if (!editor) return;
    editor.setEditable(editable);
  }, [editor, editable]);

  return (
    <div
      data-slot="rich-text-editor"
      data-figma-node="rich-text-editor"
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-background-paper",
        className,
      )}
    >
      {!hideToolbar && editor ? (
        <div className={toolbarClassName}>
          <RichTextToolbar editor={editor} />
        </div>
      ) : null}
      <EditorContent editor={editor} />
    </div>
  );
}

export type { Editor as RichTextEditorInstance };
