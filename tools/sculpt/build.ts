// Sculpts every model and packs them into public/art/models.bin + models.json. Run: node tools/sculpt/build.ts [name ...]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { carve, type Bone, type Mesh, type Part, type V3 } from './sdf.ts';
import * as R from './rider.ts';

interface Model { parts: () => Part[]; bones?: Bone[]; lod?: number[] }
const models: Record<string, Model> = {
  rider: { parts: R.rider, bones: R.bones, lod: [1, 0.3] }, ponytail: { parts: R.ponytail, bones: R.bones, lod: [1] }, frame: { parts: R.frameParts, lod: [1, 0.25] }, fork: { parts: R.forkParts, lod: [1, 0.25] },
};
const extra = new URL('./things.ts', import.meta.url); if (existsSync(extra)) Object.assign(models, (await import('./things.ts')).models);
const cache = new URL('../../.sculpt/', import.meta.url); mkdirSync(cache, { recursive: true });
const want = process.argv.slice(2);
function pack(ms: Mesh[]): { meta: Record<string, unknown>; bytes: Buffer } {
  const nv = ms.reduce((a, m) => a + m.mat.length, 0), ni = ms.reduce((a, m) => a + m.idx.length, 0), lo: V3 = [1e9, 1e9, 1e9], hi: V3 = [-1e9, -1e9, -1e9];
  for (const m of ms) for (let i = 0; i < m.pos.length; i++) { lo[i % 3] = Math.min(lo[i % 3], m.pos[i]); hi[i % 3] = Math.max(hi[i % 3], m.pos[i]); }
  const P = new Uint16Array(nv * 4), N = new Int8Array(nv * 4), BI = new Uint8Array(nv * 4), BW = new Uint8Array(nv * 4), I = new Uint16Array(ni); let v = 0, k = 0; if (nv > 65535) throw new Error('too many points ' + nv);
  for (const m of ms) { const n = m.mat.length; for (let i = 0; i < n; i++) { for (let c = 0; c < 3; c++) { P[(v + i) * 4 + c] = Math.round((m.pos[i * 3 + c] - lo[c]) / (hi[c] - lo[c]) * 65535); N[(v + i) * 4 + c] = Math.round(m.nor[i * 3 + c] * 127); } P[(v + i) * 4 + 3] = m.mat[i]; N[(v + i) * 4 + 3] = Math.round(m.ao[i] * 127); } BI.set(m.bi, v * 4); BW.set(m.bw, v * 4); for (const q of m.idx) I[k++] = q + v; v += n; }
  const pad = ni % 2 ? Buffer.alloc(2) : Buffer.alloc(0); return { meta: { nv, ni, lo: lo.map((x) => +x.toFixed(5)), hi: hi.map((x) => +x.toFixed(5)) }, bytes: Buffer.concat([P, N, BI, BW, I].map((a) => Buffer.from(a.buffer)).concat(pad)) };
}
for (const [name, m] of Object.entries(models)) {
  if (want.length && !want.includes(name)) continue; const t = Date.now();
  for (const [l, k] of (m.lod ?? [1]).entries()) { const parts = m.parts().map((p) => ({ ...p, tris: p.tris * k, cell: p.cell * (k < 0.5 ? 1.5 : 1) })); const ms = []; for (const p of parts) ms.push(await carve(p, m.bones)); const { meta, bytes } = pack(ms); writeFileSync(new URL(`${name}.${l}.bin`, cache), bytes); writeFileSync(new URL(`${name}.${l}.json`, cache), JSON.stringify(meta)); console.log(name, l, meta.nv, 'points', (meta.ni as number) / 3, 'triangles', bytes.length >> 10, 'KB', Date.now() - t, 'ms', ms.map((x) => x.idx.length / 3).join(' ')); }
}
if (process.env.PACK !== '0') {
  const out: Record<string, unknown> = {}; const all: Buffer[] = []; let off = 0;
  for (const [name, m] of Object.entries(models)) (m.lod ?? [1]).forEach((_k, l) => { const f = new URL(`${name}.${l}.bin`, cache); if (!existsSync(f)) return; const b = readFileSync(f); out[`${name}.${l}`] = { off, ...JSON.parse(readFileSync(new URL(`${name}.${l}.json`, cache), 'utf8')) }; all.push(b); off += b.length; });
  const r = (o: V3) => o.map((x) => +x.toFixed(5));
  writeFileSync(new URL('../../public/art/models.bin', import.meta.url), Buffer.concat(all)); writeFileSync(new URL('../../public/art/models.json', import.meta.url), JSON.stringify({ models: out, bones: R.bones.map((b) => ({ name: b.name, a: r(b.a), b: r(b.b) })), bike: R.BIKE, len: R.LEN }));
  console.log('packed', off >> 10, 'KB');
}
