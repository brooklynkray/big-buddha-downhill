// Loads the pipeline output from public/data. Frame: x east, z south, y up, metres, origin at the start line.

export interface Layer { file: string; x0: number; z0: number; nx: number; nz: number; cell: number }
export interface TerrainMeta {
  height_encoding: { type: 'uint16le'; min: number; scale: number };
  layers: { near: Layer; far: Layer };
  origin_utm_epsg32647: [number, number];
}
export interface RouteData { width: number; length: number; points: [number, number, number, number][] }
export interface Landmark { kind: string; name: string; osm: string; x: number; z: number; s: number; offset: number; side: number; poly?: [number, number][] }
export interface Building { poly: [number, number][]; levels: number | null; type: string | null; name: string | null; shop: string | null; amenity: string | null; d: number }
export interface WorldData {
  landmarks: Landmark[];
  buildings: Building[];
  landuse: { kind: string; poly: [number, number][] }[];
  roads: { kind: string; name: string | null; lanes: string | null; pts: [number, number][] }[];
  power: { kind: string; pts: [number, number][] }[];
}

export class HeightGrid {
  constructor(readonly layer: Layer, readonly h: Float32Array) {}

  /** Bilinear height at world (x, z); NaN outside the grid. */
  sample(x: number, z: number): number {
    const { x0, z0, nx, nz, cell } = this.layer;
    const fx = (x - x0) / cell, fz = (z - z0) / cell;
    if (fx < 0 || fz < 0 || fx > nx - 1 || fz > nz - 1) return NaN;
    const i = Math.min(Math.floor(fx), nx - 2), j = Math.min(Math.floor(fz), nz - 2);
    const tx = fx - i, tz = fz - j;
    const a = this.h[j * nx + i], b = this.h[j * nx + i + 1];
    const c = this.h[(j + 1) * nx + i], d = this.h[(j + 1) * nx + i + 1];
    return (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz;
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
