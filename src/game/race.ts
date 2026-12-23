// Race layer: per-rider ground lookup (aware of shortcuts and kickers), rivals, collisions and bumping.
import * as THREE from 'three';
import { detail } from '../core/detail';
import { Bike, TRICKS, type Ground } from './bike';
import { curvature, drive, type AiStyle } from './ai';
import type { Controls } from './input';
import type { Route } from '../core/route';
import type { Shortcut } from './track';
import { newFight, resetFight, swingPose, type Fight } from './fight';
export { resetFight };
import { buildRider, type RiderModel, type RiderColours } from '../models/rider';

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
  ai?: AiStyle; cut?: Shortcut | null; cutP?: number; push?: number; bumpCool: number; finished?: number; tuck: boolean; anim: Anim; fight: Fight; voice: 'm' | 'f';
}
/** Smoothed movement of the body and suspension. */
export interface Anim { comp: number; cv: number; vy: number; crouch: number; air: number; tuck: number; steer: number; shift: number; trick: number; lean: number; slide: number; down: number }
const still = (): Anim => ({ comp: 0, cv: 0, vy: 0, crouch: 0, air: 0, tuck: 0, steer: 0, shift: 0, trick: 0, lean: 0, slide: 0, down: 1 });

export const RIVALS: { name: string; colours: RiderColours; style: AiStyle; hair?: boolean }[] = [
  { name: 'Nok', hair: true, colours: { jersey: 0xe0218a, pants: 0x111111, helmet: 0xffffff, frame: 0x111111, accent: 0xe0218a, name: 'Nok', number: 7, skin: 0xb98058 }, style: { skill: 1.04, aggression: 0.8, lineOffset: -0.6, cornerSpeed: 9 } },
  { name: 'Lek', colours: { jersey: 0x1e4fc4, pants: 0x0d2b4a, helmet: 0x1e4fc4, frame: 0xffffff, accent: 0xffd400, name: 'Lek', number: 11, skin: 0xb07a50 }, style: { skill: 1.0, aggression: 0.4, lineOffset: 0.5, cornerSpeed: 9 } },
  { name: 'Dee', colours: { jersey: 0x2e7d32, pants: 0x333333, helmet: 0x111111, frame: 0x2e7d32, accent: 0xffffff, name: 'Dee', number: 23, skin: 0x6b4128 }, style: { skill: 0.97, aggression: 0.7, lineOffset: 0, cornerSpeed: 9 } },
  { name: 'Marcus', colours: { jersey: 0xf4f4f4, pants: 0x222222, helmet: 0xd32f2f, frame: 0xd32f2f, accent: 0x111111, name: 'Marcus', number: 4, skin: 0xe0b08c }, style: { skill: 0.94, aggression: 0.3, lineOffset: -0.9, cornerSpeed: 9 } },
  { name: 'Ploy', hair: true, colours: { jersey: 0x8e24aa, pants: 0x222222, helmet: 0xffc400, frame: 0x8e24aa, accent: 0xffc400, name: 'Ploy', number: 88, skin: 0xc08a5e }, style: { skill: 0.9, aggression: 0.5, lineOffset: 0.9, cornerSpeed: 9 } },
  { name: 'Tiger', colours: { jersey: 0xf26a12, pants: 0x141414, helmet: 0x141414, frame: 0xf26a12, accent: 0x141414, name: 'Tiger', number: 99, skin: 0xb07a50 }, style: { skill: 1.02, aggression: 0.95, lineOffset: 1.7, cornerSpeed: 9 } },
  { name: 'Jaz', hair: true, colours: { jersey: 0x151517, pants: 0x151517, helmet: 0x37d67a, frame: 0x37d67a, accent: 0x37d67a, name: 'Jaz', number: 16, skin: 0x8a5a38 }, style: { skill: 0.99, aggression: 0.85, lineOffset: -1.8, cornerSpeed: 9 } },
  { name: 'Big Ron', colours: { jersey: 0x7a1420, pants: 0x20242c, helmet: 0xe8e2d2, frame: 0x30343c, accent: 0xe8c46a, name: 'Big Ron', number: 55, skin: 0xe6b794 }, style: { skill: 0.93, aggression: 1.0, lineOffset: 1.2, cornerSpeed: 9 } },
  { name: 'Fern', hair: true, colours: { jersey: 0xe8dcc0, pants: 0x5a3b22, helmet: 0x2f6b4a, frame: 0xc8502a, accent: 0x2f6b4a, name: 'Fern', number: 3, skin: 0xe2b08c }, style: { skill: 1.0, aggression: 0.35, lineOffset: -1.3, cornerSpeed: 9 } },
  { name: 'Boom', colours: { jersey: 0xffd21f, pants: 0x1c1c1c, helmet: 0xe03020, frame: 0x1c1c1c, accent: 0xe03020, name: 'Boom', number: 66, skin: 0xa87048 }, style: { skill: 0.96, aggression: 0.9, lineOffset: 2.1, cornerSpeed: 9 } },
  { name: 'Kwame', colours: { jersey: 0x0f6e4a, pants: 0x101010, helmet: 0xf2c21a, frame: 0xf2c21a, accent: 0xc8201e, name: 'Kwame', number: 10, skin: 0x4a2c1c }, style: { skill: 1.03, aggression: 0.6, lineOffset: -2.2, cornerSpeed: 9 } },
  { name: 'Suki', hair: true, colours: { jersey: 0xff6f61, pants: 0x2a2a34, helmet: 0xffffff, frame: 0x2a2a34, accent: 0xffffff, name: 'Suki', number: 42, skin: 0xe4ba96 }, style: { skill: 0.95, aggression: 0.65, lineOffset: 0.2, cornerSpeed: 9 } },
  { name: 'Dutch', colours: { jersey: 0xff7f11, pants: 0x1f2f4f, helmet: 0xffffff, frame: 0xff7f11, accent: 0x1f2f4f, name: 'Dutch', number: 14, skin: 0xe8c0a0 }, style: { skill: 0.98, aggression: 0.45, lineOffset: -0.3, cornerSpeed: 9 } },
  { name: 'Mali', hair: true, colours: { jersey: 0xb8e04a, pants: 0x23302a, helmet: 0x23302a, frame: 0xb8e04a, accent: 0xff4fa0, name: 'Mali', number: 21, skin: 0xb98058 }, style: { skill: 0.92, aggression: 0.55, lineOffset: 1.5, cornerSpeed: 9 } },
  { name: 'Spanner', colours: { jersey: 0x5a6068, pants: 0x2a2d32, helmet: 0xff5a1f, frame: 0x5a6068, accent: 0xff5a1f, name: 'Spanner', number: 8, skin: 0xdcae8c }, style: { skill: 0.91, aggression: 0.75, lineOffset: -1.6, cornerSpeed: 9 } },
  // the rest of the big Ultra field
  { name: 'Som', hair: true, colours: { jersey: 0x2fb7c9, pants: 0x14262c, helmet: 0xff8a3d, frame: 0x2fb7c9, accent: 0xff8a3d, name: 'Som', number: 31, skin: 0xb98058 }, style: { skill: 1.01, aggression: 0.5, lineOffset: -2.5, cornerSpeed: 9 } },
  { name: 'Gaz', colours: { jersey: 0x3d2f7a, pants: 0x18181c, helmet: 0xf0f0f0, frame: 0xc9c9d2, accent: 0xffa630, name: 'Gaz', number: 77, skin: 0xe2b494 }, style: { skill: 0.92, aggression: 0.95, lineOffset: 2.4, cornerSpeed: 9 } },
  { name: 'Chai', colours: { jersey: 0xb5562a, pants: 0x2b1a12, helmet: 0xf1dcb4, frame: 0x7a3a1c, accent: 0xf1dcb4, name: 'Chai', number: 18, skin: 0xa87048 }, style: { skill: 0.99, aggression: 0.6, lineOffset: 0.8, cornerSpeed: 9 } },
  { name: 'Bex', hair: true, colours: { jersey: 0xf5f0e6, pants: 0x1f1f24, helmet: 0xd81e5b, frame: 0xd81e5b, accent: 0x1f1f24, name: 'Bex', number: 5, skin: 0xe8c2a2 }, style: { skill: 1.0, aggression: 0.7, lineOffset: -0.2, cornerSpeed: 9 } },
  { name: 'Otto', colours: { jersey: 0x222831, pants: 0x222831, helmet: 0xd7ff3e, frame: 0xd7ff3e, accent: 0xd7ff3e, name: 'Otto', number: 60, skin: 0xe4bd9c }, style: { skill: 0.96, aggression: 0.4, lineOffset: 1.0, cornerSpeed: 9 } },
  { name: 'Nina', hair: true, colours: { jersey: 0x6fbf73, pants: 0x3a2a4a, helmet: 0xffffff, frame: 0x3a2a4a, accent: 0xffe066, name: 'Nina', number: 29, skin: 0x7a4c30 }, style: { skill: 0.94, aggression: 0.55, lineOffset: -1.1, cornerSpeed: 9 } },
  { name: 'Turbo', colours: { jersey: 0xd32222, pants: 0xf2f2f2, helmet: 0xd32222, frame: 0xf2c21a, accent: 0xf2f2f2, name: 'Turbo', number: 1, skin: 0xb07a50 }, style: { skill: 1.05, aggression: 0.8, lineOffset: 2.6, cornerSpeed: 9 } },
  { name: 'Pim', hair: true, colours: { jersey: 0xffb3d1, pants: 0x40304a, helmet: 0x7a4fd0, frame: 0x7a4fd0, accent: 0xffffff, name: 'Pim', number: 12, skin: 0xc08a5e }, style: { skill: 0.9, aggression: 0.45, lineOffset: 0.4, cornerSpeed: 9 } },
];

export function makeRider(name: string, colours: RiderColours, route: Route, cuts: Shortcut[], height: (x: number, z: number) => number, ai?: AiStyle, o: { near?: boolean; ponytail?: boolean } = {}): Rider {
  return { name, bike: new Bike(), model: buildRider(colours, o), ground: makeGround(route, cuts, height), ai, bumpCool: 0, tuck: false, anim: still(), fight: newFight(), voice: o.ponytail ? 'f' : 'm' };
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
  // rivals who have dropped back use their own boost on the straights, so the pack stays in the race
  b.boost = Math.min(1, b.boost + 1 / 120 * 0.035); if (leaderGap < -18 && b.boost > 0.25 && Math.abs(curvature(route, b.s + 20)) < 0.012) rd.push = 1; if (b.boost < 0.03 || c.brake > 0) rd.push = 0; c.boost = !!rd.push;
  c.bump = st.aggression > 0.6 && Math.random() < 0.004;
  return c;
}

/** Rider-on-rider contact, and the bump move (shoulder barge sideways). */
export function riderContacts(riders: Rider[], controls: Controls[], dt: number, onBump: (a: Rider, b: Rider) => void) {
  for (const r of riders) r.bumpCool = Math.max(0, r.bumpCool - dt);
  for (let i = 0; i < riders.length; i++) for (let j = i + 1; j < riders.length; j++) {
    const a = riders[i].bike, b = riders[j].bike;
    const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz);
    if (d > 2.4 || a.crashed > 0 || b.crashed > 0 || Math.abs(a.pos.y - b.pos.y) > 1.5) continue;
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
      ry.fight.guts -= 0.16; ry.fight.flinch = 0.6; ry.fight.flinchSide = nx * sgn * ry.bike.right.x + nz * sgn * ry.bike.right.z >= 0 ? 1 : -1;
      rx.bumpCool = 0.9;
      onBump(rx, ry);
    }
  }
}

export function updateModel(r: Rider, dt = 1 / 60, cam?: THREE.Vector3, top?: (x: number, z: number, hint: number) => number) {
  const b = r.bike, a = r.anim, p = r.model.pose, ease = (k: number) => 1 - Math.exp(-dt * k), sp = b.speed;
  // suspension: a damped spring pushed by the ground coming up at the wheels
  const vy = b.onGround ? THREE.MathUtils.clamp(b.vel.y, -12, 12) : a.vy, push = b.onGround ? (vy - a.vy) / Math.max(dt, 1 / 240) : -12; a.vy = b.onGround ? vy : b.vel.y;
  const rough = b.onGround ? (Math.random() - 0.5) * (6 + b.offRoad * 60) * Math.min(1, sp / 14) : 0;
  for (let i = 0; i < 2; i++) { const h = dt / 2; a.cv += (THREE.MathUtils.clamp(push * 0.35, -20, 60) + rough - a.comp * 420 - a.cv * 24) * h; a.comp += a.cv * h; } a.comp = THREE.MathUtils.clamp(a.comp, -0.025, 0.13);
  const inTrick = b.trick, u = inTrick ? inTrick.t / inTrick.dur : 0, hold = inTrick ? THREE.MathUtils.smoothstep(u, 0, 0.3) * (1 - THREE.MathUtils.smoothstep(u, 0.72, 1)) : 0;
  a.trick = inTrick ? hold : 0; const steerNow = -b.yaw; void steerNow;
  a.crouch += ((b.onGround ? Math.min(1, a.comp * 9 + b.offRoad * 0.35 + (b.drift ? 0.45 : 0)) : 0.25) - a.crouch) * ease(9); a.air += ((b.onGround ? 0 : 1) - a.air) * ease(8); a.tuck += ((r.tuck && b.onGround && !b.drift ? 1 : 0) - a.tuck) * ease(5);
  a.lean += (b.lean * (b.onGround ? 1.25 : 0.6) + b.drift * 0.18 - a.lean) * ease(10); a.shift += (THREE.MathUtils.clamp(-b.lean * 0.9, -1, 1) - a.shift) * ease(7);
  const slip = Math.atan2(b.vel.x * b.right.x + b.vel.z * b.right.z, Math.max(3, b.vel.x * b.fwd.x + b.vel.z * b.fwd.z)); a.steer += (THREE.MathUtils.clamp(b.lean * 0.55 / (1 + sp * 0.06) + slip * 0.9, -0.5, 0.5) - a.steer) * ease(10);
  // stand both wheels on the road you can see, front and back, so neither one sinks in or floats
  let y = b.pos.y, pitch = b.pitch; a.down += ((b.onGround ? 1 : 0) - a.down) * ease(b.onGround ? 40 : 16);
  if (top && a.down > 0.01 && (r.model.root.visible || r.model.solo)) { const L = 0.62, at = (k: number) => top(b.pos.x + b.fwd.x * k, b.pos.z + b.fwd.z * k, b.s), m = at(0), lim = (v: number) => THREE.MathUtils.clamp(v, m - 0.55, m + 0.55), f = lim(at(L)), k = lim(at(-L)); y += ((f + k) / 2 - y) * a.down; pitch += (-Math.atan2(f - k, 2 * L) - pitch) * a.down; }
  p.yaw = b.yaw; p.lean = a.lean; p.pitch = pitch; p.spin = b.wheelSpin; p.pedal = b.pedalPhase; p.tuck = a.tuck; p.steer = a.steer; p.crouch = a.crouch; p.air = a.air; p.comp = Math.max(-0.02, a.comp); p.shift = a.shift; p.look = -a.lean * 0.35;
  p.trickKind = inTrick ? TRICKS[inTrick.kind].id : 0; p.trick = a.trick; p.roll = inTrick?.kind === 'table' ? hold * 1.0 : 0; p.flip = inTrick?.kind === 'flip' ? -THREE.MathUtils.smootherstep(u, 0, 1) * Math.PI * 2 : 0;
  const w = r.fight, sw = swingPose(w.swing), kick = w.swing?.kind === 'kick', mix = (k: number, v: number, rate: number) => k + (v - k) * ease(rate);
  p.side = w.swing ? w.swing.side : p.side; p.punch = kick ? 0 : sw.out; p.punchWind = kick ? 0 : sw.wind; p.kick = kick ? Math.max(0, sw.out + sw.wind * 0.35) : 0; p.flinch = mix(p.flinch, w.flinch, 22); p.fallSide = w.fall > 0 ? w.fallSide : w.flinchSide; p.fall = w.fall > 0 ? THREE.MathUtils.clamp(1 - w.fall / w.fallDur, 0.001, 1) : 0;
  p.fist = mix(p.fist, w.shout > 0.5 && !w.swing && w.fall <= 0 ? 1 : 0, 12); p.shake = p.fist ? Math.sin(performance.now() / 45) : 0;
  const d = cam ? cam.distanceTo(b.pos) : 0; r.model.root.position.set(b.pos.x, y, b.pos.z); if (d > 14 && !r.model.root.visible) return; // nobody can see this one
  r.model.setLod(!!r.model.solo || d < detail.riderNear * detail.ease, d > detail.riderParts, d < detail.riderShade * detail.ease, detail.wholeShade || !!r.model.solo); r.model.apply();
}
