import TurndownService from "turndown";
import { decodeHtmlEntities } from "./decode-html-entities";

const turndown = new TurndownService({
  codeBlockStyle: "fenced",
  fence: "```",
  headingStyle: "atx",
  bulletListMarker: "-",
});

turndown.addRule("strikethrough", {
  filter: ["del", "s"] as unknown as TurndownService.Filter,
  replacement(content) {
    return `~~${content}~~`;
  },
});

turndown.addRule("underline", {
  filter: ["u"] as unknown as TurndownService.Filter,
  replacement(content) {
    return content;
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
