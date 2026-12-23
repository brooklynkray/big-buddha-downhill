// Ride over the finish line with the real controls and photograph the results: node tools/finish.mjs <out dir>
import { chromium } from 'playwright-core';
const out = process.argv[2], b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env: { ...process.env, VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' } }), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', (e) => console.log('PAGE', e.message)); await p.route(/supabase/, (r) => r.abort()); // never send a test time to the real leaderboard
await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?nointro`); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 }); await p.waitForTimeout(1200); await p.keyboard.press('Enter'); await p.waitForTimeout(4200);
await p.evaluate(() => { const g = window.__game, r = g.route, s = r.length - 90, q = r.pointAt(s), t = r.tangentAt(s), k = g.player; k.place(q, Math.atan2(t.x, t.z)); g.ground.reset(); g.ground.onRoad(q.x, q.z); k.s = s; q.y = g.ground.height(q.x, q.z); k.pos.copy(q); k.vel.set(t.x * 14, 0, t.z * 14); });
await p.keyboard.down('KeyW'); await p.waitForTimeout(3000); await p.screenshot({ path: `${out}/fin-1.png` }); await p.waitForTimeout(6500); await p.screenshot({ path: `${out}/fin-2.png` }); console.log('phase', await p.evaluate(() => window.__game.phase()));
await p.keyboard.up('KeyW'); await p.keyboard.press('Escape'); await b.close();
