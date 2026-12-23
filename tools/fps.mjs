// Measure frame rate while the autopilot-free game renders at a route position: node tools/fps.mjs [s]
import { chromium } from 'playwright-core';
const s = process.argv[2] ?? '3100';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const t0 = Date.now();
await page.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot=1&s=${s}`);
await page.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 });
const load = Date.now() - t0;
const fps = await page.evaluate(() => new Promise((res) => { let n = 0; const t = performance.now(); const f = () => { n++; if (performance.now() - t < 3000) requestAnimationFrame(f); else res(n / 3); }; requestAnimationFrame(f); }));
const info = await page.evaluate(() => window.__renderInfo?.() ?? null);
console.log(JSON.stringify({ s, loadMs: load, fps: Math.round(fps), info }));
await browser.close();
