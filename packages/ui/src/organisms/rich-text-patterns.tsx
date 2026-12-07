"use client";

import * as React from "react";
import { CodeBlock } from "../molecules/code-block";
import { MarkdownContent } from "../molecules/markdown";
import { ProseHtml } from "../molecules/prose";
import { RichTextWorkspace } from "./rich-text-workspace";
import {
  RICH_TEXT_DEMO_HTML,
  RICH_TEXT_DEMO_MARKDOWN,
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

/** Gallery demos: workspace, HTML vs Markdown prose, CodeBlock. */
export function RichTextPatternsSlot({
  locale = "en",
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { locale?: "en" | "ar" }) {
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
        <RichTextWorkspace
          locale={locale}
          defaultValue={RICH_TEXT_DEMO_HTML}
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
            <p className="text-[11px] font-medium uppercase tracking-wide text-text-secondary">
              HTML · ProseHtml
            </p>
            <div className="rounded-xl border border-border bg-background-paper px-4 py-3">
              <ProseHtml html={RICH_TEXT_DEMO_HTML} />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-wide text-text-secondary">
              Markdown · MarkdownContent
            </p>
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
    </div>
  );
}
