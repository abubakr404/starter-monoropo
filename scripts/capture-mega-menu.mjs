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

await page.goto(`${base}?theme=light&locale=en`, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(1500);

await page.screenshot({
  path: path.join(outDir, "impl-mega-menu-gallery.png"),
  fullPage: true,
});

const horizontals = page.locator('[data-slot="mega-menu-horizontal"]');
if (await horizontals.count()) {
  // Horizontal mega with products (first strip — Item 1)
  await horizontals.nth(0).locator('[data-slot="mega-menu-item-title"]').first().hover();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: path.join(outDir, "impl-mega-menu-horizontal-open.png"),
  });

  // Simple dropdown list (second strip — Item 3 style)
  if ((await horizontals.count()) > 1) {
    await horizontals.nth(1).scrollIntoViewIfNeeded();
    await horizontals.nth(1).locator('[data-slot="mega-menu-item-title"]').first().hover();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(outDir, "impl-mega-menu-simple-dropdown.png"),
    });
  }
}

const verticals = page.locator('[data-slot="mega-menu-vertical"]');
if (await verticals.count()) {
  // Short flyout
  await verticals.nth(0).scrollIntoViewIfNeeded();
  await verticals.nth(0).locator('[data-slot="mega-menu-item-title"]').first().hover();
  await page.waitForTimeout(500);
  await page.screenshot({
    path: path.join(outDir, "impl-mega-menu-vertical-short.png"),
  });

  // Multi flyout + products
  if ((await verticals.count()) > 1) {
    await verticals.nth(1).scrollIntoViewIfNeeded();
    await verticals.nth(1).locator('[data-slot="mega-menu-item-title"]').first().hover();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(outDir, "impl-mega-menu-vertical-open.png"),
    });
  }
}

const mobileTrigger = page.getByRole("button", { name: /Mobile menu|قائمة الجوال/i }).first();
if (await mobileTrigger.count()) {
  await mobileTrigger.scrollIntoViewIfNeeded();
  await mobileTrigger.click();
  await page.waitForTimeout(600);
  await page.screenshot({
    path: path.join(outDir, "impl-mega-menu-mobile-drawer.png"),
  });
  const item1 = page.locator('[data-slot="mega-menu-mobile"] [data-slot="mega-menu-item-title"]').first();
  if (await item1.count()) {
    await item1.click();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(outDir, "impl-mega-menu-mobile-subdrawer.png"),
    });
  }
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
}

const collapse = page.locator('[data-slot="mega-menu-mobile-collapse"]').first();
if (await collapse.count()) {
  await collapse.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({
    path: path.join(outDir, "impl-mega-menu-mobile-collapse.png"),
  });
}

// Badges visible in horizontal strip (+3 / +72 / +12)
if (await horizontals.count()) {
  await horizontals.nth(0).scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(outDir, "impl-mega-menu-badges.png"),
    clip: { x: 0, y: 40, width: 1440, height: 120 },
  });
}

await browser.close();
console.log(JSON.stringify({ ok: true, outDir }, null, 2));
