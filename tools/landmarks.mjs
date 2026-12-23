// Screenshot every landmark camera: node tools/landmarks.mjs [filter]
import { chromium } from 'playwright-core';
const filter = process.argv[2] ?? '';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env: { ...process.env, VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' } });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot=1`);
await page.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 });
const list = await page.evaluate(() => window.__landmarks);
const [part, parts] = (process.env.PART ?? '0/1').split('/').map(Number); // PART=0/2 and PART=1/2 share the work between two runs
for (const l of list) {
  if (l.i % parts !== part || l.i < Number(process.env.FROM ?? 0)) continue;
  if (filter && !`${l.kind} ${l.name}`.toLowerCase().includes(filter.toLowerCase())) continue;
  await page.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot=1&view=${l.i}`);
  await page.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 });
  await page.waitForTimeout(1500);
  const f = `shots/lm_${String(l.i).padStart(2, '0')}_${l.kind}.png`;
  await page.screenshot({ path: f });
  console.log(f, l.name, l.s);
}
await browser.close();
