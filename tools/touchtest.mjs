// Emulated iPad / iPhone check of the touch controls: node tools/touchtest.mjs
import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const [name, w, h] of [['ipad', 1180, 820], ['iphone', 844, 390]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  await page.goto('http://localhost:5173/');
  await page.waitForFunction(() => window.__state?.ready, null, { timeout: 90000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `shots/touch_${name}_menu.png` });
  // tap "Ride"
  const ride = await page.$('.ov-item');
  const rb = await ride.boundingBox();
  await page.touchscreen.tap(rb.x + 40, rb.y + rb.height / 2);
  await page.waitForTimeout(3500); // countdown
  const box = async (sel) => { const b = await (await page.$(sel)).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
  const pedal = await box('.tb-pedal'), right = await box('.tb-right');
  const cdp = await ctx.newCDPSession(page);
  const before = await page.evaluate(() => { const b = window.__game.player; return { x: b.pos.x, z: b.pos.z, yaw: b.yaw, rx: b.right.x, rz: b.right.z }; });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: pedal.x, y: pedal.y, id: 1 }] });
  await page.waitForTimeout(2500);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: pedal.x, y: pedal.y, id: 1 }, { x: right.x, y: right.y, id: 2 }] });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `shots/touch_${name}_ride.png` });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  const after = await page.evaluate(() => { const b = window.__game.player; return { x: b.pos.x, z: b.pos.z, yaw: b.yaw, speed: b.speed }; });
  const dx = after.x - before.x, dz = after.z - before.z;
  console.log(name, JSON.stringify({ touchClass: await page.evaluate(() => document.body.classList.contains('touch')),
    quality: await page.evaluate(() => localStorage.getItem('bbd-quality')), movedM: +Math.hypot(dx, dz).toFixed(1),
    speedKmh: +(after.speed * 3.6).toFixed(0), turnedRight: after.yaw < before.yaw }));
  await ctx.close();
}
await browser.close();
