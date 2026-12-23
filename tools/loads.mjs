// Does the game always start on a nearly full NVIDIA card? node tools/loads.mjs <level> <times> [extra query]
import { chromium } from 'playwright-core'; import { spawn } from 'node:child_process';
const [level = 'ultra', n = '5', extra = ''] = process.argv.slice(2), env = { ...process.env, __NV_PRIME_RENDER_OFFLOAD: '1', VK_ICD_FILENAMES: '/usr/share/vulkan/icd.d/nvidia_icd.json' };
let peak = 0, free = 1e9; const smi = spawn('nvidia-smi', ['--query-gpu=memory.used,memory.free', '--format=csv,noheader,nounits', '-lms', '100']); smi.stdout.on('data', (d) => { for (const l of String(d).trim().split('\n')) { const [u, f] = l.split(',').map(Number); peak = Math.max(peak, u); free = Math.min(free, f); } });
for (let i = 0; i < +n; i++) {
  peak = 0; free = 1e9; const b = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--use-angle=vulkan', '--enable-gpu', '--ignore-gpu-blocklist'], env }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }), said = []; p.on('console', (m) => { if (/memory|lost|loss/i.test(m.text())) said.push(m.text().slice(0, 260)); });
  await p.goto(`http://localhost:${process.env.PORT ?? 5173}/?nointro&q=${level}${extra}`); const ok = await p.waitForFunction(() => window.__state?.ready, null, { timeout: 12000 }).then(() => true, () => false); await p.waitForTimeout(1500);
  console.log(level, i, ok ? 'started' : 'FAILED', 'peak', peak, 'least free', free, said.slice(0, 2).join(' || ')); await b.close(); await new Promise((r) => setTimeout(r, 600));
}
smi.kill(); process.exit(0);
