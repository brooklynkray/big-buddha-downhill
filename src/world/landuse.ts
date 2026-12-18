// Rasterised OSM land use + roads + buildings: one lookup that drives terrain colour and vegetation.
import type { GameData } from '../core/data';
import type { Route } from '../core/route';

export const LU = { jungle: 0, forest: 10, residential: 20, farm: 30, grass: 40, water: 50, bare: 60, parking: 70, sideRoad: 100, mainRoad: 110, verge: 120, building: 130 } as const;

const KIND: Record<string, number> = {
  forest: LU.forest, wood: LU.forest, scrub: LU.forest, nature_reserve: LU.forest,
  residential: LU.residential, commercial: LU.residential, retail: LU.residential, industrial: LU.residential, religious: LU.residential, construction: LU.bare,
  farmland: LU.farm, orchard: LU.farm, plantation: LU.farm, meadow: LU.grass, grass: LU.grass, grassland: LU.grass, park: LU.grass, garden: LU.grass, pitch: LU.grass, golf_course: LU.grass,
  water: LU.water, reservoir: LU.water, basin: LU.water, wetland: LU.grass, beach: LU.bare, sand: LU.bare, bare_rock: LU.bare, quarry: LU.bare,
};
const ROAD_W: Record<string, number> = { motorway: 12, trunk: 11, primary: 10, secondary: 9, tertiary: 7, unclassified: 5.5, residential: 5, living_street: 4, service: 3.5, track: 3, path: 1.5, footway: 1.5, cycleway: 2, steps: 1.5 };
export const roadWidth = (kind: string) => ROAD_W[kind] ?? 0;

export class LanduseMap {
  readonly res = 2.5;
  readonly w: number; readonly h: number; readonly x0: number; readonly z0: number;
  readonly code: Uint8Array;

  constructor(d: GameData, route: Route) {
    const L = d.near.layer;
    this.x0 = L.x0; this.z0 = L.z0;
    this.w = Math.ceil(((L.nx - 1) * L.cell) / this.res); this.h = Math.ceil(((L.nz - 1) * L.cell) / this.res);
    const c = document.createElement('canvas'); c.width = this.w; c.height = this.h;
    const g = c.getContext('2d', { willReadFrequently: true })!;
    g.imageSmoothingEnabled = false;
    const px = (x: number) => (x - this.x0) / this.res, pz = (z: number) => (z - this.z0) / this.res;
    const col = (v: number) => `rgb(${v},0,0)`;
    g.fillStyle = col(LU.jungle); g.fillRect(0, 0, this.w, this.h);
    // big areas first, so small ones paint over
    const polys = d.world.landuse.filter((l) => KIND[l.kind] !== undefined)
      .map((l) => ({ v: KIND[l.kind], poly: l.poly, area: Math.abs(area(l.poly)) }))
      .sort((a, b) => b.area - a.area);
    for (const p of polys) { g.fillStyle = col(p.v); fillPoly(g, p.poly, px, pz); }
    g.lineCap = 'round'; g.lineJoin = 'round';
    // verge and main road
    const line = (pts: { x: number; z: number }[], width: number, v: number) => {
      g.strokeStyle = col(v); g.lineWidth = width / this.res; g.beginPath();
      pts.forEach((p, i) => (i ? g.lineTo(px(p.x), pz(p.z)) : g.moveTo(px(p.x), pz(p.z)))); g.stroke();
    };
    const rpts = route.pts.map((p) => ({ x: p.x, z: p.z }));
    line(rpts, route.width + 9, LU.verge);
    for (const r of d.world.roads) { const w = roadWidth(r.kind); if (w >= 3) line(r.pts.map(([x, z]) => ({ x, z })), w + 3, LU.verge); }
    for (const r of d.world.roads) { const w = roadWidth(r.kind); if (w > 0) line(r.pts.map(([x, z]) => ({ x, z })), w, LU.sideRoad); }
    line(rpts, route.width, LU.mainRoad);
    for (const b of d.world.buildings) { g.fillStyle = col(LU.building); fillPoly(g, b.poly, px, pz); }
    const img = g.getImageData(0, 0, this.w, this.h).data;
    this.code = new Uint8Array(this.w * this.h);
    for (let i = 0; i < this.code.length; i++) this.code[i] = img[i * 4];
    this.roadDist = chamfer(this.code, this.w, this.h, (v) => v === LU.mainRoad, this.res);
    this.anyRoadDist = chamfer(this.code, this.w, this.h, (v) => v === LU.mainRoad || v === LU.sideRoad || v === LU.building, this.res);
  }

  readonly roadDist: Float32Array;
  anyRoadDist: Float32Array;

  /** Paint an extra track (shortcut) as side road so trees and props keep off it. */
  addTrack(pts: { x: number; z: number }[], width: number) {
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1], n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / (this.res * 0.5));
      for (let m = 0; m <= n; m++) {
        const x = a.x + ((b.x - a.x) * m) / n, z = a.z + ((b.z - a.z) * m) / n;
        const r = Math.ceil(width / 2 / this.res);
        const ci = Math.floor((x - this.x0) / this.res), cj = Math.floor((z - this.z0) / this.res);
        for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
          const i = ci + di, j = cj + dj;
          if (i < 0 || j < 0 || i >= this.w || j >= this.h || Math.hypot(di, dj) * this.res > width / 2) continue;
          if (this.code[j * this.w + i] !== LU.mainRoad) this.code[j * this.w + i] = LU.sideRoad;
        }
      }
    }
    this.anyRoadDist = chamfer(this.code, this.w, this.h, (v) => v === LU.mainRoad || v === LU.sideRoad || v === LU.building, this.res);
  }

  /** Metres to the race road centre strip. */
  distToRoad(x: number, z: number): number {
    const i = Math.floor((x - this.x0) / this.res), j = Math.floor((z - this.z0) / this.res);
    if (i < 0 || j < 0 || i >= this.w || j >= this.h) return 9999;
    return this.roadDist[j * this.w + i];
  }
  /** Metres to any road or building. */
  clearance(x: number, z: number): number {
    const i = Math.floor((x - this.x0) / this.res), j = Math.floor((z - this.z0) / this.res);
    if (i < 0 || j < 0 || i >= this.w || j >= this.h) return 9999;
    return this.anyRoadDist[j * this.w + i];
  }

  at(x: number, z: number): number {
    const i = Math.floor((x - this.x0) / this.res), j = Math.floor((z - this.z0) / this.res);
    if (i < 0 || j < 0 || i >= this.w || j >= this.h) return LU.jungle;
    return this.code[j * this.w + i];
  }
}

function area(p: [number, number][]) { let a = 0; for (let i = 0; i < p.length; i++) { const [x1, z1] = p[i], [x2, z2] = p[(i + 1) % p.length]; a += x1 * z2 - x2 * z1; } return a / 2; }
function fillPoly(g: CanvasRenderingContext2D, poly: [number, number][], px: (x: number) => number, pz: (z: number) => number) {
  g.beginPath(); poly.forEach(([x, z], i) => (i ? g.lineTo(px(x), pz(z)) : g.moveTo(px(x), pz(z)))); g.closePath(); g.fill();
}

/** Two-pass chamfer distance transform (metres). */
function chamfer(code: Uint8Array, w: number, h: number, isSeed: (v: number) => boolean, res: number): Float32Array {
  const d = new Float32Array(w * h).fill(1e9);
  for (let i = 0; i < d.length; i++) if (isSeed(code[i])) d[i] = 0;
  const a = res, b = res * Math.SQRT2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i; let v = d[k];
    if (i > 0) v = Math.min(v, d[k - 1] + a);
    if (j > 0) { v = Math.min(v, d[k - w] + a); if (i > 0) v = Math.min(v, d[k - w - 1] + b); if (i < w - 1) v = Math.min(v, d[k - w + 1] + b); }
    d[k] = v;
  }
  for (let j = h - 1; j >= 0; j--) for (let i = w - 1; i >= 0; i--) {
    const k = j * w + i; let v = d[k];
    if (i < w - 1) v = Math.min(v, d[k + 1] + a);
    if (j < h - 1) { v = Math.min(v, d[k + w] + a); if (i < w - 1) v = Math.min(v, d[k + w + 1] + b); if (i > 0) v = Math.min(v, d[k + w - 1] + b); }
    d[k] = v;
  }
  return d;
}
