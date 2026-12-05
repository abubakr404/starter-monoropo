import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outDir =
  process.env.CHARTS_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/implement-ds/charts-more",
  );
const base = process.env.CHARTS_BASE ?? "http://127.0.0.1:3017/qa-charts";

const modes = [
  { theme: "light", locale: "en" },
  { theme: "dark", locale: "en" },
  { theme: "light", locale: "ar" },
  { theme: "dark", locale: "ar" },
];

const cropIds = ["chart-pie", "chart-donut", "chart-sparkline"];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 1400 } });

for (const mode of modes) {
  const url = `${base}?theme=${mode.theme}&locale=${mode.locale}`;
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  const suffix = `${mode.theme}-${mode.locale}`;
  await page.screenshot({
    path: path.join(outDir, `impl-full-${suffix}.png`),
    fullPage: true,
  });
  for (const id of cropIds) {
    const el = page.locator(`[data-qa="${id}"]`);
    await el.screenshot({
      path: path.join(outDir, `impl-${id}-${suffix}.png`),
    });
  }
  console.log("captured", suffix);
}

await browser.close();
console.log("done", outDir);
