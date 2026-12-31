import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { browserOptions } from "../tests/browser";
import { mkdirSync, writeFileSync } from "node:fs";
const root = "docs/design/fixes-partner";
mkdirSync(root, { recursive: true });
const report: Record<string, unknown> = {};
const routes = [
  ["home", "/"],
  ["find-a-cleaner", "/find-a-cleaner"],
  ["for-cleaners", "/for-cleaners"],
  ["company", "/company"],
  ["contact", "/company/contact"],
  ["privacy", "/privacy"],
  ["terms", "/terms"],
  ["partner", "/become-a-partner"],
];
for (const [name, path] of routes)
  for (const width of [1440, 390]) {
    console.log("Capturing", name, width);
    const browser = await chromium.launch(await browserOptions());
    const context = await browser.newContext({
      viewport: { width, height: 1000 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(
      (process.env.CAPTURE_URL || "http://localhost:3000") + path,
    );
    await page.locator("h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      for (const image of document.images) image.loading = "eager";
    });
    await page.waitForFunction(() =>
      [...document.images].every((i) => i.complete),
    );
    await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
    await page.waitForFunction(
      () =>
        document
          .querySelector(".footer-gradient")
          ?.getAttribute("data-rendered") === "true" ||
        document
          .querySelector(".footer-gradient")
          ?.getAttribute("data-gradient-state") === "fallback",
    );
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(100);
    await page.screenshot({
      path: `${root}/${name}-${width}.png`,
      fullPage: true,
      animations: "disabled",
    });
    await page.screenshot({
      path: `${root}/${name}-${width}-top.png`,
      animations: "disabled",
    });
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    report[`${name}-${width}`] = {
      errors,
      ...(await page.evaluate(() => ({
        viewport: innerWidth,
        width: document.documentElement.scrollWidth,
      }))),
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        targets: v.nodes.map((n) => n.target),
      })),
    };
    if (name === "company")
      await page.getByRole("contentinfo").screenshot({
        path: `${root}/footer-${width}.png`,
        animations: "disabled",
        style:
          ".site-nav,.skip-link,.video-widget,.intercom-placeholder{visibility:hidden!important}",
      });
    await context.close();
    await browser.close();
  }
writeFileSync(`${root}/checks.json`, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
