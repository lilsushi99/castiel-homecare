import { test, expect } from '@playwright/test';

const pages = [
  { path: '/', title: 'Castiel — Let us handle the cleaning', heading: /Let us handle/, copy: 'Home cleaning arranged in minutes' },
  { path: '/find-a-cleaner', title: 'Find a cleaner — Castiel', heading: 'Find a cleaner', copy: 'Answer a few quick questions' },
];

for (const route of pages) {
  test(`${route.path} serves readable HTML, metadata, fonts and Next images without JavaScript`, async ({ browser, request }) => {
    const response = await request.get(route.path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(route.copy);
    expect(html).not.toContain('/src/main.tsx');
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL });
    const page = await context.newPage();
    await page.goto(route.path);
    await expect(page).toHaveTitle(route.title);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.heading);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
    expect(new URL((await page.locator('link[rel="canonical"]').getAttribute('href'))!).pathname).toBe(route.path);
    expect(await page.locator('html').getAttribute('class')).toContain('__variable_');
    expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toContain('outfit');
    expect(await page.locator('img[data-nimg]').count()).toBeGreaterThan(0);
    await context.close();
  });

  test(`${route.path} hydrates without browser errors at desktop and mobile widths`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      // The pre-existing optional intro video is deliberately absent; its labelled
      // placeholder is preserved in Part 1. Do not hide any other browser errors.
      if (message.type() === 'error' && !/\/videos\/intro\.(mp4|vtt)$/.test(message.location().url)) errors.push(message.text());
    });
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(route.path);
      await page.waitForFunction(() => Object.keys(document.querySelector('h1') ?? {}).some(key => key.startsWith('__reactFiber$')));
      if (route.path === '/find-a-cleaner') await expect(page.getByLabel('Street and area', { exact: true })).toBeVisible();
      else {
        await expect(page.getByRole('complementary', { name: 'Intro video preview' }).getByText('And learn more', { exact: true })).toBeVisible();
        await page.getByRole('tab', { name: 'Recent activities', exact: true }).click();
        await expect(page.getByRole('tab', { name: 'Recent activities', exact: true })).toHaveAttribute('aria-selected', 'true');
        await page.getByRole('tab', { name: 'How it works', exact: true }).click();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    expect(errors).toEqual([]);
  });
}

test('robots and sitemap expose only the two implemented pages; unknown pages return 404', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain('/find-a-cleaner</loc>');
  expect((await sitemap.text()).match(/<loc>/g)).toHaveLength(2);
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('Sitemap:');
  expect(await robots.text()).toContain('Allow: /');
  expect((await request.get('/not-a-real-page')).status()).toBe(404);
});

test('restores an existing browser draft after hydration without overwriting it', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.addInitScript(() => {
    localStorage.setItem('castiel.booking.v1', JSON.stringify({ savedAt: Date.now(), answers: { address: '12 Allen Avenue, Ikeja', home: 'Flat', bedrooms: '2' } }));
  });
  await page.goto('/find-a-cleaner');
  await expect(page.getByRole('button', { name: 'One-time cleaning', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /Edit location:/ })).toContainText('12 Allen Avenue');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('castiel.booking.v1') || '{}'));
  expect(stored.answers.address).toBe('12 Allen Avenue, Ikeja');
  expect(errors).toEqual([]);
});
