import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

// Usage: node scripts/capture-mega-menu-brand.mjs <prefix>   (e.g. brand-before / brand-after)
const prefix = process.argv[2] ?? "brand-after";
const outDir =
  process.env.MEGA_MENU_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/mega-menu",
  );
const base = process.env.MEGA_MENU_BASE ?? "http://127.0.0.1:3000/qa-mega-menu";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const shot = (page, name, opts = {}) =>
  page.screenshot({ path: path.join(outDir, `${prefix}-${name}.png`), ...opts });

async function desktop(locale) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto(`${base}?theme=light&locale=${locale}`, { waitUntil: "networkidle", timeout: 180000 });
  await page.waitForTimeout(1500);
  const suffix = locale === "ar" ? "-rtl" : "";

  const horiz = page.locator('[data-slot="mega-menu-horizontal"]').first();
  await horiz.locator('[data-slot="mega-menu-item-title"]').first().hover();
  await page.waitForTimeout(800);
  await shot(page, `horizontal${suffix}`, { clip: { x: 0, y: 60, width: 1440, height: 760 } });

  if (locale === "en") {
    await page.mouse.move(5, 5);
    await page.waitForTimeout(400);
    await horiz.locator('[data-slot="mega-menu-item-title"]').nth(1).hover();
    await page.waitForTimeout(800);
    await page.evaluate(() => window.scrollTo(0, 0));
    await shot(page, "horizontal-item2", { clip: { x: 0, y: 60, width: 1440, height: 760 } });

    await page.mouse.move(5, 5);
    const vert = page.locator('[data-slot="mega-menu-vertical"]').nth(1);
    await vert.scrollIntoViewIfNeeded();
    await vert.locator('[data-slot="mega-menu-item-title"]').nth(1).hover();
    await page.waitForTimeout(800);
    await shot(page, "vertical");
  }
  await page.close();
}

async function mobile(locale) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${base}?theme=light&locale=${locale}`, { waitUntil: "networkidle", timeout: 180000 });
  await page.waitForTimeout(1500);
  const suffix = locale === "ar" ? "-rtl" : "";

  const trigger = page.getByRole("button", { name: /Mobile menu|قائمة الجوال/i }).first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await page.waitForTimeout(700);
  await shot(page, `mobile-drawer${suffix}`);
  await page.locator('[data-slot="mega-menu-mobile"] [data-slot="mega-menu-item-title"]').nth(1).click();
  await page.waitForTimeout(700);
  await shot(page, `mobile-subdrawer${suffix}`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  const collapse = page.locator('[data-slot="mega-menu-mobile-collapse-shell"]').first();
  await collapse.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await collapse.screenshot({ path: path.join(outDir, `${prefix}-mobile-collapse${suffix}.png`) });
  await page.close();
}

await desktop("en");
await desktop("ar");
await mobile("en");
await mobile("ar");
await browser.close();
console.log(JSON.stringify({ ok: true, outDir, prefix }, null, 2));
