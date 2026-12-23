// Several screenshots from one page load per time of day: node tools/shots.mjs <out dir> <time> <query> [<query> ...]
import { chromium } from 'playwright-core';
const [out, time, ...qs] = process.argv.slice(2); const port = process.env.PORT ?? 5188;
const env = { ...process.env, ...(process.env.GPU === 'nvidia' ? {} : { VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' }) };
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env });
for (const q of qs) {
  const page = await browser.newPage({ viewport: { width: Number(process.env.W ?? 1280), height: Number(process.env.H ?? 720) } }); const logs = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(m.text().slice(0, 1500)); }); page.on('pageerror', (e) => logs.push('PAGE ' + e.message + e.stack?.slice(0, 400)));
  const t0 = Date.now(); await page.goto(`http://localhost:${port}/?time=${time}&${q}`); await page.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 }).catch(() => {});
  const t1 = Date.now(); await page.waitForTimeout(Number(process.env.WAIT ?? 1800)); await page.screenshot({ path: `${out}/${time}-${q.replace(/[^a-z0-9]+/gi, '_')}.png` });
  console.log(q, 'load', t1 - t0, JSON.stringify(await page.evaluate(() => window.__renderInfo?.()).catch(() => null))); if (logs.length) console.log([...new Set(logs)].slice(0, 6).join('\n'));
  await page.close();
}
await browser.close();
