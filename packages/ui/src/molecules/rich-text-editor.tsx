"use client";

import {
  ArrowClockwise,
  ArrowCounterClockwise,
  ArrowElbowDownLeft,
  Code,
  CodeBlock as CodeBlockIcon,
  CornersIn,
  CornersOut,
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
import { BubbleMenu } from "@tiptap/react/menus";
import * as React from "react";
import { createPortal } from "react-dom";
import { Toggle } from "../atoms/toggle";
import { Separator } from "../atoms/separator";
import { motion, useReducedMotion } from "../lib/motion";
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
  /** Hide the floating selection bubble menu. */
  hideBubbleMenu?: boolean;
  "aria-label"?: string;
};

/**
 * Brand signature defaults shared by toolbar + bubble chrome.
 * Every value resolves to `--ui-*` tokens so consumers can restyle via CSS.
 */
const RT_BRAND_VARS = {
  "--rt-accent": "hsl(var(--ui-secondary-main))",
  "--rt-accent-contrast": "hsl(var(--ui-secondary-contrast))",
  "--rt-accent-soft": "var(--ui-secondary-8)",
  "--rt-selection-bg": "var(--ui-secondary-16)",
  "--rt-focus-ring": "hsl(var(--ui-secondary-main))",
  "--rt-icon-tile-radius": "var(--ui-radius-md)",
  "--rt-icon-tile-hover-bg": "var(--ui-primary-8)",
  "--rt-icon-tile-active-bg": "hsl(var(--ui-primary-main))",
  "--rt-icon-tile-active-fg": "hsl(var(--ui-primary-contrast))",
  "--rt-panel-radius": "var(--ui-radius-lg)",
  "--rt-panel-shadow":
    "0 12px 28px -16px var(--ui-primary-32), 0 4px 10px -6px var(--ui-primary-12)",
} as React.CSSProperties;

/** Main toolbar hit target — Minimal `ToolbarItem` is 28×28 with 18px icons. */
const TOOLBAR_BTN_CLASS =
  "!size-7 h-7 w-7 shrink-0 gap-0 rounded-[var(--rt-icon-tile-radius)] p-0 hover:!bg-[var(--rt-icon-tile-hover-bg)] focus-visible:!ring-[color:var(--rt-focus-ring)] data-[state=on]:!bg-[var(--rt-icon-tile-active-bg)] data-[state=on]:!text-[var(--rt-icon-tile-active-fg)] data-[state=on]:hover:!bg-[var(--rt-icon-tile-active-bg)]";
/** Explicit pixel size — flex Toggle children were collapsing SVG width to 0. */
const TOOLBAR_ICON_PX = 18;

/** Selection bubble is denser than the main toolbar (24×24 / 14px icons). */
const BUBBLE_BTN_CLASS =
  "!size-6 h-6 w-6 shrink-0 gap-0 rounded-[var(--rt-icon-tile-radius)] p-0 hover:!bg-[var(--rt-icon-tile-hover-bg)] focus-visible:!ring-[color:var(--rt-focus-ring)] data-[state=on]:!bg-[var(--rt-icon-tile-active-bg)] data-[state=on]:!text-[var(--rt-icon-tile-active-fg)] data-[state=on]:hover:!bg-[var(--rt-icon-tile-active-bg)]";
const BUBBLE_ICON_PX = 14;

/** Two-bar glyph — same signature mark used by Mega Menu, scoped to rich text. */
function RichTextBrandMark({ className }: { className?: string }) {
  return (
    <span
      data-slot="rich-text-brand-mark"
      aria-hidden
      className={cn("inline-flex w-3 shrink-0 flex-col items-start gap-[2px]", className)}
    >
      <span className="h-[3px] w-[58%] rounded-full bg-[var(--rt-accent)]" />
      <span className="h-[3px] w-full rounded-full bg-[var(--rt-accent)]" />
    </span>
  );
}

/** Short accent tongue on panel chrome (toolbar / bubble). */
function RichTextAccentTab({
  className,
  align = "start",
}: {
  className?: string;
  align?: "start" | "center";
}) {
  return (
    <span
      data-slot="rich-text-accent-tab"
      aria-hidden
      className={cn(
        // Keep inside the chrome box — editor shell uses overflow-hidden.
        "pointer-events-none absolute top-0 z-10 h-[3px] w-10 rounded-b-full bg-[var(--rt-accent)]",
        align === "center" ? "start-1/2 -translate-x-1/2 rtl:translate-x-1/2" : "start-3",
        className,
      )}
    />
  );
}

/** Keep editor glyphs from flex-shrinking to 0×N inside Toggle. */
function iconBoxStyle(size: number): React.CSSProperties {
  return {
    width: size,
    height: size,
    minWidth: size,
    minHeight: size,
    flexShrink: 0,
    display: "block",
  };
}

/** Minimal remix `toolbarIcons.clear` (T + slash) — closer to the user selection screenshot than Eraser. */
function FormatClearIcon({
  size = TOOLBAR_ICON_PX,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("shrink-0", className)}
      style={iconBoxStyle(size)}
      aria-hidden
    >
      <path d="M12.6512 14.0654L11.6047 20H9.57389L10.9247 12.339L3.51465 4.92892L4.92886 3.51471L20.4852 19.0711L19.071 20.4853L12.6512 14.0654ZM11.7727 7.53009L12.0425 5.99999H10.2426L8.24257 3.99999H19.9999V5.99999H14.0733L13.4991 9.25652L11.7727 7.53009Z" />
    </svg>
  );
}

function editorIconProps(size: number): {
  size: number;
  className: string;
  style: React.CSSProperties;
} {
  return {
    size,
    className: "shrink-0",
    style: iconBoxStyle(size),
  };
}

type ToolbarBtnProps = {
  pressed?: boolean;
  disabled?: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  density?: "toolbar" | "bubble";
};

function ToolbarBtn({
  pressed,
  disabled,
  label,
  onClick,
  children,
  density = "toolbar",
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
      className={density === "bubble" ? BUBBLE_BTN_CLASS : TOOLBAR_BTN_CLASS}
    >
      {children}
    </Toggle>
  );
}

function ToolbarGroup({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-0.5">{children}</div>;
}

function iconPx(density: "toolbar" | "bubble" = "toolbar") {
  return density === "bubble" ? BUBBLE_ICON_PX : TOOLBAR_ICON_PX;
}

function headingLabel(editor: Editor): string {
  for (const level of [1, 2, 3, 4, 5, 6] as const) {
    if (editor.isActive("heading", { level })) return `Heading ${level}`;
  }
  return "Paragraph";
}

function promptEditorLink(editor: Editor) {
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
}

/**
 * Floating selection toolbar — white rounded bubble above the selection.
 * Contents match the user Minimal screenshot for marks we ship:
 * Bold / Italic / Underline / Strike / Link / Unlink / Clear.
 * Deferred (not in Minimal next-ts stack): Google Translate, highlight AB/ab, case Tt.
 */
function RichTextBubbleMenu({ editor }: { editor: Editor }) {
  const px = iconPx("bubble");
  const reduceMotion = useReducedMotion();
  return (
    <BubbleMenu
      editor={editor}
      // Editor shell uses overflow-hidden; body avoids clipping the float.
      appendTo={() => document.body}
      options={{ placement: "top", offset: 8 }}
      shouldShow={({ editor: ed, state }) => {
        const { selection } = state;
        if (selection.empty || !ed.isEditable) return false;
        if (ed.isActive("codeBlock")) return false;
        return true;
      }}
      className={cn(
        "relative z-[90] flex items-center gap-0.5 rounded-[var(--rt-panel-radius)] border border-border bg-background-paper px-1.5 py-1 shadow-[var(--rt-panel-shadow)]",
        !reduceMotion && "ui-rt-bubble-enter",
      )}
      style={RT_BRAND_VARS}
      data-slot="rich-text-bubble-menu"
      role="toolbar"
      aria-label="Selection formatting"
    >
      <RichTextAccentTab align="center" />
      <ToolbarBtn
        density="bubble"
        label="Bold"
        pressed={editor.isActive("bold")}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <TextB {...editorIconProps(px)} weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        density="bubble"
        label="Italic"
        pressed={editor.isActive("italic")}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <TextItalic {...editorIconProps(px)} weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        density="bubble"
        label="Underline"
        pressed={editor.isActive("underline")}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <TextUnderline {...editorIconProps(px)} weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        density="bubble"
        label="Strike"
        pressed={editor.isActive("strike")}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <TextStrikethrough {...editorIconProps(px)} weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        density="bubble"
        label="Link"
        pressed={editor.isActive("link")}
        onClick={() => promptEditorLink(editor)}
      >
        <LinkIcon {...editorIconProps(px)} weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        density="bubble"
        label="Unset link"
        disabled={!editor.isActive("link")}
        onClick={() => editor.chain().focus().unsetLink().run()}
      >
        <LinkBreak {...editorIconProps(px)} weight="bold" />
      </ToolbarBtn>
      <ToolbarBtn
        density="bubble"
        label="Clear formatting"
        onClick={() =>
          editor.chain().focus().clearNodes().unsetAllMarks().run()
        }
      >
        <FormatClearIcon size={px} />
      </ToolbarBtn>
    </BubbleMenu>
  );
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
    promptEditorLink(editor);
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

  const reduceMotion = useReducedMotion();

  return (
    <div
      data-slot="rich-text-toolbar"
      className="relative flex flex-wrap items-center gap-1 border-b border-border bg-background-paper px-2.5 py-2"
      role="toolbar"
      aria-label="Formatting"
    >
      <RichTextAccentTab />
      <motion.span
        className="me-0.5 inline-flex items-center"
        initial={reduceMotion ? false : { opacity: 0, y: -2 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <RichTextBrandMark />
      </motion.span>
      <label className="sr-only" htmlFor="rich-text-heading">
        Heading
      </label>
      <select
        id="rich-text-heading"
        aria-label="Heading"
        className="h-7 max-w-[7.75rem] shrink-0 rounded-md border border-border bg-background-paper px-2 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--rt-focus-ring)]"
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
          <TextB {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Italic"
          pressed={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <TextItalic {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Underline"
          pressed={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <TextUnderline {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Strike"
          pressed={editor.isActive("strike")}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <TextStrikethrough {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
      </ToolbarGroup>

      <Separator orientation="vertical" className="mx-0.5 h-4" />

      <ToolbarGroup>
        <ToolbarBtn
          label="Bullet list"
          pressed={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <ListBullets {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Ordered list"
          pressed={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListNumbers {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Task list"
          pressed={editor.isActive("taskList")}
          onClick={() => editor.chain().focus().toggleTaskList().run()}
        >
          <ListChecks {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
      </ToolbarGroup>

      <Separator orientation="vertical" className="mx-0.5 h-4" />

      <ToolbarGroup>
        <ToolbarBtn
          label="Align left"
          pressed={editor.isActive({ textAlign: "left" })}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <TextAlignLeft {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Align center"
          pressed={editor.isActive({ textAlign: "center" })}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <TextAlignCenter {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Align right"
          pressed={editor.isActive({ textAlign: "right" })}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <TextAlignRight {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Align justify"
          pressed={editor.isActive({ textAlign: "justify" })}
          onClick={() => editor.chain().focus().setTextAlign("justify").run()}
        >
          <TextAlignJustify {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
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
              <Code {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
            </ToolbarBtn>
            <ToolbarBtn
              label="Code block"
              pressed={editor.isActive("codeBlock")}
              onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            >
              <CodeBlockIcon {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
            </ToolbarBtn>
          </ToolbarGroup>
          <Separator orientation="vertical" className="mx-0.5 h-4" />
          <ToolbarGroup>
            <ToolbarBtn
              label="Blockquote"
              pressed={editor.isActive("blockquote")}
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
            >
              <Quotes {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
            </ToolbarBtn>
            <ToolbarBtn
              label="Horizontal rule"
              onClick={() => editor.chain().focus().setHorizontalRule().run()}
            >
              <Minus {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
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
          <LinkIcon {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Unset link"
          disabled={!editor.isActive("link")}
          onClick={() => editor.chain().focus().unsetLink().run()}
        >
          <LinkBreak {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn label="Image" onClick={addImage}>
          <ImageIcon {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn label="Insert table" onClick={insertTable}>
          <TableIcon {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
      </ToolbarGroup>

      <Separator orientation="vertical" className="mx-0.5 h-4" />

      <ToolbarGroup>
        <ToolbarBtn
          label="Hard break"
          onClick={() => editor.chain().focus().setHardBreak().run()}
        >
          <ArrowElbowDownLeft {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
        </ToolbarBtn>
        <ToolbarBtn
          label="Clear formatting"
          onClick={() =>
            editor.chain().focus().clearNodes().unsetAllMarks().run()
          }
        >
          <FormatClearIcon size={TOOLBAR_ICON_PX} />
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
              <ArrowCounterClockwise {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
            </ToolbarBtn>
            <ToolbarBtn
              label="Redo"
              disabled={!editor.can().redo()}
              onClick={() => editor.chain().focus().redo().run()}
            >
              <ArrowClockwise {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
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
            <CornersIn {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
          ) : (
            <CornersOut {...editorIconProps(TOOLBAR_ICON_PX)} weight="bold" />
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
  hideBubbleMenu = false,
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
      style={RT_BRAND_VARS}
      className={cn(
        "ui-rich-text-brand overflow-hidden rounded-xl border border-border bg-background-paper",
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
      {!hideBubbleMenu && editor && editable ? (
        <RichTextBubbleMenu editor={editor} />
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
