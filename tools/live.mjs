// Watch the autopilot ride in a real window on the NVIDIA card: node tools/live.mjs <level> <seconds> [from metres] [extra query]
// Closes the game by itself if the card, the computer's memory or the desktop gets into trouble. MAXVRAM (MiB) moves the limit.
import { chromium } from 'playwright-core'; import { execFileSync } from 'node:child_process'; import { readFileSync, mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const [level = 'ultra', secs = '25', from = '20', extra = ''] = process.argv.slice(2), limit = Number(process.env.MAXVRAM ?? 3600), t0 = Math.floor(Date.now() / 1000);
const vram = () => Number(execFileSync('nvidia-smi', ['--query-gpu=memory.used', '--format=csv,noheader,nounits']).toString()), ram = () => Number(/MemAvailable:\s+(\d+)/.exec(readFileSync('/proc/meminfo', 'utf8'))[1]) / 1024;
const desktop = () => { try { return execFileSync('journalctl', ['--user', '-b', '--since', `@${t0}`, '--no-pager', '-g', 'ENOMEM|has crashed', '-o', 'cat'], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } };
// how the browser reaches the card: gl is ANGLE on the NVIDIA driver's OpenGL, vk is ANGLE on Vulkan, vkall also draws the browser itself with Vulkan
const MODES = { gl: ['--use-angle=gl'], vk: ['--use-angle=vulkan'], vkall: ['--use-angle=vulkan', '--enable-features=Vulkan,VulkanFromANGLE,DefaultANGLEVulkan'] };
const dir = mkdtempSync(join(tmpdir(), 'bbd-live-')); let b, why = '', peak = 0;
const stop = async (code) => { clearInterval(guard); await Promise.race([b?.close().catch(() => {}), new Promise((r) => setTimeout(r, 5000))]); rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); process.exit(code); };
const guard = setInterval(() => { const v = vram(), m = ram(), d = desktop(); peak = Math.max(peak, v); if (v > limit) why = `card at ${v} MiB`; else if (m < 1500) why = `only ${Math.round(m)} MiB of memory left`; else if (d) why = `desktop trouble: ${d.slice(0, 200)}`; if (why) { console.log('STOPPED', why); void stop(2); } }, 500);
b = await chromium.launchPersistentContext(dir, { headless: false, executablePath: '/usr/bin/chromium', viewport: null, args: ['--ozone-platform=x11', ...MODES[process.env.MODE ?? 'gl'], '--enable-gpu', '--ignore-gpu-blocklist', '--start-fullscreen', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--app=about:blank'], env: { ...process.env, __NV_PRIME_RENDER_OFFLOAD: '1', __GLX_VENDOR_LIBRARY_NAME: 'nvidia', VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/nvidia_icd.json' } });
const p = b.pages()[0]; p.on('console', (m) => { if (m.type() === 'error' || /memory|context.*lost/i.test(m.text())) console.log('CONSOLE', m.text().slice(0, 250)); }); p.on('pageerror', (e) => { console.log('PAGE', e.message.slice(0, 250)); if (/WebGL context/.test(e.message)) { why = 'no WebGL'; void stop(1); } });
try {
  await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?auto&nointro&s=${from}&q=${level}${extra}`); await p.waitForFunction(() => window.__state?.ready, null, { timeout: 20000 });
  console.log(await p.evaluate(() => { const g = document.getElementById('game').getContext('webgl2'), x = g.getExtension('WEBGL_debug_renderer_info'); return `${g.getParameter(x.UNMASKED_RENDERER_WEBGL)} | ${window.__game.detail.level} | ${innerWidth}x${innerHeight}`; }));
  for (let t = 0; t < +secs; t += 5) {
    await p.waitForTimeout(5000);
    const r = await p.evaluate(() => { const g = window.__game, f = g.frames.splice(0), d = f.slice(1).map((x, i) => x[0] - f[i][0]).sort((a, c) => a - c); return { ...(document.hidden ? { hidden: true } : {}), size: `${innerWidth}x${innerHeight}`, phase: g.phase(), s: Math.round(g.player.s), fps: f.length > 1 ? Math.round((f.length - 1) * 1000 / (f.at(-1)[0] - f[0][0])) : 0, worst: Math.round(d.at(-1) ?? 0), sharp: +g.sharp().toFixed(2), ease: +g.detail.ease.toFixed(2) }; });
    console.log(t + 5, JSON.stringify(r), 'card', vram());
  }
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT });
  console.log('FINISHED peak card use', peak, 'MiB'); await stop(0);
} catch (e) { if (!why) { console.log('FAILED', e.message.split('\n')[0], 'peak', peak); await stop(1); } }
