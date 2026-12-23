// Loads the pipeline output from public/data. Frame: x east, z south, y up, metres, origin at the start line.

export interface Layer { file: string; x0: number; z0: number; nx: number; nz: number; cell: number }
export interface TerrainMeta {
  height_encoding: { type: 'uint16le'; min: number; scale: number };
  layers: { near: Layer; far: Layer };
  origin_utm_epsg32647: [number, number];
}
export interface RouteData { width: number; length: number; points: [number, number, number, number][] }
export interface Landmark { kind: string; name: string; osm: string; x: number; z: number; s: number; offset: number; side: number; poly?: [number, number][] }
/** A real roadside place from OSM, drawn by category. */
export interface Poi { cat: string; name: string | null; osm: string; cuisine: string | null; x: number; z: number; s: number; offset: number; side: number }
export interface Building { poly: [number, number][]; levels: number | null; type: string | null; name: string | null; shop: string | null; amenity: string | null; d: number }
export interface WorldData {
  landmarks: Landmark[];
  pois: Poi[];
  buildings: Building[];
  landuse: { kind: string; poly: [number, number][] }[];
  roads: { kind: string; name: string | null; lanes: string | null; pts: [number, number][] }[];
  power: { kind: string; pts: [number, number][] }[];
}

export class HeightGrid {
  constructor(readonly layer: Layer, readonly h: Float32Array) {}

  /** Height at world (x, z) on the same two triangles per cell that are drawn, so feet and wheels meet the ground you see. NaN outside the grid. */
  sample(x: number, z: number): number {
    const { x0, z0, nx, nz, cell } = this.layer;
    const fx = (x - x0) / cell, fz = (z - z0) / cell;
    if (fx < 0 || fz < 0 || fx > nx - 1 || fz > nz - 1) return NaN;
    const i = Math.min(Math.floor(fx), nx - 2), j = Math.min(Math.floor(fz), nz - 2);
    const tx = fx - i, tz = fz - j;
    const a = this.h[j * nx + i], b = this.h[j * nx + i + 1];
    const c = this.h[(j + 1) * nx + i], d = this.h[(j + 1) * nx + i + 1];
    return tx + tz <= 1 ? a + (b - a) * tx + (c - a) * tz : d + (c - d) * (1 - tx) + (b - d) * (1 - tz);
  }
}

export function decodeHeights(buf: ArrayBuffer, min: number, scale: number): Float32Array {
  const u = new Uint16Array(buf.byteLength / 2);
  const dv = new DataView(buf);
  for (let k = 0; k < u.length; k++) u[k] = dv.getUint16(k * 2, true);
  const out = new Float32Array(u.length);
  for (let k = 0; k < u.length; k++) out[k] = u[k] * scale + min;
  return out;
}

export interface GameData { meta: TerrainMeta; near: HeightGrid; far: HeightGrid; route: RouteData; world: WorldData }

export async function loadGameData(base = './data/'): Promise<GameData> {
  const j = async <T>(f: string) => (await fetch(base + f)).json() as Promise<T>;
  const b = async (f: string) => (await fetch(base + f)).arrayBuffer();
  const meta = await j<TerrainMeta>('terrain.json');
  const { min, scale } = meta.height_encoding;
  const [nb, fb, route, world] = await Promise.all([b(meta.layers.near.file), b(meta.layers.far.file), j<RouteData>('route.json'), j<WorldData>('world.json')]);
  const near = new HeightGrid(meta.layers.near, decodeHeights(nb, min, scale));
  const far = new HeightGrid(meta.layers.far, decodeHeights(fb, min, scale));
  if (near.h.length !== meta.layers.near.nx * meta.layers.near.nz) throw new Error('near heightmap size mismatch');
  if (far.h.length !== meta.layers.far.nx * meta.layers.far.nz) throw new Error('far heightmap size mismatch');
  return { meta, near, far, route, world };
}

/** Height anywhere: near grid if inside, else far grid. */
export function groundHeight(d: GameData, x: number, z: number): number {
  const h = d.near.sample(x, z);
  return Number.isNaN(h) ? d.far.sample(x, z) : h;
}

/** Flatten a disc of the heightmap to height h, blending back to the original over `blend` metres. */
export function flattenDisc(grid: HeightGrid, x: number, z: number, r: number, h: number, blend = 12) {
  const { x0, z0, nx, nz, cell } = grid.layer;
  const R = r + blend;
  const i0 = Math.max(0, Math.floor((x - R - x0) / cell)), i1 = Math.min(nx - 1, Math.ceil((x + R - x0) / cell));
  const j0 = Math.max(0, Math.floor((z - R - z0) / cell)), j1 = Math.min(nz - 1, Math.ceil((z + R - z0) / cell));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const d = Math.hypot(x0 + i * cell - x, z0 + j * cell - z);
    if (d > R) continue;
    let t = d <= r ? 1 : 1 - (d - r) / blend; t = t * t * (3 - 2 * t);
    const k = j * nx + i;
    grid.h[k] = grid.h[k] * (1 - t) + h * t;
  }
}

/** Flatten a polygon area to height h (plus a blend band). */
export function flattenPoly(grid: HeightGrid, poly: [number, number][], h: number, blend = 8) {
  const { x0, z0, nx, nz, cell } = grid.layer;
  const xs = poly.map((p) => p[0]), zs = poly.map((p) => p[1]);
  const i0 = Math.max(0, Math.floor((Math.min(...xs) - blend - x0) / cell)), i1 = Math.min(nx - 1, Math.ceil((Math.max(...xs) + blend - x0) / cell));
  const j0 = Math.max(0, Math.floor((Math.min(...zs) - blend - z0) / cell)), j1 = Math.min(nz - 1, Math.ceil((Math.max(...zs) + blend - z0) / cell));
  const inside = (px: number, pz: number) => { let c = false; for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) { const [xa, za] = poly[a], [xb, zb] = poly[b]; if ((za > pz) !== (zb > pz) && px < ((xb - xa) * (pz - za)) / (zb - za) + xa) c = !c; } return c; };
  const edgeDist = (px: number, pz: number) => { let m = Infinity; for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) { const [xa, za] = poly[a], [xb, zb] = poly[b]; const dx = xb - xa, dz = zb - za; const t = Math.max(0, Math.min(1, ((px - xa) * dx + (pz - za) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, Math.hypot(px - xa - dx * t, pz - za - dz * t)); } return m; };
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const px = x0 + i * cell, pz = z0 + j * cell;
    let t = inside(px, pz) ? 1 : 1 - edgeDist(px, pz) / blend;
    if (t <= 0) continue;
    t = t * t * (3 - 2 * t);
    const k = j * nx + i;
    grid.h[k] = grid.h[k] * (1 - t) + h * t;
  }
}

/** Carve a track into the grid: inside halfW the ground follows the track's own heights, then blends out. */
export function carveTrack(grid: HeightGrid, pts: { x: number; y: number; z: number }[], halfW: number, blend = 8) {
  const { x0, z0, nx, nz, cell } = grid.layer;
  const R = halfW + blend;
  const xs = pts.map((p) => p.x), zs = pts.map((p) => p.z);
  const i0 = Math.max(0, Math.floor((Math.min(...xs) - R - x0) / cell)), i1 = Math.min(nx - 1, Math.ceil((Math.max(...xs) + R - x0) / cell));
  const j0 = Math.max(0, Math.floor((Math.min(...zs) - R - z0) / cell)), j1 = Math.min(nz - 1, Math.ceil((Math.max(...zs) + R - z0) / cell));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const px = x0 + i * cell, pz = z0 + j * cell;
    let best = Infinity, by = 0;
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1], dx = b.x - a.x, dz = b.z - a.z;
      const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (pz - a.z) * dz) / (dx * dx + dz * dz || 1)));
      const d = Math.hypot(px - a.x - dx * t, pz - a.z - dz * t);
      if (d < best) { best = d; by = a.y + (b.y - a.y) * t; }
    }
    if (best > R) continue;
    let t = best <= halfW ? 1 : 1 - (best - halfW) / blend; t = t * t * (3 - 2 * t);
    const k = j * nx + i;
    grid.h[k] = grid.h[k] * (1 - t) + by * t;
  }
}
