// Plants the hillside: rainforest, coconut palms, bananas, bamboo, rubber rows, ferns and roadside grass, by land use.
// Close plants are drawn in full, far ones simplified, and only what the camera can see is sent to the graphics card.
import * as THREE from 'three';
import { detail } from '../core/detail';
import type { LanduseMap } from './landuse';
import type { Route } from '../core/route';
import { LU } from './landuse';
import { fbm } from './noise';
import * as F from './foliage';

type Kind = 'giant' | 'mid' | 'palm' | 'banana' | 'rubber' | 'money' | 'bamboo' | 'nettle' | 'fern' | 'broad' | 'flower' | 'grass' | 'tallgrass' | 'weed';
interface Species { full: F.Plant[]; far?: THREE.BufferGeometry[]; speck?: THREE.BufferGeometry[]; reach: number; shadow: boolean }
interface Tile { x: number; z: number; r: number; from: number; to: number; yMid: number }
const TILE = 48;

class Field {
  private readonly shadeR = detail.shadowR + 36;
  private raw: { m: Float32Array; c: [number, number, number]; x: number; y: number; z: number }[] = [];
  private mats = new Float32Array(0); private cols = new Float32Array(0); private tiles: Tile[] = [];
  private near: THREE.InstancedMesh[] = []; private far?: THREE.InstancedMesh; private dots?: THREE.InstancedMesh; private shade?: THREE.InstancedMesh; private shadeN = 0;
  constructor(private sp: Species, private v: number) {}
  add(m: THREE.Matrix4, c: [number, number, number]) { const e = m.elements; this.raw.push({ m: new Float32Array(e), c, x: e[12], y: e[13], z: e[14] }); }
  get count() { return this.raw.length || this.mats.length / 16; }
  finish(group: THREE.Group, leaf: THREE.Material) {
    const by = new Map<string, typeof this.raw>();
    for (const i of this.raw) { const k = `${Math.floor(i.x / TILE)},${Math.floor(i.z / TILE)}`; (by.get(k) ?? by.set(k, []).get(k)!).push(i); }
    const n = this.raw.length; if (!n) return; this.mats = new Float32Array(n * 16); this.cols = new Float32Array(n * 3); let o = 0;
    for (const [k, l] of by) { const [i, j] = k.split(',').map(Number), from = o; let lo = 1e9, hi = -1e9; for (const q of l) { this.mats.set(q.m, o * 16); this.cols.set(q.c, o * 3); o++; lo = Math.min(lo, q.y); hi = Math.max(hi, q.y); }
      this.tiles.push({ x: (i + 0.5) * TILE, z: (j + 0.5) * TILE, r: TILE * 0.72 + (hi - lo) / 2 + 14, from, to: o, yMid: (lo + hi) / 2 + 6 }); }
    this.raw = [];
    let most = 0; for (const t of this.tiles) { let c = 0; for (const u of this.tiles) if (Math.hypot(u.x - t.x, u.z - t.z) < Math.max(this.sp.reach * detail.plants, this.shadeR) + TILE) c += u.to - u.from; most = Math.max(most, c); }
    const p = this.sp.full[this.v], make = (g: THREE.BufferGeometry, m: THREE.Material, cap: number, sh: boolean) => { const im = new THREE.InstancedMesh(g, m, Math.max(1, cap)); im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, cap) * 3), 3); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false; im.castShadow = sh; im.receiveShadow = true; im.count = 0; group.add(im); return im; };
    this.near.push(make(p.leaf, leaf, most, false)); if (p.wood) this.near.push(make(p.wood, F.barkMaterial(p.bark!, p.tint), most, false));
    if (this.sp.far) { this.far = make(this.sp.far[this.v], leaf, n, false); this.far.receiveShadow = false; }
    if (this.sp.far && this.sp.shadow) { // a simple copy of the tree that is only ever seen by the sun
      const sh = this.shade = make(this.sp.far[this.v], leaf, most, true); sh.onBeforeShadow = () => { sh.count = this.shadeN; }; sh.onAfterShadow = () => { sh.count = 0; };
    }
    if (this.sp.speck) { this.dots = make(this.sp.speck[this.v], leaf, n, false); this.dots.receiveShadow = false; }
  }
  update(cam: THREE.Vector3, fr: THREE.Frustum, scale: number, farLimit: number) {
    let a = 0, b = 0, e = 0; const s = new THREE.Sphere(), reach = this.sp.reach * scale;
    for (const t of this.tiles) {
      const d = Math.hypot(t.x - cam.x, t.z - cam.z); s.center.set(t.x, t.yMid, t.z); s.radius = t.r;
      if (d < reach) { // kept all round (not just in view), because trees behind still throw shadows forward
        if (d > 85 && !fr.intersectsSphere(s)) continue;
        const cap = this.near[0].instanceMatrix.count, to = Math.min(t.to, t.from + cap - a); if (to <= t.from) continue;
        for (const m of this.near) { m.instanceMatrix.array.set(this.mats.subarray(t.from * 16, to * 16), a * 16); m.instanceColor!.array.set(this.cols.subarray(t.from * 3, to * 3), a * 3); } a += to - t.from;
      } else if (this.dots && d > reach + 150 * scale) { if (d < farLimit && fr.intersectsSphere(s)) { this.dots.instanceMatrix.array.set(this.mats.subarray(t.from * 16, t.to * 16), e * 16); this.dots.instanceColor!.array.set(this.cols.subarray(t.from * 3, t.to * 3), e * 3); e += t.to - t.from; } }
      else if (this.far && d < farLimit && fr.intersectsSphere(s)) { this.far.instanceMatrix.array.set(this.mats.subarray(t.from * 16, t.to * 16), b * 16); this.far.instanceColor!.array.set(this.cols.subarray(t.from * 3, t.to * 3), b * 3); b += t.to - t.from; }
    }
    if (this.shade) { let k = 0; const cap = this.shade.instanceMatrix.count; for (const t of this.tiles) if (Math.hypot(t.x - cam.x, t.z - cam.z) < this.shadeR) { const to = Math.min(t.to, t.from + cap - k); if (to <= t.from) continue; this.shade.instanceMatrix.array.set(this.mats.subarray(t.from * 16, to * 16), k * 16); k += to - t.from; } this.shadeN = k; this.shade.visible = k > 0; const at = this.shade.instanceMatrix; at.clearUpdateRanges(); at.addUpdateRange(0, k * 16); at.needsUpdate = true; }
    const put = (m: THREE.InstancedMesh, n: number) => { m.count = n; m.visible = n > 0; for (const at of [m.instanceMatrix, m.instanceColor!]) { at.clearUpdateRanges(); at.addUpdateRange(0, n * at.itemSize); at.needsUpdate = true; } };
    for (const m of this.near) put(m, a); if (this.far) put(this.far, b); if (this.dots) put(this.dots, e);
  }
}

export interface Vegetation { group: THREE.Group; count: number; update(cam: THREE.PerspectiveCamera, force?: boolean): void }

export function buildVegetation(lu: LanduseMap, route: Route, height: (x: number, z: number) => number, roadY: (x: number, z: number) => number, opts: { density: number; high: boolean; keepClear?: (x: number, z: number) => boolean }): Vegetation {
  const group = new THREE.Group(), leaf = F.leafMaterial(opts.high), T = F.T;
  const two = (f: (l: 0 | 1, s: number) => F.Plant, reach: number, sp: [Parameters<typeof F.speck>[0], number, number]): Species => ({ speck: [F.speck(...sp, 11), F.speck(...sp, 29)], full: [f(0, 11), f(0, 29)], far: [F.oneDraw(f(1, 11)), F.oneDraw(f(1, 29))], reach, shadow: true });
  const low = (tiles: Parameters<typeof F.lowPlant>[0], size: number, n: number, reach: number, lean = 0.25, shadow = false): Species => ({ full: [F.lowPlant(tiles, size, n, 5, lean), F.lowPlant(tiles, size, n, 8, lean)], reach, shadow });
  const species: Record<Kind, Species> = {
    giant: two(F.giantTree, 105, ['tree', 22, 6.4]), mid: two(F.midTree, 95, ['tree', 11.5, 3.9]), palm: two(F.coconutPalm, 110, ['palm', 10, 4.6]), banana: two(F.bananaPlant, 70, ['banana', 4, 2.5]), rubber: two(F.rubberTree, 80, ['tree', 11.5, 2.9]), money: two(F.moneyTree, 75, ['tree', 6, 2.4]), bamboo: two(F.bamboo, 80, ['bamboo', 10, 2.6]),
    nettle: low([T.nettle, T.moneyTall, T.nettle], 1.9, 5, 95, 0.3), fern: low([T.fern], 1.35, 5, 60, 0.55), broad: low([T.anthurium, T.calathea], 1.3, 5, 60, 0.45), flower: low([T.flower], 1.2, 4, 60, 0.2), grass: low([T.grass], 0.75, 3, 55, 0.2), tallgrass: low([T.tallGrass], 1.15, 3, 65, 0.2), weed: low([T.weed, T.fern], 0.7, 3, 45, 0.5),
  };
  const fields = Object.fromEntries((Object.keys(species) as Kind[]).map((k) => [k, detail.onePlant ? [new Field(species[k], 0)] : [new Field(species[k], 0), new Field(species[k], 1)]])) as Record<Kind, Field[]>;
  let seed = 12345; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), pos = new THREE.Vector3();
  const put = (k: Kind, x: number, z: number, s: number, tilt = 0.05) => {
    const y = height(x, z); if (Number.isNaN(y) || y < 1.2) return;
    q.setFromEuler(e.set((rnd() - 0.5) * tilt * 2, rnd() * Math.PI * 2, (rnd() - 0.5) * tilt * 2)); m4.compose(pos.set(x, y - 0.08, z), q, sc.set(s * (0.92 + rnd() * 0.16), s, s * (0.92 + rnd() * 0.16)));
    const t = rnd(), l = 0.78 + rnd() * 0.4; fields[k][rnd() < 0.5 || detail.onePlant ? 0 : 1].add(m4, [l * (0.82 + t * 0.42), l, l * (0.95 - t * 0.3)]);
  };
  // ---- the hillside, on a jittered grid
  const step = 5, x1 = lu.x0 + lu.w * lu.res, z1 = lu.z0 + lu.h * lu.res;
  for (let z = lu.z0; z < z1; z += step) for (let x = lu.x0; x < x1; x += step) {
    const px = x + rnd() * step, pz = z + rnd() * step, code = lu.at(px, pz), clear = lu.clearance(px, pz), dr = lu.distToRoad(px, pz), r = rnd();
    if (clear < 3 || code === LU.water || code === LU.building || code === LU.parking || dr < 6.2 || opts.keepClear?.(px, pz)) continue;
    const near = dr < 55 ? 1 : dr < 200 ? 0.5 : 0.2, big = dr < 200 ? 1 : 1.35;
    // on the downhill side keep things low, so the views over Chalong Bay stay open
    const below = dr < 90 ? roadY(px, pz) - height(px, pz) : 0, view = below > 5 ? Math.max(0.12, 1 - (below - 5) / 20) : 1, n = fbm(px / 60, pz / 60);
    let k: Kind | null = null, p = 0;
    switch (code) {
      case LU.jungle: case LU.forest: p = (0.5 + n * 0.5) * near * (view < 1 ? 0.75 : 1);
        if (dr < 11) k = r < 0.30 ? 'money' : r < 0.52 ? 'banana' : r < 0.70 ? 'palm' : r < 0.80 ? 'bamboo' : 'mid';
        else k = r < 0.14 ? 'palm' : r < 0.21 ? 'bamboo' : r < 0.30 ? 'money' : r < 0.36 ? 'banana' : r < 0.66 ? 'mid' : 'giant';
        if (view < 1 && (k === 'giant' || k === 'mid' || k === 'bamboo')) k = r < 0.42 ? 'palm' : view < 0.6 ? 'banana' : 'money';
        break;
      case LU.farm: p = 0.55 * near; k = r < 0.62 ? 'rubber' : r < 0.82 ? 'palm' : 'banana'; break;
      case LU.residential: p = 0.2 * Math.max(near, 0.5); k = r < 0.45 ? 'palm' : r < 0.62 ? 'banana' : r < 0.82 ? 'mid' : 'money'; break;
      case LU.grass: p = 0.07; k = r < 0.5 ? 'palm' : 'mid'; break;
      case LU.verge: p = dr < 9 ? 0.10 : 0.42; k = r < 0.3 ? 'money' : r < 0.5 ? 'banana' : r < 0.78 ? 'palm' : 'mid'; break;
      default: p = 0;
    }
    if (k && rnd() < p) {
      let fx = px, fz = pz; if (k === 'rubber') { fx = Math.round(px / 7) * 7; fz = Math.round(pz / 5) * 5; if (lu.clearance(fx, fz) < 3.5) k = null; }
      // crowns must not hang through the road: big trees stand further back
      if (k === 'giant' && dr < 13) k = 'mid'; if (k) put(k, fx, fz, (0.78 + rnd() * 0.5) * big, 0.04);
    }
    // undergrowth close to the road, thick under the trees
    if (dr < 48 && (code === LU.jungle || code === LU.forest || code === LU.verge || code === LU.farm)) {
      const c = Math.round((dr < 22 ? 5 : 2) * opts.density + rnd());
      for (let i = 0; i < c; i++) { const ux = px + (rnd() - 0.5) * 6, uz = pz + (rnd() - 0.5) * 6; if (lu.clearance(ux, uz) < 2 || lu.distToRoad(ux, uz) < 5.5) continue; const u = rnd(); put(u < 0.28 ? 'nettle' : u < 0.52 ? 'fern' : u < 0.72 ? 'broad' : u < 0.77 ? 'flower' : u < 0.9 ? 'tallgrass' : 'weed', ux, uz, 0.7 + rnd() * 0.8, 0.15); }
    }
  }
  // ---- the verge itself: grass and weeds in drifts, right up to the broken edge of the tarmac
  const half = route.width / 2, P = new THREE.Vector3(), R = new THREE.Vector3();
  for (let s = 6; s < route.length; s += 0.5 / opts.density) {
    route.pointAt(s, P); route.rightAt(s, R); const town = s > 4300;
    for (const sd of [-1, 1]) {
      const drift = fbm(s / 9 + sd * 40, sd * 7); if (rnd() > (town ? 0.10 : 0.25 + drift * 1.1)) continue;
      const off = half + 0.55 + Math.pow(rnd(), 1.5) * (town ? 1.2 : 3.6), x = P.x + R.x * sd * off, z = P.z + R.z * sd * off;
      if (lu.distToRoad(x, z) < 0.1 && lu.at(x, z) !== LU.mainRoad && lu.at(x, z) !== LU.verge) continue; const c = lu.at(x, z); if (c === LU.sideRoad || c === LU.building || c === LU.parking || opts.keepClear?.(x, z)) continue;
      const u = rnd(); put(u < 0.62 ? 'grass' : u < 0.82 ? 'tallgrass' : u < 0.93 ? 'weed' : u < 0.97 ? 'fern' : 'flower', x, z, 0.55 + rnd() * 0.65, 0.12);
    }
  }
  let count = 0; const all = Object.values(fields).flat(); for (const f of all) { count += f.count; f.finish(group, leaf); }
  const last = new THREE.Vector3(1e9, 0, 0), lastQ = new THREE.Quaternion(), wide = new THREE.PerspectiveCamera(), fr = new THREE.Frustum(), vp = new THREE.Matrix4();
  return { group, count, update(cam, force) {
    if (!force && last.distanceTo(cam.position) < 6 && lastQ.angleTo(cam.quaternion) < 0.1) return;
    last.copy(cam.position); lastQ.copy(cam.quaternion);
    wide.copy(cam, false); wide.fov = Math.min(120, cam.fov + 22); wide.aspect = cam.aspect * 1.08; wide.near = 0.1; wide.far = 6000; wide.updateProjectionMatrix(); wide.position.copy(cam.position); wide.quaternion.copy(cam.quaternion); wide.updateMatrixWorld(true);
    fr.setFromProjectionMatrix(vp.multiplyMatrices(wide.projectionMatrix, wide.matrixWorldInverse));
    for (const f of all) f.update(cam.position, fr, detail.plants * detail.ease, detail.plantsFar);
  } };
}
