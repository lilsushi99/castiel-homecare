import { chromium } from "@playwright/test";
import { browserOptions } from "../tests/browser";
import AxeBuilder from "@axe-core/playwright";
import { writeFileSync } from "node:fs";

const browser = await chromium.launch(await browserOptions());
const report: Record<string, unknown> = {};
for (const width of [1440, 390]) {
  const context = await browser.newContext({
    viewport: { width, height: width === 390 ? 844 : 1000 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("http://localhost:3000/find-a-cleaner");
  await page.getByLabel("Street and area", { exact: true }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  for (const card of await page.locator(".process-card").all())
    await card.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, 0));
  // Wait for the static shaders' first frame without depending on network or timer sleeps.
  await page.waitForFunction(
    () => document.querySelectorAll(".process-gradient canvas").length === 5,
  );
  await page.screenshot({
    path: `docs/design/screenshots/find-a-cleaner-${width}.png`,
    fullPage: true,
  });
  await page.screenshot({
    path: `docs/design/screenshots/find-a-cleaner-${width}-top.png`,
  });
  const initialAudit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  report[`${width}-initial-accessibility`] = initialAudit.violations.map(
    (v) => ({
      id: v.id,
      impact: v.impact,
      targets: v.nodes.map((n) => n.target),
    }),
  );
  await page
    .getByLabel("Street and area", { exact: true })
    .fill("12 Allen Avenue, Ikeja");
  await page.getByRole("button", { name: "Send answer" }).click();
  await page.getByRole("button", { name: "Flat", exact: true }).click();
  await page.getByRole("button", { name: "2", exact: true }).click();
  await page
    .getByRole("button", { name: "Recurring home cleaning", exact: true })
    .click();
  await page.getByRole("button", { name: "Weekly", exact: true }).click();
  await page.getByLabel("Visit date", { exact: true }).waitFor();
  if (width === 390)
    await page.getByRole("button", { name: /Your request.*answered/ }).click();
  await page.locator(".booking-stage").scrollIntoViewIfNeeded();
  await page.screenshot({
    path: `docs/design/screenshots/find-a-cleaner-${width}-in-progress.png`,
  });
  report[`${width}-in-progress-accessibility`] = (
    await new AxeBuilder({ page })
      .include(".booking-content")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze()
  ).violations.map((v) => ({
    id: v.id,
    targets: v.nodes.map((n) => n.target),
  }));
  report[`${width}-overflow`] = await page.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
  }));
  report[`${width}-runtime-errors`] = errors;
  if (width === 1440) {
    await page
      .getByLabel("Visit date", { exact: true })
      .fill(new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10));
    await page.getByRole("radio", { name: /Morning/ }).check();
    await page.getByRole("button", { name: "Save date and time" }).click();
    await page.getByRole("button", { name: "WhatsApp", exact: true }).click();
    await page.getByLabel("Phone number", { exact: true }).fill("08031234567");
    await page.getByRole("button", { name: "Send answer" }).click();
    await page.getByRole("dialog").waitFor();
    await page.screenshot({
      path: "docs/design/screenshots/find-a-cleaner-matched-demo.png",
    });
    report["result-accessibility"] = (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations.map((v) => ({
      id: v.id,
      targets: v.nodes.map((n) => n.target),
    }));
  }
  await context.close();
}
writeFileSync(
  "docs/design/screenshots/checks.json",
  JSON.stringify(report, null, 2) + "\n",
);
console.log(JSON.stringify(report, null, 2));
await browser.close();
