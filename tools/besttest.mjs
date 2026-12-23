// "Find my best level" on each kind of device: node tools/besttest.mjs <out folder>
import { chromium } from 'playwright-core';
const out = process.argv[2], only = process.argv[3];
await Promise.all([['pc-card', 'nvidia', { viewport: { width: 1920, height: 1080 } }], ['phone', 'intel', { hasTouch: true, isMobile: true, deviceScaleFactor: 3, viewport: { width: 844, height: 390 } }]].filter((x) => !only || x[0] === only).map(run)); if (!only || only === 'pc-built-in') await run(['pc-built-in', 'intel', { viewport: { width: 1920, height: 1080 } }]);
async function run([name, icd, o]) {
  const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env: { ...process.env, ...(icd === 'nvidia' ? { __NV_PRIME_RENDER_OFFLOAD: '1' } : {}), VK_ICD_FILENAMES: `/usr/share/vulkan/icd.d/${icd}_icd.json` } }), p = await (await b.newContext(o)).newPage();
  p.on('console', (m) => { if (/graphics test|error/i.test(m.text())) console.log(name, m.text().slice(0, 200)); }); p.on('pageerror', (e) => console.log(name, 'PAGE', e.message));
  await p.goto(`http://localhost:${process.env.PORT ?? 5173}/`); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 40000 }); await p.waitForTimeout(400);
  await p.locator('.ov-item', { hasText: 'Graphics' }).click(); await p.screenshot({ path: `${out}/${name}-1.png` }); await p.locator('.ov-item', { hasText: 'Find my best' }).click();
  await p.waitForFunction(() => /Tested/.test(document.getElementById('gfx-note')?.textContent ?? ''), null, { timeout: 50000 }); await p.waitForTimeout(700); await p.screenshot({ path: `${out}/${name}-2.png` });
  console.log(name, await p.evaluate(() => `${localStorage.getItem('bbd-detail')} | ${document.getElementById('gfx-note').textContent.slice(0, 80)}`)); await b.close();
}
