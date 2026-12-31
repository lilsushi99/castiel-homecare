import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.setTimeout(60000);

async function ready(page: Page) {
  await page.goto("/company");
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".footer-glass-window").scrollIntoViewIfNeeded();
  await expect(page.locator(".footer-glass-window")).toHaveAttribute(
    "data-mask-ready",
    "true",
  );
}
async function sample(page: Page, x = 0.4, y = 0.5) {
  return page.locator("footer canvas").evaluate(
    (element, point) => {
      const canvas = element as HTMLCanvasElement;
      return canvas
        .getContext("2d")!
        .getImageData(
          Math.floor(canvas.width * point.x),
          Math.floor(canvas.height * point.y),
          1,
          1,
        ).data[3];
    },
    { x, y },
  );
}
async function wipe(page: Page, y = 0.5) {
  const box = (await page.locator(".footer-glass-window").boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * y);
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * y, {
    steps: 20,
  });
  await page.mouse.move(0, 0);
}

test("native mouse wiping clears a continuous feathered trail, preserves distant frost, and restores only after inactivity", async ({
  page,
}) => {
  await ready(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".site-footer")).toHaveAttribute(
    "data-footer-motion",
    "running",
  );
  expect(await sample(page)).toBe(255);
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  await wipe(page);
  await page.clock.runFor(100);
  await expect.poll(() => sample(page)).toBeLessThan(10);
  expect(await sample(page, 0.8)).toBe(255);
  const feather = await sample(
    page,
    0.4,
    0.5 +
      65 / (await page.locator(".footer-glass-window").boundingBox())!.height,
  );
  expect(feather).toBeGreaterThan(10);
  expect(feather).toBeLessThan(255);
  const mask = await page
    .locator(".footer-frost")
    .evaluate((e) => (e as HTMLElement).style.maskImage);
  expect(mask).toContain("data:image/png");
  await page.clock.runFor(1100);
  expect(await sample(page)).toBeLessThan(10);
  // The next stroke defers refrosting everywhere, including the first path.
  await wipe(page, 0.7);
  await page.clock.runFor(1400);
  expect(await sample(page)).toBeLessThan(10);
  await page.clock.fastForward(1000);
  await page.clock.fastForward(400);
  expect(await sample(page)).toBeGreaterThan(20);
  expect(await sample(page)).toBeLessThan(250);
  await page.clock.fastForward(4500);
  expect(await sample(page)).toBeGreaterThan(250);
});

test("keyboard reveal/frost works, keeps focus, and paused colours do not erase existing strokes", async ({
  page,
}) => {
  await ready(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await wipe(page);
  await page
    .getByRole("button", { name: "Pause colours", exact: true })
    .click();
  await expect(page.locator(".site-footer")).toHaveAttribute(
    "data-footer-motion",
    "paused",
  );
  expect(await sample(page)).toBeLessThan(10);
  await expect(page.locator(".footer-mesh > div").first()).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await page
    .getByRole("button", { name: "Resume colours", exact: true })
    .click();
  await expect(page.locator(".site-footer")).toHaveAttribute(
    "data-footer-motion",
    "running",
  );
  const reveal = page.getByRole("button", {
    name: "Reveal wordmark",
    exact: true,
  });
  await reveal.focus();
  await page.keyboard.press("Enter");
  const frost = page.getByRole("button", {
    name: "Frost wordmark",
    exact: true,
  });
  await expect(frost).toBeFocused();
  await expect(frost).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".footer-frost")).toHaveCSS("opacity", "0");
  await page.keyboard.press("Space");
  await expect(reveal).toBeFocused();
  await expect(page.locator(".footer-frost")).toHaveCSS("opacity", "1");
  expect(await sample(page)).toBe(255);
  await page.evaluate(() => scrollTo(0, 0));
  await expect(page.locator(".site-footer")).toHaveAttribute(
    "data-footer-motion",
    "paused",
  );
});

test("reduced motion is static, pointer cleaning still works and the user controls restoration", async ({
  page,
}) => {
  await ready(page);
  await expect(page.locator(".footer-mesh > div").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(
    page.getByRole("button", { name: "Pause colours", exact: true }),
  ).toBeHidden();
  await wipe(page);
  expect(await sample(page)).toBeLessThan(10);
  await page.waitForTimeout(6700);
  expect(await sample(page)).toBeLessThan(10);
  await page
    .getByRole("button", { name: "Reveal wordmark", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Frost wordmark", exact: true })
    .click();
  expect(await sample(page)).toBe(255);
});

test("real touch swipes clean horizontally while vertical drags scroll the page instead of being trapped", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await ready(page);
  const cdp = await context.newCDPSession(page);
  const box = (await page.locator(".footer-glass-window").boundingBox())!;
  await expect(page.locator(".footer-glass-window")).toHaveCSS(
    "touch-action",
    "pan-y pinch-zoom",
  );
  const y = box.y + box.height * 0.5;
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: box.x + box.width * 0.15, y }],
  });
  for (let step = 1; step <= 12; step++)
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: box.x + box.width * (0.15 + (0.5 * step) / 12), y }],
    });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect.poll(() => sample(page)).toBeLessThan(30);
  const before = await page.evaluate(() => scrollY);
  // Downward finger movement scrolls back UP, even near the page bottom.
  const start = Math.min(680, box.y + box.height * 0.25);
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: 195, y: start }],
  });
  for (let step = 1; step <= 8; step++)
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: 195, y: start + step * 16 }],
    });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect
    .poll(() => page.evaluate(() => scrollY))
    .toBeLessThan(before - 40);
  expect(
    await page
      .locator("footer canvas")
      .evaluate((e) => (e as HTMLCanvasElement).width),
  ).toBeLessThanOrEqual(720);
  await context.close();
});

test("all link destinations exist; unpublished policy and unconfirmed socials are not fake links; HTML is readable without JS", async ({
  page,
  request,
  browser,
}) => {
  await ready(page);
  const footer = page.getByRole("contentinfo");
  const expected = [
    ["Find a cleaner", "/find-a-cleaner"],
    ["For cleaners", "/for-cleaners"],
    ["Services", "/#services"],
    ["Our story", "/company#about"],
    ["Become a partner", "/company#partner"],
    ["Contact", "/company/contact"],
    ["Privacy policy", "/privacy"],
    ["Terms of service", "/terms"],
  ];
  for (const [name, href] of expected) {
    await expect(
      footer.getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", href);
    const [route, hash] = href.split("#");
    const response = await request.get(route);
    expect(response.status()).toBe(200);
    if (hash) expect(await response.text()).toContain(`id="${hash}"`);
  }
  await expect(
    footer.getByRole("link", { name: "Cookie policy", exact: true }),
  ).toHaveCount(0);
  await expect(footer.locator(".footer-unpublished")).toContainText(
    "Not published yet",
  );
  await expect(footer.locator('a[href^="https:"]')).toHaveCount(0);
  await expect(footer).toContainText(
    `© ${new Date().getFullYear()} Castiel. All rights reserved.`,
  );
  const context = await browser.newContext({ javaScriptEnabled: false });
  const nojs = await context.newPage();
  await nojs.goto("/company");
  await expect(
    nojs
      .getByRole("contentinfo")
      .getByRole("link", { name: "Find a cleaner", exact: true }),
  ).toBeVisible();
  await expect(nojs.locator(".castiel-footer-wordmark")).toHaveText("CASTIEL");
  await context.close();
});

test("responsive footer and all shared pages have no overflow, readable almost full-width type and accessible controls", async ({
  page,
}) => {
  for (const width of [1440, 834, 600, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    await ready(page);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    const bounds = await page
      .locator(".castiel-footer-wordmark")
      .evaluate((e) => {
        const r = document.createRange();
        r.selectNodeContents(e);
        const text = r.getBoundingClientRect(),
          parent = e.getBoundingClientRect();
        return {
          ratio: text.width / parent.width,
          left: text.left,
          right: text.right,
          parentLeft: parent.left,
          parentRight: parent.right,
        };
      });
    expect(bounds.ratio).toBeGreaterThan(0.89);
    expect(bounds.left).toBeGreaterThanOrEqual(bounds.parentLeft);
    expect(bounds.right).toBeLessThanOrEqual(bounds.parentRight);
    const results = await new AxeBuilder({ page })
      .include(".site-footer")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
    const height = await page
      .getByRole("button", { name: "Reveal wordmark", exact: true })
      .evaluate((e) => e.getBoundingClientRect().height);
    expect(height).toBeGreaterThanOrEqual(44);
  }
});

test("resizing retains marks and component navigation tears down observers/frames without runtime errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await ready(page);
  await wipe(page);
  expect(await sample(page)).toBeLessThan(10);
  await page.setViewportSize({ width: 834, height: 1000 });
  await expect.poll(() => sample(page)).toBeLessThan(30);
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "For cleaners", exact: true })
    .click();
  await expect(page).toHaveURL(/\/for-cleaners$/);
  await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
  await expect(page.locator('[data-mask-ready="true"]')).toHaveCount(1);
  await page
    .getByRole("button", { name: "Reveal wordmark", exact: true })
    .click();
  await expect(page.locator(".footer-frost")).toHaveCSS("opacity", "0");
  expect(errors).toEqual([]);
});
