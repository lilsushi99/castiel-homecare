import { readFileSync, writeFileSync } from 'node:fs';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const base = 'docs/design/migration-part-1';
const report: Record<string, unknown> = {};
for (const page of ['home', 'find-a-cleaner']) {
  for (const width of [1440, 390]) {
    const name = `${page}-${width}`;
    const before = PNG.sync.read(readFileSync(`${base}/before/${name}.png`));
    const after = PNG.sync.read(readFileSync(`${base}/after/${name}.png`));
    if (before.width !== after.width || before.height !== after.height) {
      throw new Error(`${name}: screenshot dimensions changed from ${before.width}×${before.height} to ${after.width}×${after.height}`);
    }
    const diff = new PNG({ width: before.width, height: before.height });
    const pixels = pixelmatch(before.data, after.data, diff.data, before.width, before.height, { threshold: .1, includeAA: false, diffMask: true });
    report[name] = { width: before.width, height: before.height, changedPixels: pixels, changedPercent: Number((100 * pixels / (before.width * before.height)).toFixed(4)), threshold: .1 };
    writeFileSync(`${base}/${name}-diff.png`, PNG.sync.write(diff));
  }
}
writeFileSync(`${base}/comparison.json`, JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
