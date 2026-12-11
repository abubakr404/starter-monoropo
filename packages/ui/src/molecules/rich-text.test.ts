import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { decodeHtmlEntities } from "../lib/decode-html-entities";
import {
  htmlToMarkdown,
  isMarkdownContent,
  toMarkdownSource,
} from "../lib/html-to-markdown";
import { PROSE_CLASS, PROSE_EDITOR_CLASS } from "../lib/prose";
import { createRichTextExtensions } from "../lib/rich-text-extensions";
import {
  RICH_TEXT_DEMO_HTML,
  RICH_TEXT_DEMO_MARKDOWN,
  RICH_TEXT_EDITOR_DEMO_HTML,
} from "../lib/rich-text-demo-content";
import { figmaComponentNodes } from "../theme/figma-bridge";
import {
  coerceCheckboxChecked,
  MarkdownContent,
} from "./markdown";

describe("Rich text surface", () => {
  it("exposes shared prose class tokens", () => {
    expect(PROSE_CLASS).toContain("ui-prose");
    expect(PROSE_EDITOR_CLASS).toContain("ui-prose");
    expect(PROSE_EDITOR_CLASS).toContain("ui-rich-text-content");
  });

  it("builds TipTap extensions including underline, align, code, tasks, table, image", () => {
    const extensions = createRichTextExtensions({ placeholder: "Write…" });
    const names = extensions.map((ext: { name: string }) => ext.name);
    expect(names).toEqual(
      expect.arrayContaining([
        "starterKit",
        "underline",
        "textAlign",
        "codeBlock",
        "taskList",
        "taskItem",
        "tableKit",
        "image",
        "placeholder",
      ]),
    );
  });

  it("keeps selection-bubble deferred extras out of the TipTap schema", () => {
    // Bubble ships B/I/U/S/Link/Unlink/Clear. Minimal next-ts has no BubbleMenu
    // source; screenshot extras (Translate / highlight AB·ab / case Tt) stay out.
    const extensions = createRichTextExtensions();
    const names = extensions.map((ext: { name: string }) => ext.name);
    expect(names).not.toEqual(expect.arrayContaining(["highlight"]));
    expect(names).not.toEqual(expect.arrayContaining(["textStyle"]));
  });

  it("pins selection-bubble density constants (24 hit / 14 icon vs toolbar 28 / 18)", async () => {
    const source = await import("node:fs/promises").then((fs) =>
      fs.readFile(new URL("./rich-text-editor.tsx", import.meta.url), "utf8"),
    );
    expect(source).toContain("const TOOLBAR_ICON_PX = 18");
    expect(source).toContain("const BUBBLE_ICON_PX = 14");
    expect(source).toContain('!size-7');
    expect(source).toContain('!size-6');
    expect(source).toContain("appendTo={() => document.body}");
    expect(source).toContain("FormatClearIcon");
    expect(source).toContain('data-slot="rich-text-bubble-menu"');
  });

  it("keeps rich-text brand signature token-driven (no hardcoded hex)", async () => {
    const source = await import("node:fs/promises").then((fs) =>
      fs.readFile(new URL("./rich-text-editor.tsx", import.meta.url), "utf8"),
    );
    expect(source).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(source).toContain('"--rt-accent": "hsl(var(--ui-secondary-main))"');
    expect(source).toContain(
      '"--rt-icon-tile-active-bg": "hsl(var(--ui-primary-main))"',
    );
    expect(source).toContain('data-slot="rich-text-brand-mark"');
    expect(source).toContain('data-slot="rich-text-accent-tab"');
    expect(source).toContain("useReducedMotion");
    expect(source).toContain("ui-rt-bubble-enter");
  });

  it("brands prose links, code blocks, and embeds via --rt-* tokens", async () => {
    const fs = await import("node:fs/promises");
    const css = await fs.readFile(
      new URL("../globals.css", import.meta.url),
      "utf8",
    );
    const codeBlock = await fs.readFile(
      new URL("./code-block.tsx", import.meta.url),
      "utf8",
    );
    const embed = await fs.readFile(
      new URL("./prose-embed.tsx", import.meta.url),
      "utf8",
    );
    expect(css).toContain("--rt-link: hsl(var(--ui-secondary-main))");
    expect(css).toContain("--rt-code-bg: hsl(var(--ui-primary-main))");
    expect(css).toContain("border-inline-start: 3px solid var(--rt-code-accent)");
    expect(css).toContain(".ui-prose-embed");
    expect(css).toMatch(/\.ui-prose-link[\s\S]*color:\s*var\(--rt-link\)/);
    expect(css).not.toMatch(/\.ui-prose-link[\s\S]{0,120}ui-success-500/);
    expect(codeBlock).not.toMatch(/hsl\(222_/);
    expect(codeBlock).toContain("ui-code-block");
    expect(embed).toContain('data-slot="prose-embed"');
    expect(embed).toContain("ui-prose-embed");
  });

  it("converts TipTap HTML to Markdown like Minimal (keep structure)", () => {
    expect(isMarkdownContent("# Hello")).toBe(true);
    expect(isMarkdownContent("- [x] Task")).toBe(true);
    expect(isMarkdownContent("<h1>Hello</h1>")).toBe(false);
    // Minimal keep rule: headings/paragraphs stay HTML for rehype-raw preview.
    expect(htmlToMarkdown("<h1>Hello</h1><p>World</p>")).toContain("<h1>Hello</h1>");
    expect(toMarkdownSource("<p><strong>Bold</strong></p>")).toContain(
      "<strong>Bold</strong>",
    );
    expect(toMarkdownSource("## Already MD")).toBe("## Already MD");
  });

  it("keeps GFM tables and TipTap task lists through Turndown", () => {
    const tableHtml =
      '<table><tbody><tr><th><p>Syntax</p></th><th><p>Description</p></th></tr><tr><td><p>Header</p></td><td><p>Title</p></td></tr></tbody></table>';
    const taskHtml =
      '<ul data-type="taskList"><li data-checked="true" data-type="taskItem"><label><input type="checkbox" checked="checked"><span></span></label><div><p>Write the press release</p></div></li><li data-checked="false" data-type="taskItem"><label><input type="checkbox"><span></span></label><div><p>Update the website</p></div></li></ul>';

    const tableMd = htmlToMarkdown(tableHtml);
    expect(tableMd).toContain("<table>");
    expect(tableMd).toContain("<th>");
    expect(tableMd).toContain("Syntax");
    expect(tableMd).not.toMatch(/^Syntax\s*$/m);

    const taskMd = htmlToMarkdown(taskHtml);
    expect(taskMd).toContain('data-type="taskList"');
    expect(taskMd).toContain('type="checkbox"');
    expect(taskMd).toContain('data-checked="true"');
    expect(taskMd).toContain('data-checked="false"');
    expect(taskMd).toContain('checked="checked"');
    expect(taskMd).toContain("Write the press release");
    expect(taskMd).not.toMatch(/^- {3}Write the press release/m);

    expect(toMarkdownSource(tableHtml)).toContain("<table>");
    expect(toMarkdownSource(taskHtml)).toContain('data-type="taskList"');
    expect(
      toMarkdownSource(
        "| Syntax | Description |\n| --- | --- |\n| Header | Title |",
      ),
    ).toContain("| Syntax |");
    expect(toMarkdownSource("- [x] Write the press release")).toContain(
      "- [x] Write the press release",
    );
  });

  it("coerces TipTap/rehype checkbox checked values", () => {
    expect(coerceCheckboxChecked(true)).toBe(true);
    expect(coerceCheckboxChecked("")).toBe(true);
    expect(coerceCheckboxChecked("checked")).toBe(true);
    expect(coerceCheckboxChecked("true")).toBe(true);
    expect(coerceCheckboxChecked(false)).toBe(false);
    expect(coerceCheckboxChecked(undefined)).toBe(false);
    expect(coerceCheckboxChecked(null)).toBe(false);
    expect(coerceCheckboxChecked("false")).toBe(false);
  });

  it("round-trips TipTap task checked state into MarkdownContent inputs", () => {
    const checkedHtml =
      '<ul data-type="taskList"><li data-checked="true" data-type="taskItem"><label><input type="checkbox" checked="checked"><span></span></label><div><p>Write the press release</p></div></li><li data-checked="false" data-type="taskItem"><label><input type="checkbox"><span></span></label><div><p>Update the website</p></div></li></ul>';
    const uncheckedToggleHtml =
      '<ul data-type="taskList"><li data-checked="false" data-type="taskItem"><label><input type="checkbox"><span></span></label><div><p>Write the press release</p></div></li><li data-checked="true" data-type="taskItem"><label><input type="checkbox" checked="checked"><span></span></label><div><p>Update the website</p></div></li></ul>';

    const checkedMarkup = renderToStaticMarkup(
      createElement(MarkdownContent, null, checkedHtml),
    );
    expect(checkedMarkup).toMatch(
      /data-checked="true"[\s\S]*aria-checked="true"[\s\S]*Write the press release/,
    );
    expect(checkedMarkup).toMatch(
      /data-checked="false"[\s\S]*aria-checked="false"[\s\S]*Update the website/,
    );

    const toggledMarkup = renderToStaticMarkup(
      createElement(MarkdownContent, null, uncheckedToggleHtml),
    );
    expect(toggledMarkup).toMatch(
      /data-checked="false"[\s\S]*aria-checked="false"[\s\S]*Write the press release/,
    );
    expect(toggledMarkup).toMatch(
      /data-checked="true"[\s\S]*aria-checked="true"[\s\S]*Update the website/,
    );
  });

  it("decodes HTML entities that leak into Markdown fences", () => {
    expect(decodeHtmlEntities("i &#x3C;= 20")).toBe("i <= 20");
    expect(decodeHtmlEntities("&lt;= &amp; &gt;")).toBe("<= & >");
    expect(htmlToMarkdown("<pre><code>i &#x3C;= 20</code></pre>")).toContain(
      "<=",
    );
    expect(htmlToMarkdown("<pre><code>i &#x3C;= 20</code></pre>")).not.toContain(
      "&#x3C;",
    );
  });

  it("ships demo HTML and Markdown samples", () => {
    expect(RICH_TEXT_DEMO_HTML).toContain("<h1>");
    expect(RICH_TEXT_DEMO_HTML).toContain("language-javascript");
    expect(RICH_TEXT_DEMO_MARKDOWN).toContain("# h1");
    expect(RICH_TEXT_DEMO_MARKDOWN).toContain("```javascript");
    expect(RICH_TEXT_DEMO_MARKDOWN).toContain("&#x3C;=");
    expect(RICH_TEXT_EDITOR_DEMO_HTML).toContain("Heading 4");
    expect(RICH_TEXT_EDITOR_DEMO_HTML).toContain('data-type="taskList"');
    expect(RICH_TEXT_EDITOR_DEMO_HTML).toContain("<table>");
  });

  it("registers rich-text figma bridge keys", () => {
    expect(figmaComponentNodes).toHaveProperty("RichTextPatterns");
    expect(figmaComponentNodes).toHaveProperty("RichTextEditor");
    expect(figmaComponentNodes).toHaveProperty("RichTextToolbar");
    expect(figmaComponentNodes).toHaveProperty("RichTextSelectionBubble");
    expect(figmaComponentNodes.RichTextSelectionBubble).toBe("315:376");
    expect(figmaComponentNodes.RichTextIconTray).toBe("303:6366");
    expect(figmaComponentNodes.RichTextToolBtn).toBe("368:15");
    expect(figmaComponentNodes.RichTextBrandMark).toBe("368:16");
    expect(figmaComponentNodes.RichTextAccentTab).toBe("368:20");
    expect(figmaComponentNodes.ProseEmbed).toBe("371:42");
    expect(figmaComponentNodes).toHaveProperty("MarkdownContent");
    expect(figmaComponentNodes).toHaveProperty("CodeBlock");
  });
});
