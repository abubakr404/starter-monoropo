import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir =
  process.env.GALLERY_SHOT_DIR ||
  join(
    dirname(fileURLToPath(import.meta.url)),
    "../../../AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/implement-ds/gallery-mobile",
  );

const base = process.env.GALLERY_BASE_URL || "http://localhost:3000";
mkdirSync(outDir, { recursive: true });

const shots = [
  { name: "login-skip.png", path: "/login", width: 390, height: 844, before: null },
  {
    name: "gallery-tokens-mobile.png",
    path: "/components",
    width: 390,
    height: 844,
    demo: true,
  },
  {
    name: "gallery-calendar-mobile.png",
    path: "/components",
    width: 390,
    height: 844,
    demo: true,
    category: "calendar",
  },
  {
    name: "gallery-shells-mobile.png",
    path: "/components",
    width: 390,
    height: 844,
    demo: true,
    category: "shells",
  },
  {
    name: "gallery-desktop.png",
    path: "/components",
    width: 1280,
    height: 800,
    demo: true,
  },
];

const browser = await chromium.launch({ headless: true });

for (const shot of shots) {
  const context = await browser.newContext({
    viewport: { width: shot.width, height: shot.height },
    deviceScaleFactor: 2,
    isMobile: shot.width < 768,
    hasTouch: shot.width < 768,
  });
  if (shot.demo) {
    await context.addCookies([
      {
        name: "starter_demo",
        value: "1",
        url: base,
      },
      {
        name: "starter_session",
        value: "1",
        url: base,
      },
    ]);
  }
  const page = await context.newPage();
  if (shot.demo) {
    await page.addInitScript(() => {
      localStorage.setItem("starter_demo", "1");
    });
  }
  await page.goto(`${base}${shot.path}`, { waitUntil: "networkidle", timeout: 60000 });
  if (shot.category) {
    const label = {
      calendar: "Calendar",
      shells: "Shells",
    }[shot.category];
    if (label) {
      const chip = page.getByText(label, { exact: true }).first();
      if (await chip.count()) await chip.click();
      await page.waitForTimeout(400);
    }
  }
  const file = join(outDir, shot.name);
  await page.screenshot({ path: file, fullPage: false });
  console.log("wrote", file);
  await context.close();
}

await browser.close();
console.log("done", outDir);
