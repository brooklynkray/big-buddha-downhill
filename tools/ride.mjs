// Headless full-route autopilot run: node tools/ride.mjs
import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto('http://localhost:5173/?shot=1');
await page.waitForFunction(() => window.__state?.ready, null, { timeout: 30000 });
console.log(JSON.stringify(await page.evaluate(() => window.__game.autoride(900))));
await browser.close();
