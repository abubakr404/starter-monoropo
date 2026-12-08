import type { Filter, Node } from "turndown";
import TurndownService from "turndown";
import { decodeHtmlEntities } from "./decode-html-entities";

/**
 * TipTap / HTML tags to preserve as raw HTML (Minimal `html-to-markdown` keep rule).
 * `pre`/`code` stay convertible so fenced Markdown code blocks still work.
 * Tables + TipTap task lists must stay HTML — default Turndown flattens them.
 */
const KEEP_TAGS = [
  "a",
  "blockquote",
  "br",
  "div",
  "em",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "i",
  "img",
  "input",
  "label",
  "li",
  "ol",
  "p",
  "s",
  "span",
  "strong",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "tr",
  "u",
  "ul",
] as const;

type KeepNode = HTMLElement & {
  isBlock: boolean;
  outerHTML: string;
};

const turndown = new TurndownService({
  codeBlockStyle: "fenced",
  fence: "```",
  headingStyle: "atx",
  bulletListMarker: "-",
});

/**
 * Preserve structure Turndown would otherwise destroy (GFM tables, TipTap task lists).
 * Mirrors Minimal: https://github.com/mixmark-io/turndown/issues/241#issuecomment-400591362
 */
turndown.addRule("keep", {
  filter: KEEP_TAGS as unknown as Filter,
  replacement(_content: string, node: Node) {
    const el = node as KeepNode;
    return el?.isBlock ? `\n\n${el.outerHTML}\n\n` : el.outerHTML;
  },
});

/** Convert HTML (e.g. TipTap output) to Markdown — mirrors Minimal `html-to-markdown`. */
export function htmlToMarkdown(html: string): string {
  return decodeHtmlEntities(turndown.turndown(html ?? "").trim());
}

/** Heuristic: treat content as Markdown when it already looks like MD, not raw HTML. */
export function isMarkdownContent(content: string): boolean {
  const trimmed = content.trim();
  if (!trimmed) return true;
  if (/^<[a-z][\s\S]*>/i.test(trimmed)) return false;
  const patterns = [
    /^#+\s/m,
    /^(\*|-|\d+\.)\s/m,
    /^```/m,
    /^\|/m,
    /^(\s*)[*+-] \[[ xX]\]\s/m,
    /!\[[^\]]*]\([^)]+\)/,
    /\[[^\]]*]\([^)]+\)/,
  ];
  return patterns.some((pattern) => pattern.test(trimmed));
}

/** Normalize preview input: keep Markdown, convert HTML via Turndown. */
export function toMarkdownSource(content: string): string {
  const cleaned = String(content ?? "").trim();
  if (!cleaned) return "";
  return isMarkdownContent(cleaned) ? cleaned : htmlToMarkdown(cleaned);
}
