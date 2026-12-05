import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outDir =
  process.env.DOMAIN_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/implement-ds/domain-cards-qa",
  );
const base = process.env.GALLERY_BASE ?? "http://127.0.0.1:3017/components";

const modes = [
  { theme: "light", locale: "en" },
  { theme: "dark", locale: "en" },
  { theme: "light", locale: "ar" },
  { theme: "dark", locale: "ar" },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1280, height: 2000 },
});
await context.addCookies([
  {
    name: "starter_demo",
    value: "1",
    domain: "127.0.0.1",
    path: "/",
  },
]);
const page = await context.newPage();

for (const mode of modes) {
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);

  if (mode.theme === "dark") {
    await page.getByRole("button", { name: "Dark", exact: true }).click();
    await page.waitForTimeout(200);
  }
  if (mode.locale === "ar") {
    await page.getByRole("button", { name: "AR", exact: true }).click();
    await page.waitForTimeout(200);
  }

  const domainLabel = mode.locale === "ar" ? "بطاقات المجال" : "Domain cards";
  await page.getByText(domainLabel, { exact: true }).first().click();
  await page.waitForTimeout(800);

  await page.getByText("ListingCard", { exact: false }).first().waitFor({ state: "visible", timeout: 10000 });
  const panel = page
    .locator("[data-slot='listing-card']")
    .first()
    .locator("xpath=ancestor::div[contains(@class,'space-y')][1]");
  const suffix = `${mode.theme}-${mode.locale}`;
  if ((await panel.count()) > 0) {
    await panel.screenshot({
      path: path.join(outDir, `gallery-domain-${suffix}.png`),
    });
  } else {
    await page.screenshot({
      path: path.join(outDir, `gallery-domain-${suffix}.png`),
      fullPage: true,
    });
  }
  console.log("captured gallery", suffix);
}

await browser.close();
console.log("done", outDir);
