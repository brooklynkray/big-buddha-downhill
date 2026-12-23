// Rides the hill in real time and reports how smooth it was: node tools/smooth.mjs phone|ipad|pc [detail] [from metres] [extra query]
// Phones are pretended: small touch screen and a processor slowed 4 times (SLOW=n). GPU=nvidia for the big card, otherwise the Intel chip.
import { chromium } from 'playwright-core';
const [kind = 'phone', detail = '', from = '1500', extra = ''] = process.argv.slice(2), touch = kind !== 'pc';
const env = { ...process.env, ...(process.env.GPU === 'nvidia' ? { __NV_PRIME_RENDER_OFFLOAD: '1', VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/nvidia_icd.json' } : { VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' }) };
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env });
const ctx = await b.newContext({ phone: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3 }, ipad: { viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 }, pc: { viewport: { width: 1920, height: 1080 } } }[kind] ? { ...{ phone: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3 }, ipad: { viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 }, pc: { viewport: { width: 1920, height: 1080 } } }[kind], hasTouch: touch, isMobile: touch } : {});
const p = await ctx.newPage(); p.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); }); p.on('pageerror', (e) => { console.log('PAGE', e.message); process.exit(1); });
await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?auto&nointro&s=${from}${detail ? `&q=${detail}` : ''}${extra}`); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 90000 });
const slow = Number(process.env.SLOW ?? (touch ? 4 : 1)); if (slow > 1) await (await ctx.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: slow });
await p.waitForTimeout(5000); await p.evaluate(() => { window.__game.frames.length = 0; }); await p.waitForTimeout(Number(process.env.SECS ?? 20) * 1000);
console.log(kind, detail || 'default', 'from', from, JSON.stringify(await p.evaluate(() => {
  const f = window.__game.frames, d = f.slice(1).map((x, i) => x[0] - f[i][0]).sort((a, b) => a - b), j = f.map((x) => x[1]).sort((a, b) => a - b), q = (a, u) => +a[Math.floor((a.length - 1) * u)].toFixed(1), cv = document.querySelector('canvas');
  const sec = (f.at(-1)[0] - f[0][0]) / 1000; return { fps: +(f.length / sec).toFixed(1), frame: { mid: q(d, 0.5), p95: q(d, 0.95), p99: q(d, 0.99), worst: q(d, 1) }, hitchesPerMin: Math.round(d.filter((x) => x > 50).length / sec * 60), work: { mid: q(j, 0.5), p95: q(j, 0.95), worst: q(j, 1) }, ktris: Math.round(f.reduce((a, x) => a + x[2], 0) / f.length / 1000), size: `${cv.width}x${cv.height}`, sharp: +window.__game.sharp().toFixed(2), ease: +window.__game.detail.ease.toFixed(2), s: Math.round(window.__game.player.s) };
}))); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT }); await b.close();
