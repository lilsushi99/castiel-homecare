import { chromium } from '@playwright/test';
import { browserOptions } from '../tests/browser';
import { mkdirSync, writeFileSync } from 'node:fs';

// Capture the same hydrated state in Vite and Next without changing the site.
const phase = process.env.CAPTURE_PHASE ?? 'before';
const baseURL = process.env.CAPTURE_URL ?? 'http://localhost:3000';
const output = `docs/design/migration-part-1/${phase}`;
mkdirSync(output, { recursive: true });
const browser = await chromium.launch(await browserOptions());
const report: Record<string, unknown> = {};
for (const [name, route] of [['home', '/'], ['find-a-cleaner', '/find-a-cleaner']]) {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 1000 }, deviceScaleFactor: 1, reducedMotion: 'reduce', locale: 'en-NG', timezoneId: 'Africa/Lagos' });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${baseURL}${route}`);
    await page.locator('h1').waitFor();
    await page.waitForFunction(() => Object.keys(document.querySelector('h1') ?? {}).some(key => key.startsWith('__reactFiber$')));
    if (name === 'find-a-cleaner') await page.getByLabel('Street and area', { exact: true }).waitFor();
    else await page.getByRole('complementary', { name: 'Intro video preview' }).getByText('And learn more', { exact: true }).waitFor();
    // Load lazy images and shader illustrations at both viewport widths.
    for (let y = 0; y < await page.evaluate(() => document.documentElement.scrollHeight); y += 600) {
      await page.evaluate(y => window.scrollTo(0, y), y);
      await page.evaluate(() => new Promise(requestAnimationFrame));
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    if (name === 'find-a-cleaner') {
      await page.getByLabel('Street and area', { exact: true }).waitFor();
      await page.waitForFunction(() => document.querySelectorAll('.process-gradient canvas').length === 5);
    }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every(image => image.complete));
    await page.clock.install({ time: new Date('2026-12-31T09:00:00Z') });
    await page.clock.pauseAt(new Date('2026-12-31T09:00:01Z'));
    const dimensions = await page.evaluate(() => ({ width: innerWidth, documentWidth: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight }));
    report[`${name}-${width}`] = { ...dimensions, errors, title: await page.title(), h1: await page.locator('h1').innerText() };
    await page.screenshot({ path: `${output}/${name}-${width}.png`, fullPage: true, animations: 'disabled' });
    await context.close();
  }
}
await browser.close();
writeFileSync(`${output}/checks.json`, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
