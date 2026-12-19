// Race layer: per-rider ground lookup (aware of shortcuts and kickers), rivals, collisions and bumping.
import * as THREE from 'three';
import { Bike, type Ground } from './bike';
import { drive, type AiStyle } from './ai';
import type { Controls } from './input';
import type { Route } from '../core/route';
import type { Shortcut } from './track';
import { buildRider, poseRider, type RiderModel, type RiderColours } from '../models/rider';

const V = new THREE.Vector3();

/** Each rider needs its own ground (the route search keeps a hint of where it was). */
export function makeGround(route: Route, cuts: Shortcut[], height: (x: number, z: number) => number): Ground & { inCut: () => Shortcut | null; reset: () => void } {
  let hint = -1; let cut: Shortcut | null = null;
  const halfWidth = route.width / 2;
  return {
    height,
    inCut: () => cut,
    reset: () => { hint = -1; cut = null; },
    onRoad(x, z) {
      V.set(x, 0, z);
      cut = null;
      for (const c of cuts) {
        if (hint >= 0 && (hint < c.a - 30 || hint > c.b + 30)) continue;
        const p = c.route.project(V);
        if (p.dist < c.halfW + 1.2 && p.s > 1 && p.s < c.route.length - 1) {
          cut = c;
          const s = c.a + ((c.b - c.a) * p.s) / c.route.length;
          hint = s;
          return { lateral: halfWidth + 0.5, s, halfWidth }; // packed dirt: a touch slower than tarmac
        }
      }
      const p = route.project(V, hint);
      hint = p.s;
      return { lateral: p.lateral, s: p.s, halfWidth };
    },
  };
}

// --------------------------------------------------------------------------- static obstacles
type Ob = { kind: 'circle'; x: number; z: number; r: number } | { kind: 'seg'; ax: number; az: number; bx: number; bz: number } | { kind: 'poly'; poly: [number, number][] };

export class Obstacles {
  private cells = new Map<number, Ob[]>();
  private readonly C = 12;
  private key(i: number, j: number) { return (i + 5000) * 10007 + (j + 5000); }
  private add(o: Ob, x0: number, z0: number, x1: number, z1: number) {
    for (let i = Math.floor(x0 / this.C); i <= Math.floor(x1 / this.C); i++) for (let j = Math.floor(z0 / this.C); j <= Math.floor(z1 / this.C); j++) {
      const k = this.key(i, j); let l = this.cells.get(k); if (!l) this.cells.set(k, (l = [])); l.push(o);
    }
  }
  addCircle(x: number, z: number, r: number) { this.add({ kind: 'circle', x, z, r }, x - r, z - r, x + r, z + r); }
  addSeg(ax: number, az: number, bx: number, bz: number) { this.add({ kind: 'seg', ax, az, bx, bz }, Math.min(ax, bx), Math.min(az, bz), Math.max(ax, bx), Math.max(az, bz)); }
  addPoly(poly: [number, number][]) {
    const xs = poly.map((p) => p[0]), zs = poly.map((p) => p[1]);
    this.add({ kind: 'poly', poly }, Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs));
  }

  /** Push a rider (radius r) out of anything it overlaps. Returns the hardest impact speed (m/s into the obstacle). */
  resolve(b: Bike, r = 0.45): number {
    const l = this.cells.get(this.key(Math.floor(b.pos.x / this.C), Math.floor(b.pos.z / this.C)));
    if (!l) return 0;
    let worst = 0;
    for (const o of l) {
      let nx = 0, nz = 0, pen = 0;
      if (o.kind === 'circle') {
        const dx = b.pos.x - o.x, dz = b.pos.z - o.z, d = Math.hypot(dx, dz);
        if (d >= o.r + r || d < 1e-6) continue;
        nx = dx / d; nz = dz / d; pen = o.r + r - d;
      } else if (o.kind === 'seg') {
        const [cx, cz] = closest(b.pos.x, b.pos.z, o.ax, o.az, o.bx, o.bz);
        const dx = b.pos.x - cx, dz = b.pos.z - cz, d = Math.hypot(dx, dz);
        if (d >= r + 0.1 || d < 1e-6) continue;
        nx = dx / d; nz = dz / d; pen = r + 0.1 - d;
      } else {
        // inside the footprint, or within r of an edge
        const p = o.poly; let best = Infinity, cx = 0, cz = 0;
        for (let a = 0, c = p.length - 1; a < p.length; c = a++) {
          const [qx, qz] = closest(b.pos.x, b.pos.z, p[c][0], p[c][1], p[a][0], p[a][1]);
          const d = Math.hypot(b.pos.x - qx, b.pos.z - qz); if (d < best) { best = d; cx = qx; cz = qz; }
        }
        const inside = pip(p, b.pos.x, b.pos.z);
        if (!inside && best >= r) continue;
        if (best < 1e-6) continue;
        nx = (b.pos.x - cx) / best; nz = (b.pos.z - cz) / best;
        if (inside) { nx = -nx; nz = -nz; pen = best + r; } else pen = r - best;
      }
      b.pos.x += nx * pen; b.pos.z += nz * pen;
      const vn = b.vel.x * nx + b.vel.z * nz;
      if (vn < 0) {
        b.vel.x -= nx * vn * 1.25; b.vel.z -= nz * vn * 1.25;
        b.vel.x *= 0.92; b.vel.z *= 0.92;
        worst = Math.max(worst, -vn);
      }
    }
    return worst;
  }
}

function closest(px: number, pz: number, ax: number, az: number, bx: number, bz: number): [number, number] {
  const dx = bx - ax, dz = bz - az;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1)));
  return [ax + dx * t, az + dz * t];
}
function pip(p: [number, number][], x: number, z: number) {
  let c = false;
  for (let a = 0, b = p.length - 1; a < p.length; b = a++) { const [xa, za] = p[a], [xb, zb] = p[b]; if ((za > z) !== (zb > z) && x < ((xb - xa) * (z - za)) / (zb - za) + xa) c = !c; }
  return c;
}

// --------------------------------------------------------------------------- riders
export interface Rider {
  name: string; bike: Bike; model: RiderModel; ground: ReturnType<typeof makeGround>;
  ai?: AiStyle; cut?: Shortcut | null; cutP?: number; bumpCool: number; finished?: number; tuck: boolean;
}

export const RIVALS: { name: string; colours: RiderColours; style: AiStyle }[] = [
  { name: 'Nok', colours: { jersey: 0xe0218a, pants: 0x111111, helmet: 0xffffff, frame: 0x111111, accent: 0xe0218a }, style: { skill: 1.04, aggression: 0.8, lineOffset: -0.6, cornerSpeed: 9 } },
  { name: 'Lek', colours: { jersey: 0x1e88e5, pants: 0x0d2b4a, helmet: 0x1e88e5, frame: 0xffffff, accent: 0xffd400 }, style: { skill: 1.0, aggression: 0.4, lineOffset: 0.5, cornerSpeed: 9 } },
  { name: 'Dee', colours: { jersey: 0x2e7d32, pants: 0x333333, helmet: 0x111111, frame: 0x2e7d32, accent: 0xffffff }, style: { skill: 0.97, aggression: 0.7, lineOffset: 0.0, cornerSpeed: 9 } },
  { name: 'Marcus', colours: { jersey: 0xffffff, pants: 0x222222, helmet: 0xd32f2f, frame: 0xd32f2f, accent: 0x111111 }, style: { skill: 0.94, aggression: 0.3, lineOffset: -0.9, cornerSpeed: 9 } },
  { name: 'Ploy', colours: { jersey: 0x8e24aa, pants: 0x222222, helmet: 0xffc400, frame: 0x8e24aa, accent: 0xffc400 }, style: { skill: 0.9, aggression: 0.5, lineOffset: 0.9, cornerSpeed: 9 } },
];

export function makeRider(name: string, colours: RiderColours, route: Route, cuts: Shortcut[], height: (x: number, z: number) => number, ai?: AiStyle): Rider {
  return { name, bike: new Bike(), model: buildRider(colours), ground: makeGround(route, cuts, height), ai, bumpCool: 0, tuck: false };
}

/** AI controls, including taking a shortcut when this rider likes them. */
export function aiControls(rd: Rider, route: Route, cuts: Shortcut[], leaderGap: number, avoid?: (b: Bike, line: number) => number): Controls {
  const b = rd.bike, st = rd.ai!;
  // mild rubber band: ease off when far ahead of the player, push when far behind
  const band = THREE.MathUtils.clamp(1 - leaderGap / 2500, 0.93, 1.06);
  const style = { ...st, skill: st.skill * band };
  if (!rd.cut) {
    const c = cuts.find((c) => b.s > c.a - 4 && b.s < c.a + 2);
    if (c && st.aggression >= 0.5) { rd.cut = c; rd.cutP = 0; }
  }
  if (rd.cut) {
    const c = rd.cut;
    const pr = c.route.project(b.pos);
    rd.cutP = pr.s;
    if (pr.s > c.route.length - 3 || pr.dist > 8) { rd.cut = null; return drive(b, route, style); }
    const target = c.route.pointAt(Math.min(c.route.length, pr.s + 5 + b.speed * 0.4));
    let err = Math.atan2(target.x - b.pos.x, target.z - b.pos.z) - b.yaw;
    err = Math.atan2(Math.sin(err), Math.cos(err));
    const sp = b.speed;
    return { steer: THREE.MathUtils.clamp(-err * 2.8, -1, 1), pedal: sp < 9 ? 1 : 0, brake: sp > 13 ? 0.6 : 0, tuck: false, bump: false, pause: false, restart: false, confirm: false };
  }
  const c = drive(b, route, style, avoid?.(b, style.lineOffset) ?? 0);
  c.bump = st.aggression > 0.6 && Math.random() < 0.004;
  return c;
}

/** Rider-on-rider contact, and the bump move (shoulder barge sideways). */
export function riderContacts(riders: Rider[], controls: Controls[], dt: number, onBump: (a: Rider, b: Rider) => void) {
  for (const r of riders) r.bumpCool = Math.max(0, r.bumpCool - dt);
  for (let i = 0; i < riders.length; i++) for (let j = i + 1; j < riders.length; j++) {
    const a = riders[i].bike, b = riders[j].bike;
    const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz);
    if (d > 2.4 || Math.abs(a.pos.y - b.pos.y) > 1.5) continue;
    const nx = dx / (d || 1), nz = dz / (d || 1);
    if (d < 1.0) {
      const pen = (1.0 - d) / 2;
      a.pos.x -= nx * pen; a.pos.z -= nz * pen; b.pos.x += nx * pen; b.pos.z += nz * pen;
      const rv = (b.vel.x - a.vel.x) * nx + (b.vel.z - a.vel.z) * nz;
      if (rv < 0) { a.vel.x += nx * rv * 0.5; a.vel.z += nz * rv * 0.5; b.vel.x -= nx * rv * 0.5; b.vel.z -= nz * rv * 0.5; }
    }
    // bump: the barger shoves the other sideways (only alongside, not from behind)
    for (const [x, y, sgn] of [[i, j, 1], [j, i, -1]] as const) {
      const rx = riders[x], ry = riders[y];
      if (!controls[x].bump || rx.bumpCool > 0 || rx.bike.crashed > 0) continue;
      const along = Math.abs(nx * rx.bike.fwd.x + nz * rx.bike.fwd.z) * d;
      if (along > 1.6) continue;
      ry.bike.vel.x += nx * sgn * 4.5; ry.bike.vel.z += nz * sgn * 4.5;
      rx.bike.vel.x -= nx * sgn * 1.2; rx.bike.vel.z -= nz * sgn * 1.2;
      ry.bike.yaw += (Math.random() - 0.5) * 0.25;
      if (ry.bike.speed > 14 && Math.random() < 0.35) ry.bike.crashed = 1.4;
      rx.bumpCool = 0.9;
      onBump(rx, ry);
    }
  }
}

export function updateModel(r: Rider) {
  const b = r.bike;
  poseRider(r.model, b.yaw, b.lean, b.pitch, b.wheelSpin, b.pedalPhase, r.tuck);
  r.model.root.position.copy(b.pos);
  // crashed riders tip over
  r.model.root.rotation.z = b.crashed > 0 ? Math.min(1.3, (1.6 - b.crashed) * 3) : 0;
}
