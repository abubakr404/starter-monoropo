import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const outDir =
  process.env.RICHTEXT_OUT ??
  path.resolve(
    "C:/Users/abuba/AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-3f4d1541-a9a1-418f-a640-7d52fde3bb75/files/media/editor-design-review",
  );
const base = process.env.RICHTEXT_BASE ?? "http://127.0.0.1:3000/qa-rich-text";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });

await page.goto(`${base}?theme=light&locale=en`, {
  waitUntil: "networkidle",
  timeout: 120_000,
});
await page.waitForTimeout(2500);

const workspace = page.locator('[data-slot="rich-text-workspace"]').first();
await workspace.waitFor({ state: "visible", timeout: 60_000 });

const editor = workspace.locator(".ProseMirror").first();
const preview = workspace.locator('[data-slot="markdown-content"]').first();

// Live TipTap DOM: li.ui-prose-task-item[data-checked] (data-type may be omitted in view)
const editorTasks = editor.locator("li.ui-prose-task-item, li[data-checked]");
await editorTasks.first().waitFor({ state: "visible", timeout: 30_000 });
const count = await editorTasks.count();

async function snapshotStates(label) {
  const editorStates = [];
  for (let i = 0; i < count; i += 1) {
    const li = editorTasks.nth(i);
    editorStates.push({
      text: (await li.innerText()).replace(/\s+/g, " ").trim(),
      dataChecked: await li.getAttribute("data-checked"),
    });
  }
  const previewItems = preview.locator(
    'li[data-type="taskItem"], li.ui-prose-task-item, li.task-list-item',
  );
  const previewCount = await previewItems.count();
  const previewStates = [];
  for (let i = 0; i < previewCount; i += 1) {
    const li = previewItems.nth(i);
    const input = li.locator('input[type="checkbox"]').first();
    previewStates.push({
      text: (await li.innerText()).replace(/\s+/g, " ").trim(),
      dataChecked: await li.getAttribute("data-checked"),
      ariaChecked: await input.getAttribute("aria-checked"),
      checkedProp: await input.evaluate((el) => el.checked),
    });
  }
  return { label, editorStates, previewStates };
}

function pairsMatch(editorStates, previewStates) {
  if (editorStates.length === 0 || editorStates.length !== previewStates.length) {
    return false;
  }
  return editorStates.every((ed, i) => {
    const pv = previewStates[i];
    const edChecked = ed.dataChecked === "true" || ed.dataChecked === "";
    const pvChecked =
      pv.dataChecked === "true" ||
      pv.ariaChecked === "true" ||
      pv.checkedProp === true;
    return edChecked === pvChecked;
  });
}

const before = await snapshotStates("before");

// Toggle first (demo: checked → unchecked) and second (unchecked → checked)
await editorTasks.nth(0).locator('input[type="checkbox"]').click({ force: true });
await page.waitForTimeout(700);
if (count > 1) {
  await editorTasks.nth(1).locator('input[type="checkbox"]').click({ force: true });
  await page.waitForTimeout(700);
}

const after = await snapshotStates("after-toggle");

await workspace.screenshot({
  path: path.join(outDir, "impl-task-checklist-state-ac72.png"),
});
await preview.screenshot({
  path: path.join(outDir, "impl-task-checklist-state-ac72-preview.png"),
});

const okBefore = pairsMatch(before.editorStates, before.previewStates);
const okAfter = pairsMatch(after.editorStates, after.previewStates);
const changed =
  JSON.stringify(before.editorStates.map((s) => s.dataChecked)) !==
  JSON.stringify(after.editorStates.map((s) => s.dataChecked));

const result = { okBefore, okAfter, changed, before, after, outDir };
console.log(JSON.stringify(result, null, 2));

await browser.close();
if (!okBefore || !okAfter || !changed) {
  process.exitCode = 2;
}
