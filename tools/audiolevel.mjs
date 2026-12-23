// Record the game's audio output level per second after the first key press: node tools/audiolevel.mjs [url]
import { chromium } from 'playwright-core';
const url = process.argv[2] ?? `http://localhost:${process.env.PORT ?? 5173}/`;
const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', (e) => console.log('err', e.message));
await p.goto(url); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 60000 });
await p.keyboard.press('ArrowDown');                // a first key press in the menu (moves selection)
await p.keyboard.press('ArrowUp');
const sec = async () => { let a = 0; for (let k = 0; k < 10; k++) { await p.waitForTimeout(100); a += (await p.evaluate(() => window.__audioLevel?.().rms ?? 0)); } return a / 10; };
const row = [];
for (let i = 0; i < 12; i++) row.push((await sec()).toFixed(3));
console.log('menu  ', row.join(' '));
await p.keyboard.press('Enter');                    // Ride
await p.keyboard.down('KeyW');
const row2 = [];
for (let i = 0; i < 30; i++) row2.push((await sec()).toFixed(3));
console.log('riding', row2.join(' '), '| quietest second', Math.min(...row2.map(Number)).toFixed(3));
await p.keyboard.press('KeyN');                     // switch to the drill track
const row3 = [];
for (let i = 0; i < 10; i++) row3.push((await sec()).toFixed(3));
console.log('drill ', row3.join(' '), '| quietest second', Math.min(...row3.map(Number)).toFixed(3));
await b.close();
