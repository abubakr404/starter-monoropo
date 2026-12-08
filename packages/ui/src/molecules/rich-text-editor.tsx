"use client";

import {
  ArrowClockwise,
  ArrowCounterClockwise,
  ArrowElbowDownLeft,
  Code,
  CodeBlock as CodeBlockIcon,
  CornersIn,
  CornersOut,
  Eraser,
  Image as ImageIcon,
  LinkBreak,
  LinkSimple as LinkIcon,
  ListBullets,
  ListChecks,
  ListNumbers,
  Minus,
  Quotes,
  Table as TableIcon,
  TextAlignCenter,
  TextAlignJustify,
  TextAlignLeft,
  TextAlignRight,
  TextB,
  TextItalic,
  TextStrikethrough,
  TextUnderline,
} from "@phosphor-icons/react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import * as React from "react";
import { createPortal } from "react-dom";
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
  /**
   * Show full toolbar groups (code/blockquote/hr/undo/redo) like Minimal `fullItem`.
   * Defaults to true so demos match the Full item reference.
   */
  fullItem?: boolean;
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

function ToolbarGroup({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-0.5">{children}</div>;
}

function headingLabel(editor: Editor): string {
  for (const level of [1, 2, 3, 4, 5, 6] as const) {
    if (editor.isActive("heading", { level })) return `Heading ${level}`;
  }
  return "Paragraph";
}

function RichTextToolbar({
  editor,
  fullItem,
  fullScreen,
  onToggleFullScreen,
}: {
  editor: Editor;
  fullItem: boolean;
  fullScreen: boolean;
  onToggleFullScreen: () => void;
}) {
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

  const onHeadingChange = React.useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const value = event.target.value;
      if (value === "paragraph") {
        editor.chain().focus().setParagraph().run();
        return;
      }
      const level = Number(value) as 1 | 2 | 3 | 4 | 5 | 6;
      editor.chain().focus().toggleHeading({ level }).run();
    },
    [editor],
  );

  return (
    <div
      data-slot="rich-text-toolbar"
      className="flex flex-wrap items-center gap-1 border-b border-border bg-background-paper px-2.5 py-2"
      role="toolbar"
      aria-label="Formatting"
    >
      <label className="sr-only" htmlFor="rich-text-heading">
        Heading
      </label>
      <select
        id="rich-text-heading"
        aria-label="Heading"
        className="h-8 max-w-[7.75rem] shrink-0 rounded-md border border-border bg-background-paper px-2 text-xs font-medium text-foreground"
        value={String(
          ([1, 2, 3, 4, 5, 6] as const).find((level) =>
            editor.isActive("heading", { level }),
          ) ?? "paragraph",
        )}
        onChange={onHeadingChange}
      >
        <option value="paragraph">Paragraph</option>
        <option value="1">Heading 1</option>
        <option value="2">Heading 2</option>
        <option value="3">Heading 3</option>
        <option value="4">Heading 4</option>
        <option value="5">Heading 5</option>
        <option value="6">Heading 6</option>
      </select>
      <span className="sr-only" aria-live="polite">
        {headingLabel(editor)}
      </span>

      <Separator orientation="vertical" className="mx-0.5 h-4" />

      <ToolbarGroup>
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
          label="Underline"
          pressed={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <TextUnderline className="size-4" weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Strike"
          pressed={editor.isActive("strike")}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <TextStrikethrough className="size-4" weight="bold" />
        </ToolbarBtn>
      </ToolbarGroup>

      <Separator orientation="vertical" className="mx-0.5 h-4" />

      <ToolbarGroup>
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
      </ToolbarGroup>

      <Separator orientation="vertical" className="mx-0.5 h-4" />

      <ToolbarGroup>
        <ToolbarBtn
          label="Align left"
          pressed={editor.isActive({ textAlign: "left" })}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <TextAlignLeft className="size-4" weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Align center"
          pressed={editor.isActive({ textAlign: "center" })}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <TextAlignCenter className="size-4" weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Align right"
          pressed={editor.isActive({ textAlign: "right" })}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <TextAlignRight className="size-4" weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Align justify"
          pressed={editor.isActive({ textAlign: "justify" })}
          onClick={() => editor.chain().focus().setTextAlign("justify").run()}
        >
          <TextAlignJustify className="size-4" weight="bold" />
        </ToolbarBtn>
      </ToolbarGroup>

      {fullItem ? (
        <>
          <Separator orientation="vertical" className="mx-0.5 h-4" />
          <ToolbarGroup>
            <ToolbarBtn
              label="Inline code"
              pressed={editor.isActive("code")}
              onClick={() => editor.chain().focus().toggleCode().run()}
            >
              <Code className="size-4" weight="bold" />
            </ToolbarBtn>
            <ToolbarBtn
              label="Code block"
              pressed={editor.isActive("codeBlock")}
              onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            >
              <CodeBlockIcon className="size-4" weight="bold" />
            </ToolbarBtn>
          </ToolbarGroup>
          <Separator orientation="vertical" className="mx-0.5 h-4" />
          <ToolbarGroup>
            <ToolbarBtn
              label="Blockquote"
              pressed={editor.isActive("blockquote")}
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
            >
              <Quotes className="size-4" weight="bold" />
            </ToolbarBtn>
            <ToolbarBtn
              label="Horizontal rule"
              onClick={() => editor.chain().focus().setHorizontalRule().run()}
            >
              <Minus className="size-4" weight="bold" />
            </ToolbarBtn>
          </ToolbarGroup>
        </>
      ) : null}

      <Separator orientation="vertical" className="mx-0.5 h-4" />

      <ToolbarGroup>
        <ToolbarBtn
          label="Link"
          pressed={editor.isActive("link")}
          onClick={setLink}
        >
          <LinkIcon className="size-4" weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Unset link"
          disabled={!editor.isActive("link")}
          onClick={() => editor.chain().focus().unsetLink().run()}
        >
          <LinkBreak className="size-4" weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn label="Image" onClick={addImage}>
          <ImageIcon className="size-4" weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn label="Insert table" onClick={insertTable}>
          <TableIcon className="size-4" weight="bold" />
        </ToolbarBtn>
      </ToolbarGroup>

      <Separator orientation="vertical" className="mx-0.5 h-4" />

      <ToolbarGroup>
        <ToolbarBtn
          label="Hard break"
          onClick={() => editor.chain().focus().setHardBreak().run()}
        >
          <ArrowElbowDownLeft className="size-4" weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Clear formatting"
          onClick={() =>
            editor.chain().focus().clearNodes().unsetAllMarks().run()
          }
        >
          <Eraser className="size-4" weight="bold" />
        </ToolbarBtn>
      </ToolbarGroup>

      {fullItem ? (
        <>
          <Separator orientation="vertical" className="mx-0.5 h-4" />
          <ToolbarGroup>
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
          </ToolbarGroup>
        </>
      ) : null}

      <Separator orientation="vertical" className="mx-0.5 h-4" />

      <ToolbarGroup>
        <ToolbarBtn
          label={fullScreen ? "Exit fullscreen" : "Fullscreen"}
          pressed={fullScreen}
          onClick={onToggleFullScreen}
        >
          {fullScreen ? (
            <CornersIn className="size-4" weight="bold" />
          ) : (
            <CornersOut className="size-4" weight="bold" />
          )}
        </ToolbarBtn>
      </ToolbarGroup>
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
  fullItem = true,
  "aria-label": ariaLabel = "Rich text editor",
}: RichTextEditorProps) {
  const onChangeRef = React.useRef(onChange);
  onChangeRef.current = onChange;
  const [fullScreen, setFullScreen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!fullScreen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [fullScreen]);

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

  const shell = (
    <div
      data-slot="rich-text-editor"
      data-figma-node="rich-text-editor"
      data-fullscreen={fullScreen ? "true" : undefined}
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-background-paper",
        fullScreen &&
          "fixed inset-4 z-[80] flex max-h-none flex-col shadow-2xl",
        className,
      )}
    >
      {!hideToolbar && editor ? (
        <div className={toolbarClassName}>
          <RichTextToolbar
            editor={editor}
            fullItem={fullItem}
            fullScreen={fullScreen}
            onToggleFullScreen={() => setFullScreen((prev) => !prev)}
          />
        </div>
      ) : null}
      <div
        className={cn(
          "ui-rich-text-content",
          fullScreen && "min-h-0 flex-1 overflow-auto",
        )}
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  );

  if (fullScreen && mounted) {
    return createPortal(
      <>
        <button
          type="button"
          aria-label="Exit fullscreen backdrop"
          className="fixed inset-0 z-[70] bg-black/40"
          onClick={() => setFullScreen(false)}
        />
        {shell}
      </>,
      document.body,
    );
  }

  return shell;
}

export type { Editor as RichTextEditorInstance };
