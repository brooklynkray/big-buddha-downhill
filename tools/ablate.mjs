// What does each setting cost on this graphics card? Frame time at 1920x1080 with settings changed one at a time:
// node tools/ablate.mjs <level> <metres> "over:1" "density:1,plants:1" ...   (GPU=nvidia|intel, SAFE when the card is nearly full)
import { chromium } from 'playwright-core';
const [level = 'ultra', s = '1700', ...sets] = process.argv.slice(2), nv = process.env.GPU !== 'intel';
const env = { ...process.env, ...(nv ? { __NV_PRIME_RENDER_OFFLOAD: '1', VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/nvidia_icd.json' } : { VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' }) };
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-gpu-vsync', '--disable-frame-rate-limit'], env });
for (const set of ['', ...sets]) { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('console', (m) => { if (/error/i.test(m.text())) console.log('CONSOLE', m.text().slice(0, 400)); }); p.on('pageerror', (e) => { console.log('PAGE', e.message); process.exit(1); });
  await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot&s=${s}&q=${level}&set=${set}`); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 40000 }); await p.waitForTimeout(700);
  console.log(level, (set || 'as it is').padEnd(26), JSON.stringify(await p.evaluate(async () => { const run = (ms) => new Promise((ok) => { let n = 0; const t = performance.now(), f = () => { n++; const d = performance.now() - t; d < ms ? requestAnimationFrame(f) : ok(+(d / n).toFixed(1)); }; requestAnimationFrame(f); }); await run(500); const ms = await run(1500), c = document.querySelector('canvas'); return { ms, size: `${c.width}x${c.height}`, ...window.__renderInfo() }; }))); await p.close(); }
await b.close();
