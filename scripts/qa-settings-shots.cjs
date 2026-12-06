const { chromium } = require("playwright");

const media = process.env.MEDIA;
if (!media) {
  console.error("MEDIA env required");
  process.exit(1);
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  const shots = [
    ["http://127.0.0.1:3027/qa-settings?variant=tour&locale=en", "impl-tour-en.png"],
    ["http://127.0.0.1:3027/qa-settings?variant=tour&locale=ar", "impl-tour-ar.png"],
    [
      "http://127.0.0.1:3027/qa-settings?variant=account&tab=general&locale=en",
      "impl-account-general.png",
    ],
    [
      "http://127.0.0.1:3027/qa-settings?variant=account&tab=notifications&locale=en",
      "impl-account-notifications.png",
    ],
  ];
  for (const [url, name] of shots) {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${media}/${name}`, fullPage: true });
    console.log("saved", name);
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
