// Which functions cost the most on a pretend phone: node tools/profile.mjs [detail] [from]
import { chromium } from 'playwright-core';
const [detail = '', from = '1500'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env: { ...process.env, VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' } });
const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true }), p = await ctx.newPage();
await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?auto&nointro&s=${from}${detail ? `&q=${detail}` : ''}`); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 90000 });
const c = await ctx.newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 }); await p.waitForTimeout(4000); await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 400 });
const n0 = await p.evaluate(() => window.__game.frames.length); await c.send('Profiler.start'); await p.waitForTimeout(8000); const { profile } = await c.send('Profiler.stop'); const n = (await p.evaluate(() => window.__game.frames.length)) - n0;
const by = new Map(profile.nodes.map((x) => [x.id, x])), self = new Map(), par = new Map(); for (const x of profile.nodes) for (const k of x.children ?? []) par.set(k, x.id);
const tot = new Map(), name = (x) => `${x.callFrame.functionName || '(anon)'} ${x.callFrame.url.split('/').pop().split('?')[0]}:${x.callFrame.lineNumber + 1}`;
profile.samples.forEach((id, i) => { const dt = profile.timeDeltas[i] / 1000 / n, x = by.get(id); self.set(name(x), (self.get(name(x)) ?? 0) + dt); const seen = new Set(); for (let k = id; k !== undefined; k = par.get(k)) { const q = name(by.get(k)); if (!seen.has(q)) { seen.add(q); tot.set(q, (tot.get(q) ?? 0) + dt); } } });
const top = (m, k) => [...m].sort((a, c2) => c2[1] - a[1]).slice(0, k).map(([a, v]) => `${v.toFixed(2)} ms  ${a}`).join('\n'); console.log(`${n} frames\n-- own time per frame\n${top(self, 26)}\n-- with everything it calls\n${top(tot, 44)}`); await b.close();
