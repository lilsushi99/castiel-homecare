import { chromium } from '@playwright/test';
import { browserOptions } from '../tests/browser';
import AxeBuilder from '@axe-core/playwright';
import { writeFileSync } from 'node:fs';

const browser = await chromium.launch(await browserOptions());
const base = process.env.CAPTURE_URL ?? 'http://localhost:3000';
const report: Record<string, unknown> = {};
for (const path of ['/', '/find-a-cleaner']) {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(`${base}${path}`);
    await page.waitForFunction(() => Object.keys(document.querySelector('h1') ?? {}).some(key => key.startsWith('__reactFiber$')));
    if (path === '/find-a-cleaner') await page.getByLabel('Street and area', { exact: true }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    report[`${path}-${width}`] = result.violations.map(violation => ({ id: violation.id, impact: violation.impact, targets: violation.nodes.map(node => node.target) }));
    await context.close();
  }
}
await browser.close();
writeFileSync('docs/design/migration-part-1/accessibility.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
