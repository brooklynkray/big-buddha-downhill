// Estimate the graphics memory in use (textures, targets, geometry) and list the biggest: node tools/memory.mjs <query> [ipad]
import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env: { ...process.env, VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' } });
const pad = process.argv[3] === 'ipad', ctx = await b.newContext(pad ? { viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1920, height: 1080 } }), p = await ctx.newPage();
await p.addInitScript(() => {
  const T = window.__tex = new Map(), B = window.__buf = new Map(); let cur = {}, unit = 0, buf = {}, rb = null; const P = WebGL2RenderingContext.prototype, wrap = (n, f) => { const o = P[n]; P[n] = function (...a) { f.call(this, a); return o.apply(this, a); }; };
  const bytes = (f) => ({ 0x8C43: 4, 0x8058: 4, 0x881A: 8, 0x8814: 16, 0x8C3A: 4, 0x81A6: 4, 0x88F0: 4, 0x8CAC: 4, 0x8229: 1, 0x822B: 2, 0x822D: 2, 0x822E: 4, 0x8230: 8, 0x81A5: 2, 0x8D62: 2 }[f] ?? 4);
  wrap('activeTexture', ([u]) => { unit = u; }); wrap('bindTexture', ([t, x]) => { cur[unit + ':' + t] = x; });
  wrap('texStorage2D', ([t, l, f, w, h]) => { T.set(cur[unit + ':' + t], { kind: 'tex', w, h, f, mb: w * h * bytes(f) * (l > 1 ? 1.333 : 1) * (t === 0x8513 ? 6 : 1) / 1048576 }); });
  wrap('texImage2D', (a) => { const t = a[0], w = a.length > 6 ? a[3] : a[5].width, h = a.length > 6 ? a[4] : a[5].height; if (a[1] === 0) T.set(cur[unit + ':' + (t >= 0x8515 && t <= 0x851A ? 0x8513 : t)], { kind: 'img', w, h, f: a[2], mb: w * h * bytes(a[2]) / 1048576 }); });
  wrap('texStorage3D', ([t, l, f, w, h, d]) => { T.set(cur[unit + ':' + t], { kind: '3d', w, h, f, mb: w * h * d * bytes(f) / 1048576 }); });
  wrap('bindRenderbuffer', ([, r]) => { rb = r; }); wrap('renderbufferStorageMultisample', ([, s, f, w, h]) => { T.set(rb, { kind: 'msaa' + s, w, h, f, mb: w * h * bytes(f) * s / 1048576 }); }); wrap('renderbufferStorage', ([, f, w, h]) => { T.set(rb, { kind: 'rb', w, h, f, mb: w * h * bytes(f) / 1048576 }); });
  wrap('deleteTexture', ([t]) => T.delete(t)); wrap('deleteRenderbuffer', ([t]) => T.delete(t)); wrap('bindBuffer', ([t, x]) => { buf[t] = x; }); wrap('bufferData', ([t, d]) => { B.set(buf[t], typeof d === 'number' ? d : d.byteLength); }); wrap('deleteBuffer', ([t]) => B.delete(t));
});
await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?${process.argv[2] ?? 'shot&s=1700'}`); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 }); await p.waitForTimeout(2500);
console.log(await p.evaluate(() => { const g = {}; let n = 0; for (const t of window.__tex.values()) { const k = `${t.kind} ${t.w}x${t.h} f${t.f.toString(16)}`; g[k] ??= [0, 0]; g[k][0]++; g[k][1] += t.mb; n += t.mb; } let b = 0; for (const v of window.__buf.values()) b += v; return `total textures and targets ${n.toFixed(0)} MB, geometry ${(b / 1048576).toFixed(0)} MB\n` + Object.entries(g).sort((a, b) => b[1][1] - a[1][1]).slice(0, 22).map(([k, v]) => `${v[1].toFixed(1)} MB  ${v[0]} x ${k}`).join('\n'); }));
await b.close();
