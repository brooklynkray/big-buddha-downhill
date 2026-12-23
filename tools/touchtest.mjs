// Emulated iPad / iPhone check of the touch controls: node tools/touchtest.mjs
import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env: { ...process.env, VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/intel_icd.json' } });
for (const [name, w, h] of [['ipad', 1180, 820], ['iphone', 844, 390]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  await page.goto(`http://localhost:${process.env.PORT ?? 5173}/?nointro`);
  await page.waitForFunction(() => window.__state?.ready, null, { timeout: 90000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `shots/touch_${name}_menu.png` });
  // tap "Ride"
  const ride = await page.$('.ov-item');
  const rb = await ride.boundingBox();
  await page.touchscreen.tap(rb.x + 40, rb.y + rb.height / 2);
  await page.waitForTimeout(3500); // countdown
  const box = async (sel) => { const b = await (await page.$(sel)).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
  const st = await (await page.$('.tb-stick')).boundingBox();
  const c = { x: st.x + st.width / 2, y: st.y + st.height / 2 }, R = st.width / 2;
  const cdp = await ctx.newCDPSession(page);
  const touchAt = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
  const pose = () => page.evaluate(() => { const b = window.__game.player; return { x: b.pos.x, z: b.pos.z, yaw: b.yaw, speed: b.speed, tuck: window.__game.riders?.[0]?.tuck }; });
  const before = await pose();
  // thumb pushes the stick forward: rides on and tucks once fast
  await touchAt('touchStart', c.x, c.y); await touchAt('touchMove', c.x, c.y - R * 0.9);
  await page.waitForTimeout(4000);
  const fwd = await pose();
  // forward and a little right: should curve right, gently
  const y0 = fwd.yaw;
  await touchAt('touchMove', c.x + R * 0.5, c.y - R * 0.8); await page.waitForTimeout(600);
  const half = await pose();
  await page.screenshot({ path: `shots/touch_${name}_ride.png` });
  // the other thumb: SHOUT, then HIT, while the stick is still held
  const tap = async (sel) => { const p = await box(sel); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c.x, y: c.y - R * 0.8, id: 1 }, { ...p, id: 2 }] }); await page.waitForTimeout(120); const f = await page.evaluate(() => { const q = window.__game.riders[0].fight; return { swing: q.swing?.kind ?? null, shout: q.shout > 0 }; }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [{ x: c.x, y: c.y - R * 0.8, id: 1 }] }); return f; };
  const sh = await tap('.tb-shout'), hit = await tap('.tb-hit'); await page.screenshot({ path: `shots/touch_${name}_fight.png` }); console.log(name, 'shout', sh.shout, 'hit', hit.swing);
  // pull back: brake
  await touchAt('touchMove', c.x, c.y + R * 0.95); await page.waitForTimeout(1500);
  const braked = await pose();
  await touchAt('touchEnd');
  await page.waitForTimeout(300);
  const released = await page.evaluate(() => document.querySelector('.knob').style.transform);
  const dx = fwd.x - before.x, dz = fwd.z - before.z;
  const after = { speed: fwd.speed, yaw: half.yaw };
  console.log(name, JSON.stringify({ touchClass: await page.evaluate(() => document.body.classList.contains('touch')),
    quality: await page.evaluate(() => localStorage.getItem('bbd-quality')), movedM: +Math.hypot(dx, dz).toFixed(1),
    speedKmh: +(after.speed * 3.6).toFixed(0), tucked: fwd.tuck, turnedRight: half.yaw < y0, brakedToKmh: +(braked.speed * 3.6).toFixed(0), knobReset: released === '' }));
  await ctx.close();
}
await browser.close();
