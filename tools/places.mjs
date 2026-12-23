// Screenshot real OSM places by name: node tools/places.mjs "Chalong Bay viewpoint" "Greek Kitchen" ...
import { chromium } from 'playwright-core';
const want = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const logs = []; p.on('console', (m) => logs.push(m.text())); p.on('pageerror', (e) => logs.push('ERR ' + e.message));
await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot=1`); await p.waitForTimeout(9000);
const places = await p.evaluate(() => window.__places);
console.log(logs.filter((l) => /real places|ERR/.test(l)).join('\n'));
console.log(places.map((q) => `${q.s} ${q.cat} ${q.name}`).join('\n'));
const route = await p.evaluate(() => window.__game.route.points ? null : null);
for (const name of want) {
  const q = places.find((x) => x.name.toLowerCase().includes(name.toLowerCase()) || x.cat === name);
  if (!q) { console.log('missing', name); continue; }
  // camera on the road 22 m uphill, looking at the place
  const cam = await p.evaluate(({ q }) => { const r = window.__game.route; const a = r.pointAt(Math.max(0, q.s - 22)); return [a.x, a.y + 3.5, a.z, q.x, q.y + 2, q.z]; }, { q });
  await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?shot=1&cam=${cam.map((v) => v.toFixed(1)).join(',')}`); await p.waitForTimeout(9000);
  const f = `shots/place_${name.replace(/\W+/g, '_')}.png`; await p.screenshot({ path: f }); console.log('shot', f);
}
await b.close();
