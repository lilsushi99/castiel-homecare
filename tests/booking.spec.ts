import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  SERVICES,
  validateAnswer,
  firstMissing,
  stepsFor,
  type Answers,
} from "../src/lib/booking";
import {
  bookingConfig,
  cleanerTeamFor,
  priceFor,
} from "../src/lib/booking-config";

const visit = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
async function start(page: Page, mobile = false) {
  if (mobile) await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/find-a-cleaner");
  await expect(
    page.getByLabel("Street and area", { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Send answer" })).toBeEnabled();
}
async function basic(page: Page, recurring = false) {
  await page
    .getByLabel("Street and area", { exact: true })
    .fill("12 Allen Avenue, Ikeja");
  await page.getByRole("button", { name: "Send answer" }).click();
  await page.getByRole("button", { name: "Flat", exact: true }).click();
  await page.getByRole("button", { name: "2", exact: true }).click();
  await page
    .getByRole("button", {
      name: recurring ? SERVICES[0] : SERVICES[1],
      exact: true,
    })
    .click();
  await expect(page.getByLabel("Phone number", { exact: true })).toBeVisible();
}
async function match(page: Page) {
  await page.getByLabel("Phone number", { exact: true }).fill("08031234567");
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await page.getByRole("button", { name: "Send answer" }).click();
  await expect(
    page.getByRole("heading", { name: "Finding the right fit" }),
  ).toBeVisible();
  await page.clock.runFor(18000);
  await expect(
    page
      .getByRole("dialog")
      .getByRole("heading", { name: "Log in to continue" }),
  ).toBeVisible();
}
async function confirm(page: Page, create = false) {
  const dialog = page.getByRole("dialog");
  await dialog
    .getByRole("button", {
      name: create ? "Create account" : "Log in",
      exact: true,
    })
    .click();
  await expect(
    dialog.getByRole("heading", { name: "Meet your preview cleaner" }),
  ).toBeVisible();
  await expect(dialog.getByText("Mary", { exact: true })).toBeVisible();
  await dialog
    .getByRole("button", { name: "Confirm booking", exact: true })
    .click();
  await expect(dialog).toHaveCount(0);
  await page.clock.runFor(100);
}
async function schedule(page: Page, recurring = false, channel = "WhatsApp") {
  if (recurring)
    await page.getByRole("button", { name: "Weekly", exact: true }).click();
  await page.getByLabel("Visit date", { exact: true }).fill(visit);
  await page.getByRole("radio", { name: /Morning/ }).check();
  await page.getByRole("button", { name: "Save date and time" }).click();
  await page.getByRole("button", { name: channel, exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Your clean, at a glance." }),
  ).toBeVisible();
}

test("before matching asks exactly location, home, bedrooms, service and phone, with validation and editable ledger", async ({
  page,
}) => {
  await start(page);
  await page.getByLabel("Street and area", { exact: true }).fill("hi");
  await page.getByRole("button", { name: "Send answer" }).click();
  await expect(page.locator("#answer-error")).toContainText("street and area");
  await basic(page, true);
  await expect(
    page.getByRole("button", { name: "Weekly", exact: true }),
  ).toHaveCount(0);
  await expect(page.getByLabel("Visit date", { exact: true })).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "WhatsApp", exact: true }),
  ).toHaveCount(0);
  await expect(page.locator(".request-tiles .request-tile")).toHaveCount(5);
  await page.getByRole("button", { name: /^Edit bedrooms:/ }).click();
  await page.getByRole("button", { name: "3", exact: true }).click();
  await expect(
    page.getByRole("button", { name: /^Edit bedrooms: 3/ }),
  ).toBeVisible();
  await expect(page.getByLabel("Phone number", { exact: true })).toBeVisible();
  await page.getByLabel("Phone number", { exact: true }).fill("123");
  await page.getByRole("button", { name: "Send answer" }).click();
  await expect(page.locator("#answer-error")).toContainText("valid Nigerian");
});

test("18-second matching has three six-second stages and cannot expose scheduling before mock login and confirmation", async ({
  page,
}) => {
  await start(page);
  await basic(page, true);
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await page.getByLabel("Phone number", { exact: true }).fill("08031234567");
  await page.getByRole("button", { name: "Send answer" }).click();
  await expect(page.locator(".matching-stages .is-active")).toContainText(
    "Reviewing",
  );
  await page.clock.runFor(5999);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.clock.runFor(1);
  await expect(page.locator(".matching-stages .is-active")).toContainText(
    "Looking",
  );
  await page.clock.runFor(6000);
  await expect(page.locator(".matching-stages .is-active")).toContainText(
    "Pairing",
  );
  await page.clock.runFor(5999);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.clock.runFor(1);
  await expect(page.getByRole("dialog")).toContainText("Log in to continue");
  await expect(page.getByLabel("Visit date", { exact: true })).toHaveCount(0);
  await confirm(page, true);
  await expect(
    page.getByRole("button", { name: "Weekly", exact: true }),
  ).toBeVisible();
  await schedule(page, true);
  await expect(page.locator(".price-preview")).toContainText("[CONFIRM]");
  await expect(page.locator(".price-preview")).not.toContainText(/₦\s*\d/);
});

test("mobile full flow skips frequency for one-off, supports summary and quote edits with no overflow", async ({
  page,
}) => {
  await start(page, true);
  await basic(page);
  await page.getByRole("button", { name: /Your request.*answered/ }).click();
  await expect(
    page.getByRole("button", { name: /^Edit location:/ }),
  ).toBeVisible();
  await page.getByRole("button", { name: /^Edit home type:/ }).click();
  await page.getByRole("button", { name: "Flat", exact: true }).click();
  await match(page);
  await confirm(page);
  await expect(
    page.getByRole("button", { name: "Weekly", exact: true }),
  ).toHaveCount(0);
  await schedule(page, false, "Phone call");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await page
    .getByRole("button", { name: "Edit visit details", exact: true })
    .click();
  await expect(page.getByLabel("Visit date", { exact: true })).toHaveValue(
    visit,
  );
});

test("match dialog is portaled above all art, traps keyboard focus, locks scrolling and restores focus", async ({
  page,
}) => {
  await start(page);
  await basic(page);
  await match(page);
  const dialog = page.getByRole("dialog");
  expect(
    await dialog.evaluate((element) =>
      Number(getComputedStyle(element).zIndex),
    ),
  ).toBeGreaterThan(100);
  await expect(page.locator("body")).toHaveAttribute(
    "data-scroll-locked",
    /.+/,
  );
  expect(
    await dialog.evaluate((element) => {
      const r = element.getBoundingClientRect();
      return element.contains(
        document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
      );
    }),
  ).toBe(true);
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    expect(
      await dialog.evaluate((element) =>
        element.contains(document.activeElement),
      ),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await page.clock.runFor(100);
  await expect(
    page.getByRole("button", { name: "Continue to account" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Continue to account" }).click();
  await confirm(page);
  await schedule(page);
});

test("cancelling and clearing cannot later open stale results, and reload never restores a mock session", async ({
  page,
}) => {
  await start(page);
  await basic(page);
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await page.getByLabel("Phone number", { exact: true }).fill("08031234567");
  await page.getByRole("button", { name: "Send answer" }).click();
  await page
    .getByRole("button", { name: "Back to my request", exact: true })
    .click();
  await page.clock.runFor(20000);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page
    .getByRole("button", { name: "Find my cleaner", exact: true })
    .click();
  await page.clock.runFor(18000);
  await confirm(page);
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Find my cleaner", exact: true }),
  ).toBeVisible();
  await expect(page.getByLabel("Visit date", { exact: true })).toHaveCount(0);
  await page
    .getByRole("button", { name: "Clear request", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Clear request", exact: true })
    .click();
  expect(
    await page.evaluate(() => localStorage.getItem("castiel.booking.v1")),
  ).toBeNull();
  await expect(page.getByLabel("Street and area", { exact: true })).toHaveValue(
    "",
  );
});

test("local drafts reject malformed, expired and invalid data; blocked storage does not break input", async ({
  page,
}) => {
  await start(page);
  for (const value of [
    "{broken",
    JSON.stringify({
      savedAt: Date.now() - 86400001,
      answers: { address: "12 Allen Avenue, Ikeja" },
    }),
  ]) {
    await page.evaluate(
      (value) => localStorage.setItem("castiel.booking.v1", value),
      value,
    );
    await page.reload();
    await expect(
      page.getByLabel("Street and area", { exact: true }),
    ).toHaveValue("");
  }
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new Error("blocked");
    };
  });
  await page.reload();
  await page
    .getByLabel("Street and area", { exact: true })
    .fill("12 Allen Avenue, Ikeja");
  await page.getByRole("button", { name: "Send answer" }).click();
  await expect(
    page.getByRole("button", { name: "Flat", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".ledger-save")).toContainText(
    "storage is unavailable",
  );
});

test("equal six-card subgrid, accessible booking stages and reduced motion", async ({
  page,
}) => {
  await start(page);
  await expect(page.locator(".process-card")).toHaveCount(6);
  const boxes = await page.locator(".process-card").evaluateAll((elements) =>
    elements.map((e) => {
      const r = e.getBoundingClientRect();
      const v = e.querySelector(".process-visual")!.getBoundingClientRect();
      return {
        height: r.height,
        top: r.top,
        visualTop: v.top,
        visualHeight: v.height,
      };
    }),
  );
  for (const row of [boxes.slice(0, 3), boxes.slice(3)]) {
    expect(new Set(row.map((b) => b.height)).size).toBe(1);
    expect(new Set(row.map((b) => b.visualTop)).size).toBe(1);
  }
  expect(
    await page
      .locator(".process-card")
      .first()
      .evaluate((element) => getComputedStyle(element).gridTemplateRows),
  ).not.toBe("none");
  await page.getByRole("button", { name: "Pause motion", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Play motion", exact: true }),
  ).toBeVisible();
  let audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
  await basic(page);
  await match(page);
  await page.clock.resume();
  audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
  await confirm(page);
  audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
});

test("business config has no invented amount or team rule; validates supported answers", () => {
  expect(bookingConfig.stageMilliseconds).toBe(6000);
  expect(
    Object.values(bookingConfig.prices).every((value) => value === null),
  ).toBe(true);
  expect(cleanerTeamFor("Flat", "2")).toBeNull();
  expect(priceFor(SERVICES[0])).toBeNull();
  expect(stepsFor({})).toEqual([
    "address",
    "home",
    "bedrooms",
    "service",
    "phone",
  ]);
  expect(stepsFor({ service: SERVICES[1] }, "post")).toEqual([
    "date",
    "channel",
  ]);
  expect(stepsFor({ service: SERVICES[0] }, "post")).toEqual([
    "frequency",
    "date",
    "channel",
  ]);
  expect(validateAnswer("home", "Castle")).not.toBeNull();
  expect(validateAnswer("phone", "08031234567")).toBeNull();
  const answers: Answers = {
    address: "12 Allen Avenue, Ikeja",
    home: "Flat",
    bedrooms: "2",
    service: SERVICES[1],
    phone: "08031234567",
  };
  expect(firstMissing(answers)).toBeUndefined();
  expect(firstMissing(answers, "post")).toBe("date");
});
