import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { publishActivity, activitySnapshot } from "../src/lib/activity-store";

test("application validates and previews success without transmitting or storing personal data or collecting NIN", async ({
  page,
}) => {
  await page.goto("/for-cleaners");
  await page
    .getByRole("link", { name: "Apply to be a cleaner", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/#apply$/);
  await expect(
    page.getByRole("button", { name: "Preview my application" }),
  ).toBeEnabled();
  await page.getByRole("button", { name: "Preview my application" }).click();
  await expect(page.getByLabel("Full name", { exact: true })).toBeFocused();
  await expect(page.locator(".form-error")).toHaveCount(6);
  await expect(page.locator('input[name*="nin" i]')).toHaveCount(0);
  const outbound: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") outbound.push(request.url());
  });
  await page.getByLabel("Full name", { exact: true }).fill("Ada Okeke");
  await page.getByLabel("Phone number", { exact: true }).fill("08031234567");
  await page
    .getByLabel("Email address", { exact: true })
    .fill("ada@example.com");
  await page.getByLabel("Area", { exact: true }).fill("Yaba, Lagos");
  await page
    .getByLabel("Cleaning experience", { exact: true })
    .selectOption("1–3 years");
  await page.getByRole("radio", { name: "Individual", exact: true }).check();
  await page.getByRole("button", { name: "Preview my application" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Check your email or phone to continue verification.",
  );
  await expect(page.getByRole("status")).toContainText(
    "no application, email or message was sent",
  );
  expect(outbound).toEqual([]);
  expect(page.url()).not.toContain("ada");
  expect(
    await page.evaluate(() => localStorage.length + sessionStorage.length),
  ).toBe(0);
});

test("cleaner hero has six asymmetric tiles, flush labels, no fake count and both apply links scroll to form", async ({
  page,
}) => {
  await page.goto("/for-cleaners");
  await expect(page.locator(".cleaner-hero-tile")).toHaveCount(6);
  await expect(page.locator(".cleaner-name-label")).toHaveCount(3);
  const widths = await page
    .locator(".mosaic-column")
    .evaluateAll((elements) =>
      elements.map((element) =>
        Math.round(element.getBoundingClientRect().width),
      ),
    );
  expect(new Set(widths).size).toBe(3);
  await expect(page.locator(".cleaner-name-label").first()).toHaveCSS(
    "border-top-left-radius",
    "0px",
  );
  await expect(page.locator(".cleaner-avatar-stack")).not.toContainText("+");
  await page
    .getByRole("link", { name: "Apply to be a cleaner", exact: true })
    .last()
    .click();
  await expect(page).toHaveURL(/#apply$/);
  await expect(
    page.locator(".expectations-video .video-missing"),
  ).toContainText("expectations.mp4");
});

test("home hero setting hides icons; recruiting has two images on desktop and one on mobile; Services still available", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1 img")).toHaveCount(0);
  await expect(page.locator("h1")).toContainText("cleaning");
  await expect(page.locator(".avatar-moon img")).toHaveCount(3);
  await expect(page.locator("#for-cleaners article:visible")).toHaveCount(2);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("#for-cleaners article:visible")).toHaveCount(1);
  await expect(page.locator("#services")).toBeVisible();
  await page
    .getByRole("tab", { name: "Recent activities", exact: true })
    .click();
  await expect(page.locator(".castiel-lockscreen")).toBeVisible();
});

test("linked home animation is empty first, spins after request, reveals and resets with different data; reduced motion is static", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".home-how-grid")).toHaveAttribute(
    "data-motion",
    "reduced",
  );
  await expect(page.locator(".cleaner-slot")).toHaveAttribute(
    "aria-label",
    "Empty cleaner profile",
  );
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".home-how-grid")).toHaveAttribute(
    "data-motion",
    "animated",
  );
  await page.clock.runFor(5000);
  await expect(page.locator(".story-send")).toContainText("Request sent");
  await expect(page.locator(".cleaner-slot")).toHaveClass(/is-spinning/);
  await page.clock.runFor(4000);
  await expect(page.locator(".cleaner-slot")).toContainText("Mary");
  await page.clock.runFor(7000);
  await expect(page.locator(".cleaner-slot")).toHaveAttribute(
    "aria-label",
    "Empty cleaner profile",
  );
  await page.clock.runFor(9000);
  await expect(page.locator(".cleaner-slot")).toContainText("James");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".cleaner-slot")).toHaveAttribute(
    "aria-label",
    "Empty cleaner profile",
  );
  await page.clock.runFor(20000);
  await expect(page.locator(".cleaner-slot")).toHaveAttribute(
    "aria-label",
    "Empty cleaner profile",
  );
});

test("public activity store requires opt-in first name and coarse area, refuses all simulated events and PII-shaped data", () => {
  const count = activitySnapshot().length;
  expect(
    publishActivity({
      type: "requested",
      firstName: "Ada",
      area: "Yaba",
      consent: false,
    }),
  ).toBe(false);
  expect(
    publishActivity({
      type: "matched",
      firstName: "Ada",
      area: "Yaba",
      consent: true,
      simulated: true,
    }),
  ).toBe(false);
  expect(
    publishActivity({
      type: "paid",
      firstName: "Ada Okeke",
      area: "Yaba",
      consent: true,
    }),
  ).toBe(false);
  expect(
    publishActivity({
      type: "arrived",
      firstName: "Ada",
      area: "12 Allen Avenue",
      consent: true,
    }),
  ).toBe(false);
  expect(activitySnapshot()).toHaveLength(count);
  expect(
    publishActivity({
      type: "confirmed",
      firstName: "Ada",
      area: "Yaba",
      consent: true,
    }),
  ).toBe(true);
  expect(Object.keys(activitySnapshot()[0]).sort()).toEqual([
    "area",
    "firstName",
    "id",
    "sample",
    "type",
  ]);
});

test("new pages pass automated accessibility checks at mobile and desktop widths", async ({
  page,
}) => {
  test.setTimeout(90000);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of [
      "/for-cleaners",
      "/company",
      "/company/contact",
      "/privacy",
      "/terms",
    ]) {
      await page.goto(path);
      await page.locator("h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(result.violations, `${path} at ${width}`).toEqual([]);
    }
  }
});

test("home preview tabs use roving keyboard focus and real contact navigation", async ({
  page,
}) => {
  await page.goto("/");
  const how = page.getByRole("tab", { name: "How it works", exact: true });
  const recent = page.getByRole("tab", {
    name: "Recent activities",
    exact: true,
  });
  await how.focus();
  await page.keyboard.press("ArrowRight");
  await expect(recent).toBeFocused();
  await expect(recent).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Home");
  await expect(how).toBeFocused();
  await expect(
    page.getByRole("tabpanel", { name: "How it works", exact: true }),
  ).toHaveAttribute("aria-labelledby", "showcase-how");
});
