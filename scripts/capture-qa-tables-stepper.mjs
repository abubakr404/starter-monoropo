import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outDir =
  process.env.TABLES_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/implement-ds/tables-stepper",
  );
const base = process.env.GALLERY_BASE ?? "http://127.0.0.1:3000/components";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1400, height: 1800 },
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

async function gotoFresh() {
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
}

async function setMode({ theme, locale }) {
  if (theme === "dark") {
    await page.getByRole("button", { name: "Dark", exact: true }).click();
  } else {
    await page.getByRole("button", { name: "Light", exact: true }).click();
  }
  await page.waitForTimeout(150);
  if (locale === "ar") {
    await page.getByRole("button", { name: "AR", exact: true }).click();
  } else {
    await page.getByRole("button", { name: "EN", exact: true }).click();
  }
  await page.waitForTimeout(200);
}

async function openCategory(locale, en, ar) {
  const label = locale === "ar" ? ar : en;
  await page.getByText(label, { exact: true }).first().click();
  await page.waitForTimeout(700);
}

async function shotPanel(filename) {
  const panel = page.locator("main section, section").first();
  if ((await panel.count()) > 0) {
    await panel.screenshot({ path: path.join(outDir, filename) });
  } else {
    await page.screenshot({
      path: path.join(outDir, filename),
      fullPage: true,
    });
  }
  console.log("captured", filename);
}

for (const locale of ["en", "ar"]) {
  await gotoFresh();
  await setMode({ theme: "light", locale });
  await openCategory(locale, "Tables", "الجداول");
  await page.getByText("DataTable", { exact: false }).first().waitFor({
    state: "visible",
    timeout: 15000,
  });
  await shotPanel(`gallery-tables-${locale}.png`);

  await openCategory(locale, "Stepper", "الخطوات");
  await page.getByText("Horizontal", { exact: false }).or(page.getByText("أفقي")).first().waitFor({
    state: "visible",
    timeout: 15000,
  });
  await shotPanel(`gallery-stepper-${locale}.png`);
}

await browser.close();
console.log("done", outDir);
