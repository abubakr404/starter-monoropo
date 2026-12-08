import { chromium } from "playwright";

const out =
  "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/editor-design-review";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
await page.goto("http://127.0.0.1:3000/qa-rich-text", {
  waitUntil: "networkidle",
  timeout: 120000,
});
await page.waitForSelector(
  '[data-slot="rich-text-editor"] .ProseMirror, [data-slot="rich-text-editor"] .tiptap',
  { timeout: 60000 },
);

const target = await page.evaluate(() => {
  const root = document.querySelector(
    '[data-slot="rich-text-editor"] .ProseMirror',
  );
  if (!root) return null;
  const preferred = ["typesetting", "dummy", "Lorem"];
  for (const needle of preferred) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.textContent ?? "";
      const i = text.indexOf(needle);
      if (i < 0) continue;
      const range = document.createRange();
      range.setStart(node, i);
      range.setEnd(node, i + needle.length);
      const rect = range.getBoundingClientRect();
      if (rect.width < 2) continue;
      return {
        needle,
        x: rect.x,
        y: rect.y,
        w: rect.width,
        h: rect.height,
      };
    }
  }
  return null;
});

if (!target) {
  throw new Error("selection target word not found");
}

await page.mouse.move(target.x + 2, target.y + target.h / 2);
await page.mouse.down();
await page.mouse.move(
  target.x + Math.max(12, target.w - 2),
  target.y + target.h / 2,
  { steps: 10 },
);
await page.mouse.up();
await page.waitForTimeout(800);

const bubble = page.locator('[data-slot="rich-text-bubble-menu"]');
await bubble.waitFor({ state: "visible", timeout: 5000 });

const report = await page.evaluate(() => {
  const bubbleEl = document.querySelector(
    '[data-slot="rich-text-bubble-menu"]',
  );
  const sel = window.getSelection();
  const rr =
    sel && sel.rangeCount > 0
      ? sel.getRangeAt(0).getBoundingClientRect()
      : null;
  const buttons = [...(bubbleEl?.querySelectorAll("button") ?? [])].map(
    (btn) => {
      const icon = btn.querySelector("svg");
      const ib = icon?.getBoundingClientRect();
      return {
        label: btn.getAttribute("aria-label"),
        w: btn.getBoundingClientRect().width,
        h: btn.getBoundingClientRect().height,
        iconW: ib ? Math.round(ib.width * 10) / 10 : null,
        iconH: ib ? Math.round(ib.height * 10) / 10 : null,
      };
    },
  );
  const toolbar = [
    ...document.querySelectorAll('[data-slot="rich-text-toolbar"] button'),
  ]
    .slice(0, 4)
    .map((btn) => {
      const icon = btn.querySelector("svg");
      const ib = icon?.getBoundingClientRect();
      return {
        label: btn.getAttribute("aria-label"),
        w: btn.getBoundingClientRect().width,
        h: btn.getBoundingClientRect().height,
        iconW: ib ? Math.round(ib.width * 10) / 10 : null,
        iconH: ib ? Math.round(ib.height * 10) / 10 : null,
      };
    });
  const b = bubbleEl?.getBoundingClientRect();
  return {
    parent: bubbleEl?.parentElement?.tagName,
    labels: buttons.map((item) => item.label),
    sizes: buttons,
    toolbarSizes: toolbar,
    bubbleBox: b
      ? {
          x: b.x,
          y: b.y,
          width: b.width,
          height: b.height,
          cx: b.x + b.width / 2,
        }
      : null,
    selectionCx: rr ? rr.x + rr.width / 2 : null,
    centerDelta:
      b && rr ? Math.round(b.x + b.width / 2 - (rr.x + rr.width / 2)) : null,
    gap: b && rr ? Math.round((rr.top - b.bottom) * 10) / 10 : null,
  };
});

await page.screenshot({ path: `${out}/impl-selection-bubble-ac69.png` });
const box = await bubble.boundingBox();
if (box) {
  const clip = {
    x: Math.max(0, box.x - 48),
    y: Math.max(0, box.y - 40),
    width: Math.min(700, box.width + 200),
    height: Math.min(240, box.height + 160),
  };
  await page.screenshot({
    path: `${out}/impl-selection-bubble-crop-ac69.png`,
    clip,
  });
  await page.screenshot({
    path: `${out}/impl-selection-bubble-ac69-rereview.png`,
  });
  await page.screenshot({
    path: `${out}/impl-selection-bubble-crop-ac69-rereview.png`,
    clip,
  });
}

const iconOk = report.sizes.every(
  (s) => s.iconW >= 13 && s.iconH >= 13 && s.w === 24 && s.h === 24,
);
const toolbarOk = report.toolbarSizes.every(
  (s) => s.iconW >= 17 && s.iconH >= 17 && s.w === 28 && s.h === 28,
);
if (!iconOk || !toolbarOk) {
  console.error(JSON.stringify({ target, report, iconOk, toolbarOk }, null, 2));
  await browser.close();
  process.exit(1);
}

console.log(JSON.stringify({ target, report, iconOk, toolbarOk }, null, 2));
await browser.close();
