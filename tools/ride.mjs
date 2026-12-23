// Headless full-route autopilot runs: node tools/ride.mjs
// 1) solo on the road, 2) solo taking shortcuts, 3) against the pack (ONLY=solo or ONLY=rivals to run part of it).
import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('pageerror', e.message));
page.on('console', (m) => { if (/shortcuts|error/i.test(m.text())) console.log('console:', m.text()); });
await page.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot=1`);
await page.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 });
console.log('state', JSON.stringify(await page.evaluate(() => window.__state)));
const only = process.env.ONLY; for (const [label, rivals, cuts] of [['solo road', false, false], ['solo shortcuts', false, true], ['vs rivals', true, false]]) {
  if (only && !label.includes(only)) continue;
  console.log(label, JSON.stringify(await page.evaluate(([r, c]) => window.__game.autoride(900, r, c), [rivals, cuts])));
}
await browser.close();
