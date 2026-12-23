// Screenshot every landmark camera: node tools/landmarks.mjs [filter]
import { chromium } from 'playwright-core';
const filter = process.argv[2] ?? '';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot=1`);
await page.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 });
const list = await page.evaluate(() => window.__landmarks);
for (const l of list) {
  if (filter && !`${l.kind} ${l.name}`.toLowerCase().includes(filter.toLowerCase())) continue;
  await page.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot=1&view=${l.i}`);
  await page.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  const f = `shots/lm_${String(l.i).padStart(2, '0')}_${l.kind}.png`;
  await page.screenshot({ path: f });
  console.log(f, l.name, l.s);
}
await browser.close();
