import { chromium } from "@playwright/test";
import { browserOptions } from "../tests/browser";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
const browser = await chromium.launch(await browserOptions());
for (const width of [1440, 390]) {
  const page = await browser.newPage({
    viewport: { width, height: 1000 },
    reducedMotion: "reduce",
  });
  await page.goto((process.env.CAPTURE_URL || "http://localhost:3001") + "/");
  await page.evaluate(() => document.fonts.ready);
  await page
    .getByRole("button", { name: "Dismiss intro video", exact: true })
    .click();
  await page
    .getByRole("tab", { name: "Recent activities", exact: true })
    .click();
  await page.locator(".activity-time").first().waitFor(); // Explicitly development-only samples.
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const root = `.cache/activity-frames-${width}`;
  mkdirSync(root, { recursive: true });
  const snapshots = [];
  for (let frame = 0; frame <= 44; frame++) {
    if (frame) await page.clock.runFor(250);
    await page
      .locator(".activity-scene")
      .screenshot({ path: `${root}/${String(frame).padStart(3, "0")}.png` });
    snapshots.push({
      ms: frame * 250,
      ...(await page.locator(".activity-scene").evaluate((e) => {
        const stack = e
            .querySelector(".activity-notifications")!
            .getBoundingClientRect(),
          phone = e
            .querySelector(".activity-phone-scene")!
            .getBoundingClientRect();
        return {
          stack: {
            x: stack.x,
            y: stack.y,
            width: stack.width,
            height: stack.height,
          },
          phoneTop: phone.y,
          cards: [...e.querySelectorAll(".activity-toast")].map((card) => {
            const r = card.getBoundingClientRect();
            return {
              text: card.textContent,
              x: r.x,
              y: r.y,
              width: r.width,
              height: r.height,
              opacity: getComputedStyle(card).opacity,
            };
          }),
        };
      })),
    });
  }
  mkdirSync("docs/design/fixes-partner", { recursive: true });
  writeFileSync(
    `docs/design/fixes-partner/activities-cycle-${width}.json`,
    JSON.stringify(snapshots, null, 2) + "\n",
  );
  // At settled frames, the stack progresses 1 → 2 → 3, then rolls through arrivals.
  for (const [index, count] of [
    [4, 1],
    [14, 2],
    [24, 3],
    [34, 3],
    [44, 3],
  ]) {
    const sample = snapshots[index];
    assert.equal(sample.cards.length, count);
    for (const card of sample.cards) {
      assert.equal(card.height, width === 1440 ? 62 : 60);
      assert.ok(card.y + card.height <= sample.phoneTop);
    }
  }
  // Visibility change stops the interval rather than accumulating hidden arrivals.
  const before = await page.locator(".activity-toast").allTextContents();
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.clock.runFor(10000);
  assert.deepEqual(
    await page.locator(".activity-toast").allTextContents(),
    before,
  );
  await page.close();
}
await browser.close();
