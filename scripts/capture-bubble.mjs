import { chromium } from "playwright";
const out = "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/editor-design-review";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
await page.goto("http://127.0.0.1:3000/qa-rich-text", { waitUntil: "networkidle", timeout: 120000 });
await page.waitForSelector('[data-slot="rich-text-editor"] .ProseMirror, [data-slot="rich-text-editor"] .tiptap', { timeout: 60000 });
await page.locator('[data-slot="rich-text-editor"] p').first().click({ clickCount: 3 });
await page.waitForTimeout(800);
const bubble = page.locator('[data-slot="rich-text-bubble-menu"]');
const labels = await bubble.locator("button").evaluateAll((els) => els.map((e) => e.getAttribute("aria-label")));
const sizes = await bubble.locator("button").evaluateAll((els) => els.map((e) => ({ w: e.getBoundingClientRect().width, h: e.getBoundingClientRect().height })));
const toolbarSizes = await page.locator('[data-slot="rich-text-toolbar"] button').evaluateAll((els) => els.slice(0,3).map((e) => ({ w: e.getBoundingClientRect().width, h: e.getBoundingClientRect().height, label: e.getAttribute("aria-label") })));
await page.screenshot({ path: `${out}/impl-selection-bubble-ac69.png` });
const box = await bubble.boundingBox();
if (box) {
  await page.screenshot({
    path: `${out}/impl-selection-bubble-crop-ac69.png`,
    clip: { x: Math.max(0, box.x - 24), y: Math.max(0, box.y - 24), width: Math.min(520, box.width + 48), height: Math.min(160, box.height + 100) },
  });
}
console.log(JSON.stringify({ labels, sizes, toolbarSizes, bubbleBox: box }, null, 2));
await browser.close();
