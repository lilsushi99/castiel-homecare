import { chromium } from "@playwright/test";
import { browserOptions } from "../tests/browser";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync, writeFileSync } from "node:fs";
const output = "docs/design/parts-2-5/screenshots";
const base = process.env.CAPTURE_URL ?? "http://localhost:3000";
mkdirSync(output, { recursive: true });
const browser = await chromium.launch(await browserOptions());
const report: Record<string, unknown> = {};
const routes = [
  ["home", "/"],
  ["find-a-cleaner", "/find-a-cleaner"],
  ["for-cleaners", "/for-cleaners"],
  ["company", "/company"],
  ["contact", "/company/contact"],
  ["privacy", "/privacy"],
  ["terms", "/terms"],
];
for (const [name, route] of routes)
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 1000 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (
        message.type() === "error" &&
        !/\/videos\/(intro|expectations)\.(mp4|vtt)$/.test(
          message.location().url,
        )
      )
        errors.push(message.text());
    });
    await page.goto(base + route);
    await page.locator("h1").waitFor();
    if (name === "home")
      await page
        .getByRole("complementary", { name: "Intro video preview" })
        .getByText("And learn more", { exact: true })
        .waitFor();
    if (name === "find-a-cleaner")
      await page.getByLabel("Street and area", { exact: true }).waitFor();
    for (
      let y = 0;
      y < (await page.evaluate(() => document.documentElement.scrollHeight));
      y += 600
    ) {
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await page.evaluate(() => new Promise(requestAnimationFrame));
    }
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      for (const image of document.images) image.loading = "eager";
    });
    await page.waitForFunction(() =>
      [...document.images].every((image) => image.complete),
    );
    if (name === "find-a-cleaner" || name === "for-cleaners")
      await page.waitForFunction(
        (count) =>
          document.querySelectorAll(".process-gradient canvas").length ===
          count,
        name === "find-a-cleaner" ? 6 : 4,
      );
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `${output}/${name}-${width}.png`,
      fullPage: true,
      animations: "disabled",
    });
    await page.screenshot({
      path: `${output}/${name}-${width}-top.png`,
      animations: "disabled",
    });
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    report[`${name}-${width}`] = {
      ...(await page.evaluate(() => ({
        viewport: innerWidth,
        document: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
      }))),
      errors,
      violations: result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        targets: v.nodes.map((n) => n.target),
      })),
    };
    if (name === "home") {
      await page
        .getByRole("tab", { name: "Recent activities", exact: true })
        .click();
      await page.locator("#hero-showcase").screenshot({
        path: `${output}/activities-${width}.png`,
        animations: "disabled",
      });
      await page.locator(".castiel-footer-landscape").screenshot({
        path: `${output}/footer-art-${width}.png`,
        animations: "disabled",
      });
    }
    if (name === "find-a-cleaner") {
      await page
        .getByLabel("Street and area", { exact: true })
        .fill("12 Allen Avenue, Ikeja");
      await page.getByRole("button", { name: "Send answer" }).click();
      await page.getByRole("button", { name: "Flat", exact: true }).click();
      await page.getByRole("button", { name: "2", exact: true }).click();
      await page
        .getByRole("button", { name: "Recurring home cleaning", exact: true })
        .click();
      await page.locator(".booking-stage").scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `${output}/chat-before-matching-${width}.png`,
        animations: "disabled",
      });
      await page.clock.install();
      await page.clock.pauseAt(new Date(Date.now() + 1000));
      await page
        .getByLabel("Phone number", { exact: true })
        .fill("08031234567");
      await page.getByRole("button", { name: "Send answer" }).click();
      for (let stage = 1; stage <= 3; stage++) {
        await page.screenshot({
          path: `${output}/matching-stage-${stage}-${width}.png`,
          animations: "disabled",
        });
        if (stage === 3)
          await page.locator(".process-grid").scrollIntoViewIfNeeded();
        await page.clock.runFor(6000);
      }
      await page.getByRole("dialog").waitFor();
      // Scroll locking is tested; the modal must be above cards even at this scroll position.
      await page.screenshot({
        path: `${output}/account-dialog-${width}.png`,
        animations: "disabled",
      });
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Log in", exact: true })
        .click();
      await page.screenshot({
        path: `${output}/cleaner-dialog-${width}.png`,
        animations: "disabled",
      });
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Confirm booking", exact: true })
        .click();
      await page.getByRole("button", { name: "Weekly", exact: true }).click();
      await page.clock.runFor(100);
      await page.locator(".booking-stage").scrollIntoViewIfNeeded();
      await page.screenshot({
        path: `${output}/chat-after-confirmation-${width}.png`,
        animations: "disabled",
      });
      await page.clock.resume();
      const postAudit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      report[`post-chat-${width}`] = {
        violations: postAudit.violations.map((v) => ({
          id: v.id,
          targets: v.nodes.map((n) => n.target),
        })),
      };
    }
    await context.close();
  }
await browser.close();
writeFileSync(
  "docs/design/parts-2-5/checks.json",
  JSON.stringify(report, null, 2) + "\n",
);
console.log(JSON.stringify(report, null, 2));
