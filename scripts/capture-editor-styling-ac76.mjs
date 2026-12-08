import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outDir =
  process.env.RICHTEXT_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/editor-design-review",
  );
const base = process.env.RICHTEXT_BASE ?? "http://127.0.0.1:3000/qa-rich-text";
const suffix = process.env.RICHTEXT_SUFFIX ?? "ac76-before";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1400 } });

await page.goto(`${base}?theme=light&locale=en`, {
  waitUntil: "networkidle",
  timeout: 120_000,
});
await page.waitForTimeout(2500);

const workspace = page.locator('[data-slot="rich-text-workspace"]').first();
await workspace.waitFor({ state: "visible", timeout: 60_000 });
await workspace.screenshot({
  path: path.join(outDir, `impl-editor-styling-${suffix}.png`),
});

const preview = workspace.locator('[data-slot="markdown-content"]').first();
if (await preview.count()) {
  await preview.screenshot({
    path: path.join(outDir, `impl-editor-styling-${suffix}-preview.png`),
  });
}

const report = await page.evaluate(() => {
  const ws = document.querySelector('[data-slot="rich-text-workspace"]');
  if (!ws) return { error: "no workspace" };
  const editorTable = ws.querySelector(".ProseMirror table");
  const previewTable = ws.querySelector('[data-slot="markdown-content"] table');
  const editorCb = ws.querySelector('.ProseMirror input[type="checkbox"]');
  const previewCb = ws.querySelector(
    '[data-slot="markdown-content"] input[type="checkbox"]',
  );
  const cs = (el, props) => {
    if (!el) return null;
    const s = getComputedStyle(el);
    const o = { tag: el.tagName, className: el.className };
    for (const p of props) o[p] = s.getPropertyValue(p);
    return o;
  };
  const editorTd = editorTable?.querySelector("td,th");
  const previewTd = previewTable?.querySelector("td,th");
  const toolbar = ws.querySelector('[role="toolbar"]');
  return {
    editorTable: cs(editorTable, [
      "border-top-width",
      "border-top-color",
      "border-collapse",
      "background-color",
    ]),
    previewTable: cs(previewTable, [
      "border-top-width",
      "border-top-color",
      "border-collapse",
      "background-color",
    ]),
    editorTd: cs(editorTd, [
      "border-top-width",
      "border-right-width",
      "border-bottom-width",
      "border-left-width",
      "border-top-color",
      "padding",
      "background-color",
    ]),
    previewTd: cs(previewTd, [
      "border-top-width",
      "border-right-width",
      "border-bottom-width",
      "border-left-width",
      "border-top-color",
      "padding",
      "background-color",
    ]),
    editorCb: cs(editorCb, [
      "appearance",
      "-webkit-appearance",
      "width",
      "height",
      "background-color",
      "border-radius",
    ]),
    previewCb: cs(previewCb, [
      "appearance",
      "-webkit-appearance",
      "width",
      "height",
      "background-color",
      "border-radius",
    ]),
    editorChecked: editorCb?.checked ?? null,
    previewChecked: previewCb?.checked ?? null,
    previewAria: previewCb?.getAttribute("aria-checked"),
    editorLiData: editorCb?.closest("li")?.getAttribute("data-checked"),
    previewLiData: previewCb?.closest("li")?.getAttribute("data-checked"),
    toolbarButtons: toolbar
      ? toolbar.querySelectorAll("button").length
      : 0,
    headingSelect: Boolean(ws.querySelector("select")),
  };
});

console.log(JSON.stringify({ outDir, suffix, report }, null, 2));
await browser.close();
