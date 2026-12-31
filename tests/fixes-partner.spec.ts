import { test, expect } from "@playwright/test";
import { mountMessenger } from "../src/lib/messenger";
import { resolve } from "node:path";
test("official Messenger boots anonymously, shuts down and ignores stale imports", async () => {
  const calls: unknown[][] = [];
  const sdk = {
    default: (s: unknown) => calls.push(["init", s]),
    boot: (s: unknown) => calls.push(["boot", s]),
    shutdown: () => calls.push(["shutdown"]),
  };
  const dispose = mountMessenger("test-app", async () => sdk as never);
  await Promise.resolve();
  await Promise.resolve();
  dispose();
  const again = mountMessenger("test-app", async () => sdk as never);
  await Promise.resolve();
  await Promise.resolve();
  again();
  expect(calls.map((c) => c[0])).toEqual([
    "init",
    "shutdown",
    "boot",
    "shutdown",
  ]);
  expect(Object.keys(calls[0][1] as object).sort()).toEqual(
    [
      "app_id",
      "alignment",
      "background_color",
      "action_color",
      "hide_default_launcher",
      "horizontal_padding",
      "vertical_padding",
    ].sort(),
  );
  const before = calls.length;
  const stale = mountMessenger("test-app", async () => sdk as never);
  stale();
  await Promise.resolve();
  await Promise.resolve();
  expect(calls).toHaveLength(before);
});
test("support is scoped and opposite video; leaving Company removes it", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ["/company", "/for-cleaners"]) {
      await page.goto(route);
      const chat = page.getByRole("button", {
        name: "Open chat setup placeholder",
      });
      await expect(chat).toBeVisible();
      const c = (await chat.boundingBox())!,
        v = (await page.locator(".video-widget").boundingBox())!;
      expect(v.x + v.width).toBeLessThan(c.x);
      await chat.click();
      await expect(page.getByRole("dialog")).toContainText(
        "NEXT_PUBLIC_INTERCOM_APP_ID",
      );
      await expect(page.getByRole("dialog")).toContainText("no unread count");
      await page.keyboard.press("Escape");
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/company");
  await page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Home", exact: true })
    .click();
  await expect(page).toHaveURL("/");
  await expect(page.locator(".intercom-placeholder")).toHaveCount(0);
  for (const route of [
    "/company/contact",
    "/become-a-partner",
    "/find-a-cleaner",
  ]) {
    await page.goto(route);
    await expect(page.locator(".intercom-placeholder")).toHaveCount(0);
  }
});
test("hiring tag right aligns above cleaner link on desktop and mobile; dashboard is an honest login placeholder", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    if (width === 390)
      await page.getByRole("button", { name: "Open menu" }).click();
    const nav = page.getByRole("navigation", {
        name: width === 390 ? "Mobile navigation" : "Primary navigation",
      }),
      link = nav.getByRole("link", { name: /For cleaners/ });
    const tag = link.locator(".hiring-tag"),
      a = (await link.boundingBox())!,
      b = (await tag.boundingBox())!;
    expect(Math.abs(a.x + a.width - b.x - b.width)).toBeLessThan(1);
    expect(b.y).toBeLessThan(a.y);
    await expect(tag).toHaveCSS("border-radius", "6px");
    await page
      .getByRole("button", { name: "Dashboard", exact: true })
      .filter({ visible: true })
      .click();
    await expect(page.getByRole("dialog")).toContainText(
      "Dashboard login preview",
    );
    await expect(page.getByRole("dialog")).toContainText("No password");
    await page.keyboard.press("Escape");
  }
});
test("Company actions, verified-role placeholders, final section and cleaner FAQ", async ({
  page,
}) => {
  await page.goto("/company");
  await page.getByRole("link", { name: "Talk to us", exact: true }).click();
  await expect(page).toHaveURL(/#speak-with-us$/);
  await expect(page.locator(".company-founders")).toContainText(
    "Dominion Castiel",
  );
  await expect(page.locator(".company-founders")).toContainText(
    "Head of Operations",
  );
  expect(
    await page.locator("main").evaluate((e) => e.lastElementChild?.id),
  ).toBe("speak-with-us");
  await page.goto("/for-cleaners");
  const faq = page.locator("#faq");
  for (const question of [
    "Who can apply?",
    "Do agencies qualify?",
    "Why do you need my NIN?",
    "How are jobs matched?",
    "When and how do I get paid?",
    "Do I need my own supplies?",
  ])
    await expect(
      faq.getByRole("button", { name: question, exact: true }),
    ).toBeVisible();
  await faq.getByRole("button", { name: "Why do you need my NIN?" }).click();
  await expect(faq).toContainText("does not collect NIN");
});
test("partner has three sections, honest funding details, no form, metrics or fake portrait", async ({
  page,
}) => {
  await page.goto("/become-a-partner");
  await expect(page.locator("main > section")).toHaveCount(3);
  await expect(page.locator("h1")).toContainText("people can depend on");
  await expect(page.locator("form")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Book a call", exact: true }),
  ).toHaveCount(2);
  await expect(
    page.getByRole("button", { name: "Book a call", exact: true }).first(),
  ).toBeDisabled();
  await expect(page.locator(".partner-founder-card")).toContainText(
    "Founder photo [CONFIRM]",
  );
  await expect(page.locator("main")).toContainText(
    "Fundraising amount, allocation and terms: [CONFIRM]",
  );
});
for (const width of [1440, 390])
  test(`local H264 player contract at ${width} with isolated synthetic fixture, not production footage`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.route("**/videos/*.mp4", (route) =>
      route.fulfill({
        path: resolve("tests/fixtures/player-test-h264.mp4"),
        contentType: "video/mp4",
      }),
    );
    await page.goto("/company");
    const video = page.locator('[data-video="company"] video');
    await expect
      .poll(() =>
        video.evaluate((e) => ({
          muted: (e as HTMLVideoElement).muted,
          inline: (e as HTMLVideoElement).playsInline,
          loop: (e as HTMLVideoElement).loop,
          playing: !(e as HTMLVideoElement).paused,
          ready: (e as HTMLVideoElement).readyState >= 2,
        })),
      )
      .toEqual({
        muted: true,
        inline: true,
        loop: true,
        playing: true,
        ready: true,
      });
    await page.getByRole("button", { name: "Unmute company video" }).click();
    expect(await video.evaluate((e) => (e as HTMLVideoElement).muted)).toBe(
      false,
    );
    await page.getByRole("button", { name: "Expand intro video" }).click();
    const intro = page.getByRole("dialog").locator("video");
    await expect
      .poll(() => intro.evaluate((e) => (e as HTMLVideoElement).readyState))
      .toBeGreaterThan(1);
    expect(await intro.evaluate((e) => (e as HTMLVideoElement).muted)).toBe(
      true,
    );
    await page.keyboard.press("Escape");
    await page.goto("/for-cleaners");
    const expectations = page.locator('[data-video="expectations"] video');
    await expectations.scrollIntoViewIfNeeded();
    await expect
      .poll(() => expectations.evaluate((e) => !(e as HTMLVideoElement).paused))
      .toBe(true);
    expect(
      await expectations.evaluate((e) => (e as HTMLVideoElement).muted),
    ).toBe(true);
  });
test("absent real files report exact paths rather than inert controls", async ({
  page,
}) => {
  await page.goto("/company");
  await expect(page.locator('[data-video="company"]')).toContainText(
    "public/videos/company.mp4",
  );
  await page.getByRole("button", { name: "Expand intro video" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "public/videos/intro.mp4",
  );
  await page.keyboard.press("Escape");
  await page.goto("/for-cleaners");
  await expect(page.locator('[data-video="expectations"]')).toContainText(
    "public/videos/expectations.mp4",
  );
});
