import { describe, expect, it } from "vitest";
import { PROSE_CLASS, PROSE_EDITOR_CLASS } from "../lib/prose";
import { createRichTextExtensions } from "../lib/rich-text-extensions";
import {
  RICH_TEXT_DEMO_HTML,
  RICH_TEXT_DEMO_MARKDOWN,
} from "../lib/rich-text-demo-content";
import { figmaComponentNodes } from "../theme/figma-bridge";

describe("Rich text surface", () => {
  it("exposes shared prose class tokens", () => {
    expect(PROSE_CLASS).toContain("ui-prose");
    expect(PROSE_EDITOR_CLASS).toContain("ui-prose");
  });

  it("builds TipTap extensions including code block, tasks, table, image", () => {
    const extensions = createRichTextExtensions({ placeholder: "Write…" });
    const names = extensions.map((ext: { name: string }) => ext.name);
    expect(names).toEqual(
      expect.arrayContaining([
        "starterKit",
        "codeBlock",
        "taskList",
        "taskItem",
        "tableKit",
        "image",
        "placeholder",
      ]),
    );
  });

  it("ships demo HTML and Markdown samples", () => {
    expect(RICH_TEXT_DEMO_HTML).toContain("<h1>");
    expect(RICH_TEXT_DEMO_HTML).toContain("language-typescript");
    expect(RICH_TEXT_DEMO_MARKDOWN).toContain("# Heading 1");
    expect(RICH_TEXT_DEMO_MARKDOWN).toContain("```typescript");
  });

  it("registers rich-text figma bridge keys", () => {
    expect(figmaComponentNodes).toHaveProperty("RichTextPatterns");
    expect(figmaComponentNodes).toHaveProperty("RichTextEditor");
    expect(figmaComponentNodes).toHaveProperty("MarkdownContent");
    expect(figmaComponentNodes).toHaveProperty("CodeBlock");
  });
});
