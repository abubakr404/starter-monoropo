import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const prefix = process.argv[2] ?? "brand-after";
const outDir =
  process.env.RICHTEXT_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/rich-text",
  );
const base = process.env.RICHTEXT_BASE ?? "http://127.0.0.1:3011/qa-rich-text";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });

await page.goto(`${base}?theme=light&locale=en`, {
  waitUntil: "domcontentloaded",
  timeout: 180000,
});
await page.waitForSelector('[data-slot="rich-text-editor"]', { timeout: 120000 });
await page.waitForTimeout(2000);

const editor = page.locator('[data-slot="rich-text-editor"]').first();
await editor.screenshot({ path: path.join(outDir, `${prefix}-editor.png`) });

const toolbar = page.locator('[data-slot="rich-text-toolbar"]').first();
await toolbar.screenshot({ path: path.join(outDir, `${prefix}-toolbar.png`) });

// Focus editor + select all so TipTap can apply Bold (navy active tile)
const prose = page.locator('[data-slot="rich-text-editor"] .ProseMirror').first();
await prose.click();
await page.keyboard.press("Control+A");
await page.waitForTimeout(150);
await page.getByRole("button", { name: "Bold" }).first().click();
await page.waitForTimeout(400);
await toolbar.screenshot({
  path: path.join(outDir, `${prefix}-toolbar-active.png`),
});

// Selection bubble
const target = await page.evaluate(() => {
  const root = document.querySelector(
    '[data-slot="rich-text-editor"] .ProseMirror',
  );
  if (!root) return null;
  const preferred = ["typesetting", "Heading", "dummy", "Lorem", "press"];
  for (const needle of preferred) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.textContent ?? "";
      const i = text.indexOf(needle);
      if (i < 0) continue;
      const range = document.createRange();
      range.setStart(node, i);
      range.setEnd(node, Math.min(i + needle.length, text.length));
      const rect = range.getBoundingClientRect();
      if (rect.width < 2) continue;
      return { x: rect.x, y: rect.y, w: rect.width, h: rect.height, needle };
    }
  }
  return null;
});

if (target) {
  await page.mouse.move(target.x + 2, target.y + target.h / 2);
  await page.mouse.down();
  await page.mouse.move(
    target.x + Math.max(12, target.w - 2),
    target.y + target.h / 2,
    { steps: 10 },
  );
  await page.mouse.up();
  await page.waitForTimeout(700);
  const bubble = page.locator('[data-slot="rich-text-bubble-menu"]');
  try {
    await bubble.waitFor({ state: "visible", timeout: 8000 });
    await bubble.screenshot({ path: path.join(outDir, `${prefix}-bubble.png`) });
    await page.screenshot({
      path: path.join(outDir, `${prefix}-editor-with-bubble.png`),
      clip: { x: 40, y: 40, width: 900, height: 520 },
    });
  } catch {
    console.warn("bubble menu not visible; skipping bubble shots");
  }
}

// RTL pass
await page.goto(`${base}?theme=light&locale=ar`, {
  waitUntil: "domcontentloaded",
  timeout: 180000,
});
await page.waitForSelector('[data-slot="rich-text-editor"]', { timeout: 120000 });
await page.waitForTimeout(1500);
await page
  .locator('[data-slot="rich-text-editor"]')
  .first()
  .screenshot({ path: path.join(outDir, `${prefix}-editor-rtl.png`) });

await browser.close();
console.log(JSON.stringify({ ok: true, outDir, prefix, target }, null, 2));
