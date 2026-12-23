// Where do the milliseconds go? Uncapped frames with parts switched off: node tools/cost.mjs <route metres> [q]
import { chromium } from 'playwright-core';
const env = { ...process.env, ...(process.env.GPU === 'intel' ? { VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' } : {}) };
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-gpu-vsync', '--disable-frame-rate-limit'], env }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot&s=${process.argv[2] ?? 1700}&pack=${process.env.PACK ?? 15}&q=${process.argv[3] ?? 'high'}`); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 }); await p.waitForTimeout(1500);
console.log(process.env.GPU ?? 'nvidia', process.argv[2], process.argv[3] ?? 'high', JSON.stringify(await p.evaluate(async () => {
  const ms = () => new Promise((ok) => { let n = 0; const t = performance.now(), f = () => { n++; const d = performance.now() - t; d < 1500 ? requestAnimationFrame(f) : ok(+(d / n).toFixed(1)); }; requestAnimationFrame(f); }), o = {}, sc = window.__scene; o.all = await ms();
  let sun; sc.traverse((m) => { if (m.isDirectionalLight) sun = m; }); sun.castShadow = false; await ms(); o.noShadow = await ms(); sun.castShadow = true; await ms();
  const veg = sc.children.filter((c) => c.isGroup && c.children.some((m) => m.isInstancedMesh && m.material.alphaTest)); veg.forEach((v) => { v.visible = false; }); o.noPlants = await ms(); veg.forEach((v) => { v.visible = true; });
  const cv = document.querySelector('canvas'); o.size = `${cv.width}x${cv.height}`; return o;
}))); await b.close();
