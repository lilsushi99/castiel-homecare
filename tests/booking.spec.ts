import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  SERVICES,
  todayISO,
  validateAnswer,
  firstMissing,
} from "../src/lib/booking";

const VISIT_DATE = (() => {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  return date.toISOString().slice(0, 10);
})();

async function start(
  page: Page,
  options: { mobile?: boolean; pending?: boolean } = {},
) {
  if (options.mobile) await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/find-a-cleaner");
  await expect(
    page.getByLabel("Street and area", { exact: true }),
  ).toBeVisible();
  if (options.pending) {
    await page.getByText("Demo controls", { exact: true }).click();
    await page.getByLabel("Preview result").selectOption("pending");
  }
}
async function basics(page: Page, recurring = false) {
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
  if (recurring)
    await page.getByRole("button", { name: "Weekly", exact: true }).click();
}
async function finish(page: Page, channel = "WhatsApp") {
  await page.getByLabel("Visit date", { exact: true }).fill(VISIT_DATE);
  await page.getByRole("radio", { name: /Morning/ }).check();
  await page.getByRole("button", { name: "Save date and time" }).click();
  await page.getByRole("button", { name: channel, exact: true }).click();
  await page.getByLabel("Phone number", { exact: true }).fill("08031234567");
  await page.getByRole("button", { name: "Send answer" }).click();
}

test("validates inputs, restricts choices and edits an earlier tile without losing later answers", async ({
  page,
}) => {
  await start(page);
  await page.getByLabel("Street and area", { exact: true }).fill("hi");
  await page.getByRole("button", { name: "Send answer" }).click();
  await expect(page.locator("#answer-error")).toContainText(
    "Enter your street and area",
  );
  await expect(page.getByLabel("Street and area", { exact: true })).toHaveValue(
    "hi",
  );
  await basics(page, true);
  await expect(page.getByLabel("Visit date", { exact: true })).toBeVisible();
  const stage = await page.locator(".booking-stage").boundingBox();
  const heading = await page.locator(".chat-heading").boundingBox();
  const composer = await page.locator(".date-submit").boundingBox();
  expect(heading!.y).toBeGreaterThan(stage!.y);
  expect(composer!.y + composer!.height).toBeLessThan(stage!.y + stage!.height);
  await expect(page.getByLabel("Request progress")).toHaveAttribute(
    "aria-valuenow",
    "5",
  );
  await page.getByRole("button", { name: /^Edit bedrooms:/ }).click();
  await page.getByRole("button", { name: "3", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Edit bedrooms: 3", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /^Edit frequency: Weekly/ }),
  ).toBeVisible();
  await page.getByRole("button", { name: /^Edit cleaning:/ }).click();
  await page.getByRole("button", { name: SERVICES[2], exact: true }).click();
  await expect(page.getByLabel("Visit date", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Request progress")).toHaveAttribute(
    "aria-valuemax",
    "7",
  );
  await expect(
    page.getByRole("button", { name: /Edit frequency: One visit/ }),
  ).toBeDisabled();
  await page.getByLabel("Visit date", { exact: true }).fill("2020-01-01");
  await page.getByRole("button", { name: "Save date and time" }).click();
  await expect(page.locator("#answer-error")).toContainText("future date");
  await page.getByLabel("Visit date", { exact: true }).fill(VISIT_DATE);
  await page.getByRole("radio", { name: /Afternoon/ }).check();
  await page.getByRole("button", { name: "Save date and time" }).click();
  await page.getByRole("button", { name: "WhatsApp", exact: true }).click();
  await page.getByLabel("Phone number", { exact: true }).fill("123");
  await page.getByRole("button", { name: "Send answer" }).click();
  await expect(page.locator("#answer-error")).toContainText("valid Nigerian number");
  await expect(page.getByLabel("Phone number", { exact: true })).toHaveValue(
    "123",
  );
  await expect(
    page.getByText("Your number is used only for this booking."),
  ).toBeVisible();
});

test("recurring flow, all matching stages, placeholder accounts, dialog focus and persistent answers", async ({
  page,
}) => {
  await start(page);
  await basics(page, true);
  await finish(page);
  await expect(
    page.getByText("Reviewing your request", { exact: true }),
  ).toBeVisible();
  await expect(
    page.locator(".matching-stages .stage-active").last(),
  ).toContainText("Looking for a cleaner");
  await expect(
    page.locator(".matching-stages .stage-active").last(),
  ).toContainText("Pairing");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading")).toHaveText(
    "We have found you a cleaner.",
  );
  await expect(dialog).toContainText("Demo only");
  await dialog.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(dialog.getByRole("status")).toContainText("not available yet");
  await dialog
    .getByRole("button", { name: "Create account", exact: true })
    .click();
  await expect(dialog.getByRole("status")).toContainText(
    "Account creation is not available yet",
  );
  // Tab must stay inside the modal, including the close control.
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(
        () => !!document.activeElement?.closest('[role="dialog"]'),
      ),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Find my cleaner", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /^Edit location: 12 Allen Avenue/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /^Edit phone number: 08031234567/ }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Clear request", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Keep my request" })
    .click();
  await expect(
    page.getByRole("button", { name: "Find my cleaner", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Clear request", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Clear request", exact: true })
    .click();
  await expect(
    page.getByLabel("Street and area", { exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => localStorage.getItem("castiel.booking.v1")),
  ).toBeNull();
});

for (const channel of ["WhatsApp", "Phone call"])
  test(`still-looking result uses ${channel} and never shows a cleaner name`, async ({
    page,
  }) => {
    await start(page, { pending: true });
    await basics(page);
    await finish(page, channel);
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading")).toHaveText(
      `We are still looking. We will reach you ${channel === "WhatsApp" ? "on WhatsApp" : "by phone"}.`,
    );
    await expect(
      dialog.getByRole("button", { name: "Log in", exact: true }),
    ).toHaveCount(0);
    await expect(dialog).toContainText("No cleaner is assigned");
  });

test("mobile full flow, collapsible summary, keyboard editing and no overflow", async ({
  page,
}) => {
  await start(page, { mobile: true });
  await page
    .getByLabel("Street and area", { exact: true })
    .fill("12 Allen Avenue, Ikeja");
  await page.getByLabel("Street and area", { exact: true }).press("Enter");
  const flat = page.getByRole("button", { name: "Flat", exact: true });
  await expect(flat).toBeFocused();
  await flat.press("Enter");
  await page.getByRole("button", { name: "2", exact: true }).click();
  const toggle = page.getByRole("button", { name: /Your request.*answered/ });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: /^Edit home type: Flat/ }).click();
  await page.getByRole("button", { name: "Duplex", exact: true }).click();
  await page.getByRole("button", { name: SERVICES[1], exact: true }).click();
  await finish(page);
  await expect(page.getByRole("dialog").getByRole("heading")).toContainText(
    "We have found you a cleaner",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("local draft handles expired, malformed and blocked browser storage", async ({
  page,
}) => {
  await page.goto("/find-a-cleaner");
  await page.evaluate(() =>
    localStorage.setItem(
      "castiel.booking.v1",
      JSON.stringify({
        savedAt: Date.now() - 25 * 3600000,
        answers: { address: "12 Allen Avenue, Ikeja" },
      }),
    ),
  );
  await page.reload();
  await expect(page.getByLabel("Street and area", { exact: true })).toHaveValue(
    "",
  );
  await page.evaluate(() =>
    localStorage.setItem("castiel.booking.v1", "{broken-json"),
  );
  await page.reload();
  await expect(
    page.getByLabel("Street and area", { exact: true }),
  ).toBeVisible();
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Disabled", "SecurityError");
    };
  });
  await page.reload();
  await expect(
    page.getByLabel("Street and area", { exact: true }),
  ).toBeVisible();
  await page
    .getByLabel("Street and area", { exact: true })
    .fill("12 Allen Avenue, Ikeja");
  await page.getByRole("button", { name: "Send answer" }).click();
  await expect(
    page.getByRole("button", { name: "Flat", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Browser storage is unavailable. Keep this tab open."),
  ).toBeVisible();
});

test("keyboard navigation, reduced motion, glass navbar and booking accessibility", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await start(page);
  const navbar = page.locator("header");
  await expect(navbar).toHaveCSS("position", "sticky");
  await expect(navbar).toHaveCSS(
    "background-color",
    "rgba(247, 248, 250, 0.65)",
  );
  await expect(navbar).toHaveCSS("backdrop-filter", "blur(16px) saturate(1.6)");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  expect(
    await page
      .locator(".pixel-breathe")
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
  await page.locator("#how-it-works").scrollIntoViewIfNeeded();
  await expect
    .poll(
      async () =>
        await navbar.evaluate((el) =>
          Math.round(el.getBoundingClientRect().top),
        ),
    )
    .toBe(0);
  await expect(page.locator(".process-gradient canvas").first()).toBeVisible();
  const audit = await new AxeBuilder({ page })
    .include("header")
    .include(".booking-hero")
    .include(".booking-content")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    audit.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  expect(errors).toEqual([]);
});

test("navbar links on home and accessible mobile menu", async ({ page }) => {
  await page.goto("/");
  await expect(
    page
      .getByRole("navigation", { name: "Primary navigation" })
      .getByRole("link", { name: "Find a cleaner" }),
  ).toHaveAttribute("href", "/find-a-cleaner");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog");
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Find a cleaner" }).click();
  await expect(
    page.getByRole("heading", { name: "Find a cleaner", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(menu).not.toBeVisible();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("validation rejects arbitrary choices and accepts supported phone formats", () => {
  expect(validateAnswer("home", "Castle")).not.toBeNull();
  expect(validateAnswer("bedrooms", "100")).not.toBeNull();
  expect(validateAnswer("service", "Tell me a joke")).not.toBeNull();
  expect(validateAnswer("phone", "08031234567")).toBeNull();
  expect(validateAnswer("phone", "+2348031234567")).toBeNull();
  expect(validateAnswer("phone", "+442079460018")).toBeNull();
  expect(
    validateAnswer("date", "2027-02-30", "Morning (8am–12pm)"),
  ).not.toBeNull();
  expect(validateAnswer("date", todayISO(), "Morning (8am–12pm)")).toBeNull();
  expect(firstMissing({})).toBe("address");
});

test("cancelling matching does not later open a stale result", async ({
  page,
}) => {
  await start(page);
  await basics(page);
  await finish(page);
  await page
    .getByRole("button", { name: "Back to my request", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Find my cleaner", exact: true }),
  ).toBeVisible();
  await page.clock.install();
  await page.clock.fastForward(5000);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: /^Edit cleaning:/ }).click();
  await page.getByRole("button", { name: SERVICES[0], exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Weekly", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /^Edit phone number: 08031234567/ }),
  ).toBeVisible();
});

test("expanded mobile summary keeps values readable and the current input inside the stage", async ({
  page,
}) => {
  await start(page, { mobile: true });
  await basics(page, true);
  await expect(page.getByLabel("Visit date", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Your request.*answered/ }).click();
  const tile = page.locator('[data-tile="address"]');
  const value = tile.locator(".tile-value");
  await expect(value).toBeInViewport();
  const bounds = await tile.boundingBox(),
    valueBounds = await value.boundingBox();
  expect(valueBounds!.y + valueBounds!.height).toBeLessThanOrEqual(
    bounds!.y + bounds!.height,
  );
  const stage = await page.locator(".booking-stage").boundingBox(),
    submit = await page.locator(".date-submit").boundingBox();
  expect(submit!.y + submit!.height).toBeLessThan(stage!.y + stage!.height);
  const audit = await new AxeBuilder({ page })
    .include(".booking-content")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(audit.violations.map((v) => v.id)).toEqual([]);
  await page.setViewportSize({ width: 720, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    720,
  );
});

test("optional motion can be paused without blocking the conversation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await start(page);
  await expect(page.locator(".pixel-breathe").first()).toHaveCSS(
    "animation-play-state",
    "running",
  );
  await page.getByRole("button", { name: "Pause motion", exact: true }).click();
  await expect(page.locator(".pixel-breathe").first()).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await page
    .getByLabel("Street and area", { exact: true })
    .fill("12 Allen Avenue, Ikeja");
  await page.getByRole("button", { name: "Send answer" }).click();
  await expect(
    page.getByRole("button", { name: "Flat", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Play motion", exact: true }).click();
  await expect(page.locator(".pixel-breathe").first()).toHaveCSS(
    "animation-play-state",
    "running",
  );
});

test("process illustrations retain their CSS fallback when WebGL is unavailable", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type.includes("webgl")
          ? null
          : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await start(page);
  await page.locator(".next-steps").scrollIntoViewIfNeeded();
  await expect(page.locator(".process-gradient canvas")).toHaveCount(0);
  await expect(page.locator(".process-gradient").first()).toHaveCSS(
    "background-image",
    /radial-gradient/,
  );
  await expect(
    page.getByRole("heading", { name: "Send your request", exact: true }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
