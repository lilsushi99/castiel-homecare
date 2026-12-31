import { test, expect } from "@playwright/test";
test("production hides sample activity and never presents a preview as a real assignment", async ({
  page,
}) => {
  test.skip(
    !process.env.TEST_PRODUCTION,
    "Run against a production build with TEST_PRODUCTION=1.",
  );
  await page.goto("/");
  await page
    .getByRole("tab", { name: "Recent activities", exact: true })
    .click();
  await expect(page.locator(".activity-notifications")).toContainText(
    "Only consented activity",
  );
  await expect(page.locator(".activity-time")).toHaveCount(0);
  await page.goto("/find-a-cleaner");
  await page.evaluate(() =>
    localStorage.setItem(
      "castiel.booking.v1",
      JSON.stringify({
        savedAt: Date.now(),
        answers: {
          address: "12 Allen Avenue, Ikeja",
          home: "Flat",
          bedrooms: "2",
          service: "One-time cleaning",
          phone: "08031234567",
        },
      }),
    ),
  );
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Find my cleaner", exact: true }),
  ).toBeVisible();
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await page
    .getByRole("button", { name: "Find my cleaner", exact: true })
    .click();
  await page.clock.runFor(18000);
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Log in", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText(
    "No cleaner has accepted or been assigned",
  );
  await expect(
    page.getByRole("heading", {
      name: "We have found you a cleaner.",
      exact: true,
    }),
  ).toHaveCount(0);
});
