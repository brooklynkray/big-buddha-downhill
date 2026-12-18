// Headless screenshot helper: node tools/shot.mjs <url> <out.png> [waitMs]
import { chromium } from 'playwright-core';
const [url, out, wait = '3000'] = process.argv.slice(2);
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
await page.goto(url);
await page.waitForTimeout(Number(wait));
await page.screenshot({ path: out });
const info = await page.evaluate(() => ({ renderer: window.__renderer, state: window.__state ?? null }));
console.log(JSON.stringify(info));
if (logs.length) console.log(logs.slice(-15).join('\n'));
await browser.close();
