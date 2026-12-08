import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outDir =
  process.env.MEGA_MENU_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/mega-menu",
  );
const base = process.env.MEGA_MENU_BASE ?? "http://127.0.0.1:3000/qa-mega-menu";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });

await page.goto(`${base}?theme=light&locale=en`, {
  waitUntil: "networkidle",
  timeout: 120000,
});
await page.waitForTimeout(2000);

const horiz = page.locator('[data-slot="mega-menu-horizontal"]').first();
await horiz.locator('[data-slot="mega-menu-item-title"]').first().hover();
await page.waitForTimeout(700);

const metrics = await page.evaluate(() => {
  const panel = document.querySelector(
    '[data-slot="mega-menu-dropdown"][data-open="true"]',
  );
  const paper = panel?.querySelector('[data-slot="mega-menu-dropdown-paper"]');
  const groups = [
    ...(panel?.querySelectorAll('[data-slot="mega-menu-sub-group"]') ?? []),
  ];
  const rects = groups.map((el) => {
    const r = el.getBoundingClientRect();
    const title =
      el.querySelector('[data-slot="mega-menu-subheader"]')?.textContent?.trim() ??
      "";
    const links = [...el.querySelectorAll("a")];
    const overflowLinks = links.filter((a) => a.scrollWidth > a.clientWidth + 1).length;
    return {
      title,
      x: Math.round(r.x),
      y: Math.round(r.y),
      w: Math.round(r.width),
      h: Math.round(r.height),
      right: Math.round(r.right),
      left: Math.round(r.left),
      overflowLinks,
    };
  });

  const overlaps = [];
  for (let i = 0; i < rects.length; i++) {
    for (let j = i + 1; j < rects.length; j++) {
      const a = rects[i];
      const b = rects[j];
      const ox = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
      const oy = Math.max(
        0,
        Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y),
      );
      if (ox > 1 && oy > 1) overlaps.push({ a: a.title, b: b.title, ox, oy });
    }
  }

  const pr = panel?.getBoundingClientRect();
  const vw = window.innerWidth;
  return {
    panelW: Math.round(pr?.width ?? 0),
    paperW: Math.round(paper?.getBoundingClientRect().width ?? 0),
    panelLeft: Math.round(pr?.left ?? 0),
    panelRight: Math.round(pr?.right ?? 0),
    viewportW: vw,
    inViewport: !!pr && pr.left >= -1 && pr.right <= vw + 1,
    groupCount: rects.length,
    rects,
    overlaps,
    overflowLinkTotal: rects.reduce((n, r) => n + r.overflowLinks, 0),
  };
});

await page.screenshot({
  path: path.join(outDir, "impl-mega-menu-horizontal-open.png"),
});
await page.screenshot({
  path: path.join(outDir, "impl-mega-menu-horizontal-overlap-fixed.png"),
});

console.log(JSON.stringify(metrics, null, 2));
await browser.close();

if (metrics.panelW < 400) {
  console.error("FAIL: panel still too narrow");
  process.exit(1);
}
if (metrics.overlaps.length > 0) {
  console.error("FAIL: column overlaps detected");
  process.exit(1);
}
if (metrics.overflowLinkTotal > 0) {
  console.error("FAIL: link text overflows column cells");
  process.exit(1);
}
if (!metrics.inViewport) {
  console.error("FAIL: panel clipped outside viewport");
  process.exit(1);
}
console.log("OK: no column overlaps, no text bleed, panel in viewport");
