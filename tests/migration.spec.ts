import { test, expect } from "@playwright/test";
const routes = [
  ["/", "Let us handle"],
  ["/find-a-cleaner", "Find a cleaner"],
  ["/for-cleaners", "Build your cleaning career"],
  ["/company", "For a home"],
  ["/company/contact", "Let’s talk"],
  ["/privacy", "Privacy policy"],
  ["/terms", "Terms of service"],
  ["/become-a-partner", "Help us build"],
];
for (const [path, title] of routes) {
  test(`${path} serves readable HTML and metadata without JavaScript and hydrates at both sizes`, async ({
    browser,
    request,
    page,
  }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain(title);
    const context = await browser.newContext({
      javaScriptEnabled: false,
      baseURL: test.info().project.use.baseURL,
    });
    const staticPage = await context.newPage();
    await staticPage.goto(path);
    await expect(staticPage.getByRole("heading", { level: 1 })).toContainText(
      title,
    );
    await expect(
      staticPage.locator('meta[name="description"]'),
    ).toHaveAttribute("content", /.+/);
    expect(
      new URL(
        (await staticPage
          .locator('link[rel="canonical"]')
          .getAttribute("href"))!,
      ).pathname,
    ).toBe(path);
    await expect(staticPage.getByRole("contentinfo")).toBeVisible();
    await context.close();
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (
        message.type() === "error" &&
        !/\/videos\/(intro|expectations|company)\.(mp4|vtt)$/.test(
          message.location().url,
        )
      )
        errors.push(message.text());
    });
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(path);
      await page.getByRole("heading", { level: 1 }).waitFor();
      await page.waitForFunction(() =>
        Object.keys(document.querySelector("header") ?? {}).some((key) =>
          key.startsWith("__reactFiber$"),
        ),
      );
      if (width === 390) {
        await page.getByRole("button", { name: "Open menu" }).click();
        await expect(
          page.getByRole("navigation", { name: "Mobile navigation" }),
        ).toBeVisible();
        await expect(
          page
            .getByRole("navigation", { name: "Mobile navigation" })
            .getByRole("link", { name: /For cleaners/ }),
        ).toHaveAttribute("href", "/for-cleaners");
        await page.keyboard.press("Escape");
        await expect(
          page.getByRole("button", { name: "Open menu" }),
        ).toBeFocused();
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
    expect(errors).toEqual([]);
  });
}
test("shared navigation, contact, footer and legal destinations are honest and reachable", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(
    nav.getByRole("link", { name: "Home", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(nav.getByText("We’re hiring", { exact: true })).toBeVisible();
  await expect(page.locator(".site-nav .dashboard-button")).toHaveText(
    "Dashboard",
  );
  const footer = page.getByRole("contentinfo");
  for (const name of ["Quick links", "Company", "Legal"])
    await expect(
      footer.getByRole("navigation", { name, exact: true }),
    ).toHaveCount(1);
  await page
    .locator("#faq")
    .getByRole("link", { name: "Contact us", exact: true })
    .click();
  await expect(page).toHaveURL(/\/company\/contact$/);
  await expect(page.locator("form")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Book a call", exact: true }),
  ).toBeDisabled();
  await expect(page.getByRole("main")).toContainText("[CONFIRM]");
  expect((await request.get("/not-a-real-page")).status()).toBe(404);
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const route of ["/for-cleaners", "/company/contact"])
    expect(xml).toContain(route + "</loc>");
  expect((await request.get("/robots.txt")).status()).toBe(200);
});
