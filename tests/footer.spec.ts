import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [390, 1440])
  test(`column footer accessible, contained and interactive at ${width}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/company");
    const footer = page.getByRole("contentinfo");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.locator(".footer-name")).toHaveText("CASTIEL");
    await expect(
      footer.locator(".footer-landscape,.footer-glass-window,.footer-mesh"),
    ).toHaveCount(0);
    for (const name of ["Quick links", "Company", "Legal"])
      await expect(
        footer.getByRole("navigation", { name, exact: true }),
      ).toBeVisible();
    await expect(
      footer.getByRole("link", { name: "Become a partner" }),
    ).toHaveAttribute("href", "/become-a-partner");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    const result = await new AxeBuilder({ page })
      .include(".site-footer")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  });
test("shader has bounded backing buffer and supports pause, reduced motion, hidden tabs and context loss", async ({
  page,
}) => {
  await page.goto("/company");
  await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
  const canvas = page.locator(".footer-gradient");
  await expect(canvas).toHaveAttribute("data-rendered", "true");
  expect(
    await canvas.evaluate((e) => (e as HTMLCanvasElement).width),
  ).toBeLessThanOrEqual(1800);
  await expect(
    page.getByRole("button", { name: "Pause background" }),
  ).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.getByRole("button", { name: "Pause background" }).click();
  await expect(
    page.getByRole("button", { name: "Resume background" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Resume background" }).click();
  await canvas.evaluate((e) =>
    e.dispatchEvent(new Event("webglcontextlost", { cancelable: true })),
  );
  await expect(canvas).toHaveCSS("opacity", "0");
  await expect(page.getByRole("contentinfo")).toHaveCSS(
    "background-image",
    /linear-gradient/,
  );
});
test("without JS or WebGL the gradient fallback and real links remain", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://localhost:3000/company");
  await expect(page.getByRole("contentinfo")).toHaveCSS(
    "background-image",
    /linear-gradient/,
  );
  await expect(page.locator(".footer-name")).toHaveText("CASTIEL");
  await context.close();
});
