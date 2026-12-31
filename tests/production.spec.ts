import { test, expect } from "@playwright/test";
test("production build cannot claim a simulated match", async ({ page }) => {
  test.skip(
    !process.env.TEST_PRODUCTION,
    "Run against the production preview with TEST_PRODUCTION=1.",
  );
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
          date: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
          time: "Morning (8am–12pm)",
          channel: "WhatsApp",
          phone: "08031234567",
        },
      }),
    ),
  );
  await page.reload();
  await expect(page.getByText("Demo controls", { exact: true })).toHaveCount(0);
  await page
    .getByRole("button", { name: "Find my cleaner", exact: true })
    .click();
  await expect(page.getByRole("dialog").getByRole("heading")).toHaveText(
    "We are still looking. We will reach you on WhatsApp.",
  );
  await expect(
    page.getByText("We have found you a cleaner.", { exact: true }),
  ).toHaveCount(0);
});
