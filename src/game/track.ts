// Gameplay features laid onto the real road: dirt shortcuts across hairpins, and kicker ramps.
import * as THREE from 'three';
import type { GameData } from '../core/data';
import { carveTrack, groundHeight } from '../core/data';
import { Route } from '../core/route';
import type { LanduseMap } from '../world/landuse';
import { LU } from '../world/landuse';

export interface Shortcut { a: number; b: number; route: Route; halfW: number }
export interface Kicker { x: number; z: number; dirX: number; dirZ: number; len: number; halfW: number; h: number }

/**
 * Find hairpins where the road comes back within ~40 m of itself further down, and the straight line
 * between the two points is rideable (no buildings, grade under 45%). Greedy, non-overlapping, best saving first.
 */
export function findShortcuts(_d: GameData, route: Route, lu: LanduseMap, max = 6): Shortcut[] {
  const cands: { a: number; b: number; save: number }[] = [];
  const half = route.width / 2;
  for (let a = 150; a < route.length - 300; a += 6) {
    const pa = route.pointAt(a);
    for (let b = a + 50; b < Math.min(route.length - 150, a + 320); b += 6) {
      const pb = route.pointAt(b);
      const dist = Math.hypot(pb.x - pa.x, pb.z - pa.z);
      const save = b - a - dist;
      if (dist > 90 || dist < 18 || dist > (b - a) * 0.8 || save < 22) continue;
      const drop = pa.y - pb.y;
      if (drop < -1 || drop / dist > 0.42) continue;
      // clear line: no buildings, off the race road in between, and no deep trench or tall fill
      let ok = true;
      for (let t = 0.1; t <= 0.9 && ok; t += 0.05) {
        const x = pa.x + (pb.x - pa.x) * t, z = pa.z + (pb.z - pa.z) * t;
        const dev = groundHeight(_d, x, z) - (pa.y + (pb.y - pa.y) * t);
        if (lu.at(x, z) === LU.building || lu.distToRoad(x, z) < half + 3 || Math.abs(dev) > 7) ok = false;
      }
      if (ok) cands.push({ a, b, save });
    }
  }
  cands.sort((p, q) => q.save - p.save);
  const chosen: { a: number; b: number }[] = [];
  for (const c of cands) {
    if (chosen.length >= max) break;
    if (chosen.some((o) => c.a < o.b + 120 && c.b > o.a - 120)) continue;
    chosen.push(c);
  }
  chosen.sort((p, q) => p.a - q.a);
  return chosen.map(({ a, b }) => {
    const pa = route.pointAt(a), pb = route.pointAt(b);
    const n = Math.max(4, Math.ceil(Math.hypot(pb.x - pa.x, pb.z - pa.z) / 2));
    const pts: number[][] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = pa.x + (pb.x - pa.x) * t, z = pa.z + (pb.z - pa.z) * t;
      // eased profile so the chute meets each road level, steepest in the middle
      const e = t * t * (3 - 2 * t) * 0.7 + t * 0.3;
      const y = pa.y + (pb.y - pa.y) * e;
      pts.push([x, y, z, (Math.hypot(pb.x - pa.x, pb.z - pa.z) * i) / n]);
    }
    return { a, b, route: new Route({ width: 3.6, length: pts[pts.length - 1][3], points: pts as [number, number, number, number][] }), halfW: 1.8 };
  });
}

/** Carve shortcuts into the terrain and clear them of vegetation. Run before the terrain mesh is built. */
export function carveShortcuts(d: GameData, lu: LanduseMap, cuts: Shortcut[]) {
  for (const c of cuts) {
    carveTrack(d.near, c.route.pts, c.halfW + 0.6, 6);
    lu.addTrack(c.route.pts, 6);
  }
  // snap the track to the carved ground so the ribbon sits on it
  for (const c of cuts) for (const p of c.route.pts) p.y = groundHeight(d, p.x, p.z);
}

/** Wooden kickers: a few on long fast straights (one road side) and one in the middle of each long shortcut. */
export function placeKickers(route: Route, cuts: Shortcut[], height: (x: number, z: number) => number): Kicker[] {
  const out: Kicker[] = [];
  const half = route.width / 2;
  let last = -1e9;
  for (let s = 300; s < route.length - 400; s += 10) {
    if (s - last < 420) continue;
    if (cuts.some((c) => s > c.a - 40 && s < c.b + 20)) continue;
    // straight-ish and downhill for 60 m
    const t0 = route.tangentAt(s), t1 = route.tangentAt(s + 60);
    if (t0.x * t1.x + t0.z * t1.z < 0.985) continue;
    const drop = route.pointAt(s).y - route.pointAt(s + 40).y;
    if (drop < 2) continue;
    const side = out.length % 2 ? 1 : -1;
    const p = route.pointAt(s).addScaledVector(route.rightAt(s), side * (half - 1.6));
    out.push({ x: p.x, z: p.z, dirX: t0.x, dirZ: t0.z, len: 3.6, halfW: 1.3, h: 0.9 });
    last = s;
  }
  for (const c of cuts) {
    if (c.route.length < 28) continue;
    const m = c.route.length * 0.45, p = c.route.pointAt(m), t = c.route.tangentAt(m);
    const tl = Math.hypot(t.x, t.z);
    out.push({ x: p.x, z: p.z, dirX: t.x / tl, dirZ: t.z / tl, len: 3.2, halfW: 1.5, h: 1.0 });
  }
  void height;
  return out;
}

/** Extra height a kicker adds at (x, z): a ramp rising along its direction, then a sharp lip. */
export function kickerHeight(ks: Kicker[], x: number, z: number): number {
  for (const k of ks) {
    const dx = x - k.x, dz = z - k.z;
    if (dx * dx + dz * dz > 16) continue;
    const u = dx * k.dirX + dz * k.dirZ + k.len / 2;   // 0 at the foot, len at the lip
    const v = -dx * k.dirZ + dz * k.dirX;
    if (u < 0 || u > k.len || Math.abs(v) > k.halfW) continue;
    const t = u / k.len;
    return k.h * (t * 0.6 + t * t * 0.4); // slight curve up to the lip
  }
  return 0;
}

export function kickerMeshes(ks: Kicker[], height: (x: number, z: number) => number): THREE.Group {
  const g = new THREE.Group();
  const wood = new THREE.MeshLambertMaterial({ color: 0x9a6a3a });
  const stripe = new THREE.MeshLambertMaterial({ color: 0xffd400 });
  for (const k of ks) {
    // wedge: profile in the (u, y) plane extruded across the width
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    for (let i = 1; i <= 8; i++) { const t = i / 8; shape.lineTo(t * k.len, k.h * (t * 0.6 + t * t * 0.4)); }
    shape.lineTo(k.len, 0); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: k.halfW * 2, bevelEnabled: false });
    geo.translate(-k.len / 2, 0, -k.halfW);
    const m = new THREE.Mesh(geo, wood);
    m.rotation.y = Math.atan2(k.dirX, k.dirZ) - Math.PI / 2;
    m.position.set(k.x, height(k.x, k.z) - 0.02, k.z);
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, k.halfW * 2), stripe);
    lip.position.set(k.len / 2 - 0.06, k.h, 0); m.add(lip);
  }
  return g;
}
