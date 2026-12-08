import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outDir =
  process.env.RICHTEXT_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/editor-design-review",
  );
const base = process.env.RICHTEXT_BASE ?? "http://127.0.0.1:3000/qa-rich-text";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1600 } });

const url = `${base}?theme=light&locale=en`;
await page.goto(url, { waitUntil: "networkidle", timeout: 120_000 });
await page.waitForTimeout(2500);

// Full QA surface
await page.screenshot({
  path: path.join(outDir, "impl-preview-table-task-ac71-full.png"),
  fullPage: true,
});

// Prefer workspace preview pane if present
const workspace = page.locator('[data-slot="rich-text-workspace"]').first();
if (await workspace.count()) {
  await workspace.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await workspace.screenshot({
    path: path.join(outDir, "impl-preview-table-task-ac71.png"),
  });
}

// Preview column only — look for Preview heading
const previewTitle = page.getByText("Preview", { exact: true }).first();
if (await previewTitle.count()) {
  const previewCard = previewTitle.locator(
    "xpath=ancestor::div[contains(@class,'rounded-xl')][1]",
  );
  if (await previewCard.count()) {
    await previewCard.screenshot({
      path: path.join(outDir, "impl-preview-table-task-ac71-preview-pane.png"),
    });
  }
}

// Assert preview has table + checkbox in DOM
const md = page.locator('[data-slot="markdown-content"]').first();
const hasTable = (await md.locator("table").count()) > 0;
const hasCheckbox = (await md.locator('input[type="checkbox"]').count()) > 0;
console.log(JSON.stringify({ hasTable, hasCheckbox, outDir }));

await browser.close();
if (!hasTable || !hasCheckbox) {
  process.exitCode = 2;
}
