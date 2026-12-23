// What is the graphics card being asked to draw? node tools/weigh.mjs <query>
import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env: { ...process.env, VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' } }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?${process.argv[2] ?? 'shot&s=60'}`); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 }); await p.waitForTimeout(1500);
console.log(JSON.stringify(await p.evaluate(() => window.__renderInfo())));
for (const l of await p.evaluate(() => { const o = []; let calls = 0; window.__game.scene.traverseVisible((m) => { if (!m.isMesh) return; calls++; const g = m.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3 * (m.isInstancedMesh ? m.count : 1); let q = m, path = ''; while (q && path.length < 60) { path = `${q.name || q.type.slice(0, 4)}/${path}`; q = q.parent; } o.push([Math.round(n), m.isInstancedMesh ? m.count : 1, m.castShadow ? 'shadow' : '', path, m.material.type ?? '']); }); return [[calls], ...o.sort((a, b) => b[0] - a[0]).slice(0, 26)]; })) console.log(l.join('  '));
await b.close();
