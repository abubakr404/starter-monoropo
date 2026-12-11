"use client";

import * as React from "react";
import { Label } from "../atoms/label";
import { CodeBlock } from "../molecules/code-block";
import { ProseEmbed } from "../molecules/prose-embed";
import { Switch } from "../molecules/switch";
import { MarkdownContent } from "../molecules/markdown";
import { ProseHtml } from "../molecules/prose";
import { RichTextWorkspace } from "./rich-text-workspace";
import {
  RICH_TEXT_DEMO_HTML,
  RICH_TEXT_DEMO_MARKDOWN,
  RICH_TEXT_EDITOR_DEMO_HTML,
} from "../lib/rich-text-demo-content";
import { cn } from "../lib/utils";

function PatternBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2" data-slot="rich-text-pattern">
      <p className="text-xs font-medium text-text-secondary">{title}</p>
      {children}
    </div>
  );
}

function ContentPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-full bg-background-neutral px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
      {children}
    </span>
  );
}

/** Gallery demos: workspace, HTML vs Markdown prose, CodeBlock. */
export function RichTextPatternsSlot({
  locale = "en",
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { locale?: "en" | "ar" }) {
  const [fullItem, setFullItem] = React.useState(true);

  return (
    <div
      data-slot="rich-text-patterns"
      data-figma-node="rich-text-patterns"
      className={cn("flex w-full flex-col gap-10", className)}
      {...props}
    >
      <PatternBlock
        title={
          locale === "ar"
            ? "مساحة عمل · محرّر + معاينة"
            : "Workspace · Editor + Preview"
        }
      >
        <div className="mb-3 flex items-center gap-2">
          <Switch
            id="rich-text-full-item"
            checked={fullItem}
            onCheckedChange={setFullItem}
            aria-label="Full item"
            className="data-[state=checked]:bg-success-main"
          />
          <Label htmlFor="rich-text-full-item" className="text-sm font-medium">
            {locale === "ar" ? "Full item" : "Full item"}
          </Label>
        </div>
        <RichTextWorkspace
          locale={locale}
          fullItem={fullItem}
          defaultValue={RICH_TEXT_EDITOR_DEMO_HTML}
        />
      </PatternBlock>

      <PatternBlock
        title={
          locale === "ar"
            ? "نثر موحّد · HTML مقابل Markdown"
            : "Shared prose · HTML vs Markdown"
        }
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <ContentPill>Html content</ContentPill>
            <div className="rounded-xl border border-border bg-background-paper px-4 py-3">
              <ProseHtml html={RICH_TEXT_DEMO_HTML} />
            </div>
          </div>
          <div className="space-y-2">
            <ContentPill>Markdown content</ContentPill>
            <div className="rounded-xl border border-border bg-background-paper px-4 py-3">
              <MarkdownContent>{RICH_TEXT_DEMO_MARKDOWN}</MarkdownContent>
            </div>
          </div>
        </div>
      </PatternBlock>

      <PatternBlock title="CodeBlock">
        <CodeBlock
          language="typescript"
          code={`export function greet(name: string) {
  return \`Hello, \${name}\`;
}

// Expand to see more lines…
${Array.from({ length: 12 }, (_, i) => `const line${i} = ${i};`).join("\n")}`}
        />
      </PatternBlock>

      <PatternBlock
        title={locale === "ar" ? "تضمين بعلامة تجارية" : "Branded embed"}
      >
        <ProseEmbed
          src="https://placehold.co/800x450/0f172a/c4b5fd?text=Starter+embed"
          caption={
            locale === "ar"
              ? "معاينة منتج · إطار بعلامة ولسان accent"
              : "Product preview · framed media with accent tab"
          }
          title="Starter embed"
        />
      </PatternBlock>
    </div>
  );
}
