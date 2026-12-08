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

  it("converts TipTap HTML to Markdown like Minimal", () => {
    expect(isMarkdownContent("# Hello")).toBe(true);
    expect(isMarkdownContent("<h1>Hello</h1>")).toBe(false);
    expect(htmlToMarkdown("<h1>Hello</h1><p>World</p>")).toContain("# Hello");
    expect(toMarkdownSource("<p><strong>Bold</strong></p>")).toContain("**Bold**");
    expect(toMarkdownSource("## Already MD")).toBe("## Already MD");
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
  });

  it("registers rich-text figma bridge keys", () => {
    expect(figmaComponentNodes).toHaveProperty("RichTextPatterns");
    expect(figmaComponentNodes).toHaveProperty("RichTextEditor");
    expect(figmaComponentNodes).toHaveProperty("MarkdownContent");
    expect(figmaComponentNodes).toHaveProperty("CodeBlock");
  });
});
