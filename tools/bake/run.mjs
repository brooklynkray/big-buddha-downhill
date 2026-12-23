// Headless runner for the bake pages: node tools/bake/run.mjs <models dir> <page url path> <out.png>
import { chromium } from 'playwright-core';
import { readFile, writeFile } from 'node:fs/promises';
import { join, normalize } from 'node:path';
const [dir, path, out] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env: { ...process.env, VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' } });
const page = await browser.newPage({ viewport: { width: 1800, height: 1200 } });
page.on('console', (m) => { if (!/vite/.test(m.text())) console.log(m.text().slice(0, 400)); }); page.on('pageerror', async (e) => { console.log('ERR', e.message, e.stack?.slice(0, 500)); await browser.close(); process.exit(1); });
await page.route('**/src-models/**', async (r) => { const p = normalize(decodeURIComponent(new URL(r.request().url()).pathname.replace('/src-models/', ''))); if (p.startsWith('..')) return r.abort(); try { await r.fulfill({ body: await readFile(join(dir, p)) }); } catch { await r.fulfill({ status: 404, body: '' }); } });
await page.goto(`http://localhost:5188/${path}`);
await page.waitForFunction(() => window.__done, null, { timeout: 50000 });
console.log(JSON.stringify(await page.evaluate(() => window.__done)));
const files = await page.evaluate(() => window.__files ?? null);
if (files) for (const [n, d] of Object.entries(files)) await writeFile(join(out, n), Buffer.from(d.split(',')[1] ?? d, 'base64'));
else await (await page.$('canvas')).screenshot({ path: out });
await browser.close();
