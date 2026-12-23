// A small sculpting kit: shapes are distance functions that melt into each other, turned into tidy meshes offline.
import { MeshoptSimplifier } from 'meshoptimizer';
export type V3 = [number, number, number];
export type Sdf = (x: number, y: number, z: number) => number;
export const { min, max, abs, hypot, sin, cos, sqrt, PI, atan2, exp } = Math;
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const mul3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm3 = (a: V3): V3 => mul3(a, 1 / (hypot(...a) || 1));
export const mix3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const smin = (a: number, b: number, k: number) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25; };
export const smax = (a: number, b: number, k: number) => -smin(-a, -b, k);

// ---- shapes
export const ball = (c: V3, r: number): Sdf => (x, y, z) => hypot(x - c[0], y - c[1], z - c[2]) - r;
export const egg = (c: V3, r: V3): Sdf => (x, y, z) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k0 = sqrt(a * a + b * b + d * d), k1 = hypot(a / r[0], b / r[1], d / r[2]); return k1 < 1e-9 ? -min(...r) : (k0 * (k0 - 1)) / k1; };
/** A limb: thick at one end, thinner at the other. */
export const limb = (a: V3, b: V3, r1: number, r2: number): Sdf => {
  const ba = sub3(b, a), l2 = dot3(ba, ba), rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1 / l2;
  return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2], yy = px * ba[0] + py * ba[1] + pz * ba[2], zz = yy - l2; const qx = px * l2 - ba[0] * yy, qy = py * l2 - ba[1] * yy, qz = pz * l2 - ba[2] * yy; const x2 = qx * qx + qy * qy + qz * qz, y2 = yy * yy * l2, z2 = zz * zz * l2, k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(zz) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2; if (Math.sign(yy) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1; return (sqrt(x2 * a2 * il2) + yy * rr) * il2 - r1; };
};
export const box = (c: V3, h: V3, r = 0): Sdf => (x, y, z) => { const a = abs(x - c[0]) - h[0] + r, b = abs(y - c[1]) - h[1] + r, d = abs(z - c[2]) - h[2] + r; return hypot(max(a, 0), max(b, 0), max(d, 0)) + min(max(a, b, d), 0) - r; };
export const cyl = (c: V3, r: number, h: number, axis: 0 | 1 | 2, e = 0.01): Sdf => (x, y, z) => { const p = [x - c[0], y - c[1], z - c[2]], t = p[axis]; p[axis] = 0; const a = hypot(...(p as V3)) - r + e, b = abs(t) - h + e; return min(max(a, b), 0) + hypot(max(a, 0), max(b, 0)) - e; };
export const ring = (c: V3, R: number, r: number, axis: 0 | 1 | 2): Sdf => (x, y, z) => { const p = [x - c[0], y - c[1], z - c[2]], t = p[axis]; p[axis] = 0; return hypot(hypot(...(p as V3)) - R, t) - r; };
// ---- joining and changing
export const join = (k: number, ...f: Sdf[]): Sdf => (x, y, z) => { let d = f[0](x, y, z); for (let i = 1; i < f.length; i++) d = k > 0 ? smin(d, f[i](x, y, z), k) : min(d, f[i](x, y, z)); return d; };
export const cut = (a: Sdf, b: Sdf, k = 0.004): Sdf => (x, y, z) => smax(a(x, y, z), -b(x, y, z), k);
export const keep = (a: Sdf, b: Sdf, k = 0.004): Sdf => (x, y, z) => smax(a(x, y, z), b(x, y, z), k);
export const puff = (a: Sdf, r: number): Sdf => (x, y, z) => a(x, y, z) - r;
export const mirror = (f: Sdf): Sdf => (x, y, z) => f(abs(x), y, z);
export const below = (y0: number): Sdf => (_x, y) => y - y0;
/** Place a shape: `o` is its origin and x,y,z its own axes. */
export const frame = (f: Sdf, o: V3, ax: V3, ay: V3, az: V3): Sdf => (x, y, z) => { const p: V3 = [x - o[0], y - o[1], z - o[2]]; return f(dot3(p, ax), dot3(p, ay), dot3(p, az)); };
export const turnX = (f: Sdf, o: V3, a: number): Sdf => { const c = cos(a), s = sin(a); return (x, y, z) => { const dy = y - o[1], dz = z - o[2]; return f(x, o[1] + dy * c + dz * s, o[2] - dy * s + dz * c); }; };
export const turnY = (f: Sdf, o: V3, a: number): Sdf => { const c = cos(a), s = sin(a); return (x, y, z) => { const dx = x - o[0], dz = z - o[2]; return f(o[0] + dx * c - dz * s, y, o[2] + dx * s + dz * c); }; };
export const turnZ = (f: Sdf, o: V3, a: number): Sdf => { const c = cos(a), s = sin(a); return (x, y, z) => { const dx = x - o[0], dy = y - o[1]; return f(o[0] + dx * c + dy * s, o[1] - dx * s + dy * c, z); }; };

const hash = (x: number, y: number, z: number) => { const s = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
export const noise: Sdf = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = (t: number) => t * t * (3 - 2 * t), u = f(x - i), v = f(y - j), w = f(z - k), L = (a: number, b: number, t: number) => a + (b - a) * t;
  return L(L(L(hash(i, j, k), hash(i + 1, j, k), u), L(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v), L(L(hash(i, j, k + 1), hash(i + 1, j, k + 1), u), L(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), u), v), w) * 2 - 1; };
/** Cloth: creases that run round the limb between a and b, deepest near the joints. */
export const creases = (f: Sdf, a: V3, b: V3, depth: number, n: number, seed = 0): Sdf => { const d = norm3(sub3(b, a)), L = hypot(...sub3(b, a)); return (x, y, z) => { const v = f(x, y, z); if (v > 0.05 || v < -0.05) return v; const t = ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / L; if (t < -0.3 || t > 1.3) return v; const w = noise(x * 9 + seed, y * 9, z * 9) * 1.4, k = sin(t * n + w * 2.4) * 0.5 + 0.5; return v + depth * k * k * (0.35 + 0.65 * noise(x * 6, y * 6 + seed, z * 6)) * (1 - 0.6 * sin(clamp(t, 0, 1) * PI)); }; };

export interface Bone { name: string; a: V3; b: V3 }
export interface Part { f: Sdf; mat: number | ((x: number, y: number, z: number) => number); lo: V3; hi: V3; cell: number; tris: number; bones?: number[]; err?: number }
export interface Mesh { pos: Float32Array; nor: Float32Array; mat: Uint8Array; ao: Float32Array; bi: Uint8Array; bw: Uint8Array; idx: Uint32Array }

/** Surface nets, snapped on to the true surface, then thinned out where it is flat. */
export async function carve(p: Part, bones: Bone[] = [], all: Sdf | null = null): Promise<Mesh> {
  await MeshoptSimplifier.ready; const { f, lo, cell: h } = p, n = [0, 1, 2].map((i) => Math.ceil((p.hi[i] - lo[i]) / h) + 2) as V3, [nx, ny, nz] = n, B = 6;
  const g = new Float32Array(nx * ny * nz).fill(1e3), at = (i: number, j: number, k: number) => (k * ny + j) * nx + i;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    const m = f(lo[0] + (i + B / 2) * h, lo[1] + (j + B / 2) * h, lo[2] + (k + B / 2) * h); if (abs(m) > B * h * 2.4) { if (m < 0) for (let c = k; c < min(k + B, nz); c++) for (let b = j; b < min(j + B, ny); b++) for (let a = i; a < min(i + B, nx); a++) g[at(a, b, c)] = -1e3; continue; }
    for (let c = k; c < min(k + B, nz); c++) for (let b = j; b < min(j + B, ny); b++) for (let a = i; a < min(i + B, nx); a++) g[at(a, b, c)] = f(lo[0] + a * h, lo[1] + b * h, lo[2] + c * h);
  }
  const id = new Int32Array(nx * ny * nz).fill(-1), pos: number[] = [], idx: number[] = [];
  const C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v = C.map(([a, b, c]) => g[at(i + a, j + b, k + c)]); let neg = 0; for (const q of v) if (q < 0) neg++; if (!neg || neg === 8) continue;
    let x = 0, y = 0, z = 0, m = 0; for (const [a, b] of E) if (v[a] < 0 !== v[b] < 0) { const t = v[a] / (v[a] - v[b]); x += C[a][0] + (C[b][0] - C[a][0]) * t; y += C[a][1] + (C[b][1] - C[a][1]) * t; z += C[a][2] + (C[b][2] - C[a][2]) * t; m++; }
    id[at(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + x / m) * h, lo[1] + (j + y / m) * h, lo[2] + (k + z / m) * h);
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const s = g[at(i, j, k)] < 0;
    if (s !== g[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !s);
    if (s !== g[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !s);
    if (s !== g[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !s); }
  const e = h * 0.25, grad = (x: number, y: number, z: number): V3 => norm3([f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)]);
  let P = new Float32Array(pos);
  for (let v = 0; v < P.length; v += 3) for (let it = 0; it < 2; it++) { const d = clamp(f(P[v], P[v + 1], P[v + 2]), -h * 0.5, h * 0.5), q = grad(P[v], P[v + 1], P[v + 2]); P[v] -= q[0] * d; P[v + 1] -= q[1] * d; P[v + 2] -= q[2] * d; }
  let I = new Uint32Array(idx);
  if (I.length / 3 > p.tris) { const [r] = MeshoptSimplifier.simplify(I, P, 3, Math.floor(p.tris) * 3, p.err ?? 1, []); I = new Uint32Array(r); }
  const [map, cnt] = MeshoptSimplifier.compactMesh(I); const Q = new Float32Array(cnt * 3); for (let v = 0; v < map.length; v++) if (map[v] !== 0xffffffff) Q.set(P.subarray(v * 3, v * 3 + 3), map[v] * 3); P = Q;
  const N = new Float32Array(cnt * 3), M = new Uint8Array(cnt), A = new Float32Array(cnt), BI = new Uint8Array(cnt * 4), BW = new Uint8Array(cnt * 4), occ = all ?? f;
  for (let v = 0; v < cnt; v++) { const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], q = grad(x, y, z); N.set(q, v * 3); M[v] = typeof p.mat === 'number' ? p.mat : p.mat(x, y, z);
    let o = 0, w = 1; const S = Math.max(0.02, h * 1.5); for (let s = 1; s <= 4; s++) { const d = s * s * S * 0.55; o += max(0, d - occ(x + q[0] * d, y + q[1] * d, z + q[2] * d)) / d * w; w *= 0.7; } A[v] = clamp(1 - o * 0.42, 0.25, 1);
    if (p.bones?.length) { const ws = p.bones.map((b) => { const s = bones[b], ba = sub3(s.b, s.a), pa = sub3([x, y, z], s.a), t = clamp(dot3(pa, ba) / dot3(ba, ba), 0, 1), d = hypot(pa[0] - ba[0] * t, pa[1] - ba[1] * t, pa[2] - ba[2] * t); return { b, w: 1 / (d * d * d * d + 1e-9) }; }).sort((a, b) => b.w - a.w).slice(0, 4); const sum = ws.reduce((a, b) => a + b.w, 0); let left = 255; ws.forEach((u, i) => { const t = i === ws.length - 1 ? left : Math.round((u.w / sum) * 255); BI[v * 4 + i] = u.b; BW[v * 4 + i] = min(t, left); left -= min(t, left); }); BW[v * 4] += left > 0 && ws.length < 1 ? left : 0; } }
  return { pos: P, nor: N, mat: M, ao: A, bi: BI, bw: BW, idx: I };
}
