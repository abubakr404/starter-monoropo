import { chromium } from "playwright";
import path from "node:path";

const outDir =
  process.env.RICHTEXT_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/editor-design-review",
  );
const base = process.env.RICHTEXT_BASE ?? "http://127.0.0.1:3000/qa-rich-text";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1800 } });
await page.goto(`${base}?theme=light&locale=en`, {
  waitUntil: "networkidle",
  timeout: 120_000,
});
await page.waitForTimeout(2000);

const report = await page.evaluate(() => {
  const html = document.querySelector('[data-slot="prose-html"]');
  const tasks = html
    ? [...html.querySelectorAll("li")]
        .filter((li) => li.querySelector('input[type="checkbox"]'))
        .map((li) => ({
          text: li.innerText.trim().slice(0, 40),
          listStyle: getComputedStyle(li).listStyleType,
          display: getComputedStyle(li).display,
          parentListStyle: getComputedStyle(li.parentElement).listStyleType,
        }))
    : [];
  const workspaceText = document
    .querySelector('[data-slot="rich-text-workspace"] .ProseMirror')
    ?.innerText?.includes("industry's typesetting");
  return { tasks, hasSpacedTypesetting: workspaceText };
});

const htmlLabel = page.getByText("Html content", { exact: true }).first();
if (await htmlLabel.count()) {
  const section = htmlLabel.locator(
    "xpath=ancestor::div[@data-slot='rich-text-pattern'][1]",
  );
  if (await section.count()) {
    await section.screenshot({
      path: path.join(outDir, "impl-editor-styling-ac76-html-md.png"),
    });
  }
}

console.log(JSON.stringify(report, null, 2));
await browser.close();
