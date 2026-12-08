"use client";

import * as React from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import { decodeHtmlEntities } from "../lib/decode-html-entities";
import { toMarkdownSource } from "../lib/html-to-markdown";
import { PROSE_CLASS } from "../lib/prose";
import { cn } from "../lib/utils";

export type MarkdownContentProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  /**
   * Markdown source (GFM), or HTML (e.g. TipTap output).
   * HTML is converted via Turndown — same path as Minimal `Markdown`.
   * Tables / TipTap task lists are kept as HTML and rendered via rehype-raw.
   */
  children: string;
  /** Extra react-markdown components override. */
  components?: Components;
};

function extractText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return "";
}

function isExternalHref(href: string): boolean {
  return /^(https?:|mailto:|tel:)/i.test(href) || href.startsWith("//");
}

function dataTypeOf(
  props: Record<string, unknown>,
): string | undefined {
  const value = props["data-type"];
  return typeof value === "string" ? value : undefined;
}

/**
 * TipTap / rehype / GFM pass checkbox state as boolean `true`, `""`, or `"checked"`.
 * Must not use `Boolean(value)` alone — empty string is falsy but means checked.
 * Controlled `checked` (not `defaultChecked`) is required so live editor→preview
 * toggles remount props and update the DOM.
 */
export function coerceCheckboxChecked(value: unknown): boolean {
  if (value === true || value === "") return true;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    return normalized === "checked" || normalized === "true";
  }
  return false;
}

function omitNodeProp<T extends Record<string, unknown>>(props: T) {
  const { node: _node, ...rest } = props;
  return rest;
}

const defaultComponents: Components = {
  a: ({ href, children, ...props }) => {
    const external = href ? isExternalHref(href) : false;
    return (
      <a
        href={href}
        className="ui-prose-link"
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...props}
      >
        {children}
      </a>
    );
  },
  img: ({ src, alt, ...props }) => (
    <img src={src} alt={alt ?? ""} className="ui-prose-image" {...props} />
  ),
  table: ({ children, ...props }) => (
    <div className="ui-prose-table-wrap">
      <table className="ui-prose-table" {...props}>
        {children}
      </table>
    </div>
  ),
  code: ({ className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className ?? "");
    const isBlock = Boolean(match) || String(children).includes("\n");
    if (!isBlock) {
      return (
        <code className={cn("ui-prose-inline-code", className)} {...props}>
          {children}
        </code>
      );
    }
    const language = match?.[1] ?? "text";
    const code = decodeHtmlEntities(extractText(children).replace(/\n$/, ""));
    // Minimal Markdown preview: dark <pre> only (no language chrome chip).
    return (
      <pre data-language={language}>
        <code className={cn(language !== "text" && `language-${language}`)}>
          {code}
        </code>
      </pre>
    );
  },
  pre: ({ children }) => <>{children}</>,
  blockquote: ({ children, ...props }) => (
    <blockquote className="ui-prose-blockquote" {...props}>
      {children}
    </blockquote>
  ),
  ul: ({ children, className, ...props }) => {
    const rest = omitNodeProp(props as Record<string, unknown>);
    const dataType = dataTypeOf(rest);
    const isTask =
      dataType === "taskList" ||
      (typeof className === "string" && className.includes("contains-task-list"));
    return (
      <ul
        className={cn(isTask && "ui-prose-task-list", className)}
        {...rest}
      >
        {children}
      </ul>
    );
  },
  li: ({ children, className, ...props }) => {
    const rest = omitNodeProp(props as Record<string, unknown>);
    const dataType = dataTypeOf(rest);
    const isTask =
      dataType === "taskItem" ||
      (typeof className === "string" && className.includes("task-list-item"));
    const dataChecked = rest["data-checked"];
    const checkedFromData =
      dataChecked === true ||
      dataChecked === "" ||
      dataChecked === "true";
    return (
      <li
        className={cn(isTask && "ui-prose-task-item", className)}
        {...rest}
        {...(isTask && dataChecked !== undefined
          ? { "data-checked": checkedFromData ? "true" : "false" }
          : {})}
      >
        {children}
      </li>
    );
  },
  input: ({ type, checked, className, ...props }) => {
    const rest = omitNodeProp(props as Record<string, unknown>);
    if (type === "checkbox") {
      const isChecked = coerceCheckboxChecked(checked);
      return (
        <input
          {...rest}
          type="checkbox"
          className={cn("ui-prose-checkbox", className)}
          disabled
          readOnly
          checked={isChecked}
          aria-checked={isChecked}
        />
      );
    }
    return (
      <input type={type} checked={checked} className={className} {...rest} />
    );
  },
};

/** Markdown / GFM renderer with shared prose styles (+ CodeBlock for fences). */
export function MarkdownContent({
  children,
  className,
  components,
  ...props
}: MarkdownContentProps) {
  const source = React.useMemo(() => toMarkdownSource(children), [children]);

  return (
    <div
      data-slot="markdown-content"
      className={cn(PROSE_CLASS, className)}
      {...props}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{ ...defaultComponents, ...components }}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}

/** Alias matching inventory / Minimal naming. */
export const Markdown = MarkdownContent;
