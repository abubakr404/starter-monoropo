import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outDir =
  process.env.RICHTEXT_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/rich-text",
  );
const base = process.env.RICHTEXT_BASE ?? "http://127.0.0.1:3000/qa-rich-text";

const modes = [
  { theme: "light", locale: "en" },
  { theme: "dark", locale: "en" },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });

for (const mode of modes) {
  const url = `${base}?theme=${mode.theme}&locale=${mode.locale}`;
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
  const suffix = `${mode.theme}-${mode.locale}`;
  await page.screenshot({
    path: path.join(outDir, `impl-rich-text-${suffix}.png`),
    fullPage: true,
  });
  console.log("captured", suffix);
}

await browser.close();
console.log("done", outDir);
