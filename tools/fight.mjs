// Pictures and numbers from a scrap: node tools/fight.mjs <out> [time] [s]
// Puts two rivals beside you, throws a punch and a kick, and photographs each stage. Also measures wheels against the road.
import { chromium } from 'playwright-core';
const [out, time = 'day', s = '2300'] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }); page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto(`http://localhost:${process.env.PORT ?? 5173}/?s=${s}&time=${time}${process.env.Q ? `&q=${process.env.Q}` : ''}`);
await page.waitForFunction(() => window.__state?.ready, null, { timeout: 90000 }); await page.waitForTimeout(1200);
for (const [name, a] of Object.entries({ punchwind: ['punch', 1, 0.2], punch: ['punch', 1, 0.45], kick: ['kick', -1, 0.45], fall1: ['fall', 1, 0.1], fall2: ['fall', 1, 0.3], fall3: ['fall', 1, 0.6], fall4: ['fall', 1, 0.8], fist: ['fist', 1, 0] })) {
  await page.evaluate((x) => window.__game.scrap(...x), a); await page.waitForTimeout(250); await page.screenshot({ path: `${out}/f-${name}.png` });
}
console.log('wheels', JSON.stringify(await page.evaluate(() => window.__game.wheels())));
console.log('verge', JSON.stringify(await page.evaluate(() => window.__game.wheels(undefined, [-9, 9]))));
await browser.close();
