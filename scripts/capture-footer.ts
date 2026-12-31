import { chromium } from "@playwright/test";
import { browserOptions } from "../tests/browser";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync, writeFileSync } from "node:fs";
const output = "docs/design/footer";
mkdirSync(output, { recursive: true });
const browser = await chromium.launch(await browserOptions());
const report: Record<string, unknown> = {};
for (const width of [1440, 834, 390, 320]) {
  const context = await browser.newContext({
    viewport: { width, height: width < 500 ? 844 : 1000 },
    reducedMotion: "reduce",
    deviceScaleFactor: width < 500 ? 2 : 1,
    hasTouch: width < 500,
    isMobile: width < 500,
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(
    (process.env.CAPTURE_URL || "http://localhost:3000") + "/company",
  );
  await page.evaluate(() => document.fonts.ready);
  const footer = page.getByRole("contentinfo");
  await footer.scrollIntoViewIfNeeded();
  await page.locator('[data-mask-ready="true"]').waitFor();
  await footer.screenshot({
    path: `${output}/footer-${width}-frosted.png`,
    animations: "disabled",
    style: ".site-nav,.skip-link { visibility: hidden !important; }",
  });
  const axe = await new AxeBuilder({ page })
    .include(".site-footer")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  report[width] = {
    errors,
    ...(await page.evaluate(() => ({
      viewport: innerWidth,
      width: document.documentElement.scrollWidth,
      maskWidth: document.querySelector("footer canvas")?.getAttribute("width"),
    }))),
    violations: axe.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => n.target),
    })),
  };
  const glass = page.locator(".footer-glass-window");
  await glass.scrollIntoViewIfNeeded();
  const box = (await glass.boundingBox())!;
  for (let row = 0; row < 3; row++) {
    await page.mouse.move(
      box.x + box.width * 0.25,
      box.y + box.height * (0.25 + 0.24 * row),
    );
    await page.mouse.move(
      box.x + box.width * 0.66,
      box.y + box.height * (0.25 + 0.24 * row),
      { steps: 24 },
    );
  }
  await page.waitForTimeout(150);
  await glass.screenshot({ path: `${output}/glass-${width}-wiped.png` });
  await page
    .getByRole("button", { name: "Reveal wordmark", exact: true })
    .click();
  await footer.screenshot({
    path: `${output}/footer-${width}-clear.png`,
    animations: "disabled",
    style: ".site-nav,.skip-link { visibility: hidden !important; }",
  });
  await context.close();
}
// Also record the shared footer in its homepage context, without changing the widget.
for (const width of [1440, 390]) {
  const context = await browser.newContext({
    viewport: { width, height: 1000 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto((process.env.CAPTURE_URL || "http://localhost:3000") + "/");
  await page
    .getByRole("button", { name: "Dismiss intro video", exact: true })
    .click();
  await page.evaluate(() => document.fonts.ready);
  const footer = page.getByRole("contentinfo");
  await footer.scrollIntoViewIfNeeded();
  await page.locator('[data-mask-ready="true"]').waitFor();
  await footer.screenshot({
    path: `${output}/home-footer-${width}.png`,
    animations: "disabled",
    style: ".site-nav,.skip-link { visibility: hidden !important; }",
  });
  await context.close();
}
writeFileSync(`${output}/checks.json`, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
await browser.close();
