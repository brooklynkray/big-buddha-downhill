// Roadside life: shoppers going in and out of the Chalong shops, people strolling the pavements, tourists at the
// elephant camps and the Big Buddha, monks, and staff and customers at the real roadside places.
// Each person loops through a few waypoints (some inside a shop, where they are hidden) and steps aside for bikes.
import * as THREE from 'three';
import { detail } from '../core/detail';
import type { Route } from '../core/route';
import type { BuildingInfo } from './buildings';
import { personGeometry, OUTFITS, PERSON_MAT, PERSON_TIME, type Outfit } from '../models/person';

interface Stop { x: number; z: number; wait: number; hide?: boolean; face?: number }
interface Person { mesh: number; slot: number; x: number; z: number; yaw: number; speed: number; path: Stop[]; i: number; wait: number; phase: number; hidden: boolean; dodge: number }

const rnd = mulberry(20261219);
function mulberry(a: number) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pick = <T>(a: T[]) => a[Math.floor(rnd() * a.length)];

export class Crowd {
  readonly group = new THREE.Group();
  private people: Person[] = [];
  /** two meshes per outfit: full detail close to the camera, simple further away */
  private meshes: THREE.InstancedMesh[] = [];
  private walk: THREE.InstancedBufferAttribute[] = [];
  private used: number[] = [];
  private height: (x: number, z: number) => number;
  private blocked: (x: number, z: number) => boolean;
  private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private p = new THREE.Vector3(); private one = new THREE.Vector3(1, 1, 1);
  private up = new THREE.Vector3(0, 1, 0);

  constructor(o: {
    route: Route; height: (x: number, z: number) => number; buildings: BuildingInfo[]; townFrom: number; density: number;
    landmarks: { kind: string; s: number; pos: THREE.Vector3 }[]; places: { cat: string; s: number; pos: THREE.Vector3 }[];
  }) {
    this.height = o.height;
    const { route } = o, half = route.width / 2;
    const near = o.buildings.filter((b) => Math.abs(b.lateral) < 60);
    this.blocked = (x, z) => near.some((b) => Math.abs(b.poly[0][0] - x) < 60 && Math.abs(b.poly[0][1] - z) < 60 && pip(b.poly, x, z));
    const outfits = [...OUTFITS.tourist, ...OUTFITS.local, ...OUTFITS.monk];
    const plan: { outfit: Outfit; path: Stop[]; speed: number }[] = [];
    const side = (s: number, sign: number, off: number) => route.pointAt(s).addScaledVector(route.rightAt(s), sign * off);
    const add = (kind: 'tourist' | 'local' | 'monk', path: Stop[], speed = 1.1 + rnd() * 0.5) => {
      if (path.some((s) => this.blocked(s.x, s.z) && !s.hide)) return;
      // nobody stands or wanders on the road itself (they would block the riders and the camera)
      if (path.some((s) => route.project(new THREE.Vector3(s.x, 0, s.z)).dist < half + 0.7)) return;
      plan.push({ outfit: pick(OUTFITS[kind]), path, speed });
    };
    const keep = (p: number) => rnd() < p * o.density;

    // Chalong town: a shopper for most shops, walking from the pavement to the shop front and inside, then out again
    for (const b of near) {
      if (!b.shop || b.s < o.townFrom || Math.abs(b.lateral) > 45) continue;
      const sign = Math.sign(b.lateral) || 1;
      for (let k = 0; k < 3; k++) {
        if (!keep(k === 0 ? 0.9 : k === 1 ? 0.6 : 0.4)) continue;
        // the kerb spot: on the pavement, nudged towards the road if a building is in the way
        let kerb = side(b.s + (rnd() - 0.5) * 10, sign, half + 1.6 + rnd() * 1.5);
        for (let tries = 0; tries < 3 && this.blocked(kerb.x, kerb.z); tries++) kerb = side(b.s + (rnd() - 0.5) * 10, sign, half + 0.9 + rnd() * 0.6);
        const door = closestOnPoly(b.poly, kerb.x, kerb.z);
        const dx = door[0] - kerb.x, dz = door[1] - kerb.z, d = Math.hypot(dx, dz);
        if (d < 1.5 || d > 40) continue;
        const inX = door[0] + (dx / d) * 1.0, inZ = door[1] + (dz / d) * 1.0;
        const front = { x: door[0] - (dx / d) * (0.6 + rnd() * 0.8), z: door[1] - (dz / d) * (0.6 + rnd() * 0.8) };
        if (k === 2) {
          // the shopkeeper, standing out front watching the road
          add('local', [{ ...front, wait: 1e9, face: Math.atan2(-dx, -dz) + (rnd() - 0.5) }]);
          continue;
        }
        add(rnd() < 0.55 ? 'local' : 'tourist', [
          { x: kerb.x, z: kerb.z, wait: 1 + rnd() * 4 },
          { ...front, wait: 0.3 + rnd() * 2 },
          { x: inX, z: inZ, wait: 4 + rnd() * 10, hide: true },
          { ...front, wait: 0.5 + rnd() * 2 },
        ]);
      }
    }
    // people strolling the town pavements on both sides
    for (let s = o.townFrom; s < route.length - 10; s += 8) for (const sign of [-1, 1]) {
      if (!keep(0.7)) continue;
      const off = half + 1.4 + rnd() * 2.2, len = 12 + rnd() * 25;
      const a = side(s, sign, off), b = side(Math.min(route.length, s + len), sign, off + (rnd() - 0.5));
      add(rnd() < 0.6 ? 'local' : 'tourist', [{ x: a.x, z: a.z, wait: 1 + rnd() * 3 }, { x: b.x, z: b.z, wait: 1 + rnd() * 3 }]);
    }
    // walkers and joggers all along the road, on both verges: tourists hiking up to the Big Buddha or back down,
    // locals, and runners. Each follows the curve of the road for a few hundred metres, then turns back.
    for (let s = 60; s < route.length - 20; s += 35 + rnd() * 45) {
      if (!keep(1)) continue;
      const sign = rnd() < 0.5 ? -1 : 1, off = half + 0.9 + rnd() * 1.2;
      const run = rnd() < 0.22, len = 120 + rnd() * 260, up = rnd() < 0.5;
      const pts: Stop[] = [];
      for (let d = 0; d <= len; d += 8) {
        const sp = Math.min(route.length - 2, up ? s + len - d : s + d), p = side(sp, sign, off + Math.sin(d / 23) * 0.25);
        pts.push({ x: p.x, z: p.z, wait: 0 });
      }
      pts[pts.length - 1].wait = 2 + rnd() * 6;
      const back = pts.slice(1, -1).reverse().map((q) => ({ ...q }));
      const path = [...pts, ...back];
      path[0].wait = 2 + rnd() * 6;
      if (path.filter((q) => this.blocked(q.x, q.z)).length > 2) continue;
      plan.push({ outfit: pick(OUTFITS[run || rnd() < 0.6 ? 'tourist' : 'local']), path: path.filter((q) => !this.blocked(q.x, q.z)), speed: run ? 2.6 + rnd() * 0.9 : 1.0 + rnd() * 0.5 });
    }
    // a crowd around a centre: some stand and look (towards `look`), some wander between spots
    const crowd = (c: THREE.Vector3, r0: number, r1: number, n: number, kinds: ('tourist' | 'local' | 'monk')[], look?: THREE.Vector3) => {
      for (let k = 0; k < n; k++) {
        if (!keep(1)) continue;
        const at = () => { const a = rnd() * Math.PI * 2, r = r0 + rnd() * (r1 - r0); return { x: c.x + Math.sin(a) * r, z: c.z + Math.cos(a) * r }; };
        const kind = pick(kinds);
        if (rnd() < 0.5) {
          const p0 = at(), L = look ?? c;
          add(kind, [{ ...p0, wait: 1e9, face: Math.atan2(L.x - p0.x, L.z - p0.z) + (rnd() - 0.5) * 0.6 }]);
        } else add(kind, [0, 1, 2].map(() => ({ ...at(), wait: 2 + rnd() * 6 })), 0.8 + rnd() * 0.4);
      }
    };
    for (const l of o.landmarks) {
      if (l.kind === 'elephant') crowd(l.pos, 6, 13, 12, ['tourist', 'tourist', 'tourist', 'local'], l.pos);
      else if (l.kind === 'big_buddha') crowd(l.pos, 24, 34, 26, ['tourist', 'tourist', 'local', 'monk'], l.pos);
      else if (l.kind === 'start') crowd(l.pos.clone().addScaledVector(route.rightAt(0), -14), 3, 16, 14, ['tourist', 'tourist', 'local', 'monk']);
      else if (l.kind === 'cafe' || l.kind === 'rabbit_cafe') crowd(l.pos, 2, 6, 6, ['tourist', 'local']);
      else if (l.kind === 'tiger' || l.kind === 'atv') crowd(l.pos, 4, 9, 6, ['tourist', 'local']);
      else if (l.kind === 'seven_eleven' || l.kind === 'big_c') crowd(l.pos, 3, 9, 7, ['local', 'tourist']);
    }
    for (const pl of o.places) crowd(pl.pos, 1.5, 4.5, pl.cat === 'viewpoint' ? 5 : 3, pl.cat === 'viewpoint' || pl.cat === 'tours' ? ['tourist'] : ['local', 'tourist']);

    // one instanced mesh per outfit
    const byOutfit = new Map<Outfit, number[]>();
    plan.forEach((p, i) => { const l = byOutfit.get(p.outfit) ?? []; l.push(i); byOutfit.set(p.outfit, l); });
    for (const outfit of outfits) {
      const idx = byOutfit.get(outfit); if (!idx) continue;
      const mi = this.meshes.length;
      for (const lod of [0, 1] as const) {
        const n = lod ? idx.length : Math.min(idx.length, 14), geo = personGeometry(outfit, lod), walk = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2); geo.setAttribute('aWalk', walk);
        const mesh = new THREE.InstancedMesh(geo, PERSON_MAT, n); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.count = 0; let all = 0; const me = this.meshes.length; mesh.onBeforeShadow = () => { all = mesh.count; mesh.count = this.shade[me] ?? 0; }; mesh.onAfterShadow = () => { mesh.count = all; }; this.meshes.push(mesh); this.walk.push(walk); this.used.push(0); this.group.add(mesh);
      }
      idx.forEach((pi, slot) => {
        const pl = plan[pi], s0 = pl.path[0];
        this.people.push({ mesh: mi, slot, x: s0.x, z: s0.z, yaw: s0.face ?? rnd() * 6.28, speed: pl.speed, path: pl.path, i: 0, wait: rnd() * 3, phase: rnd() * 6.28, hidden: false, dodge: 0 });
      });
    }
  }

  private shade: number[] = [];
  get count() { return this.people.length; }

  /** Animate people near `focus`; anyone a bike is about to hit steps out of the way. */
  private late: [Person, number][] = [];
  update(dt: number, focus: THREE.Vector3, bikes: { pos: THREE.Vector3; speed: number }[], look?: THREE.Vector3) {
    PERSON_TIME.value += dt;
    this.used.fill(0); this.late.length = 0; const far = detail.people * detail.ease, R = detail.shadowR;
    for (const p of this.people) {
      if (Math.abs(p.x - focus.x) > far || Math.abs(p.z - focus.z) > far) continue;
      let walking = 0;
      for (const b of bikes) {
        const dx = p.x - b.pos.x, dz = p.z - b.pos.z, d = Math.hypot(dx, dz);
        if (d < 1.4 && !p.hidden && Math.abs(this.height(p.x, p.z) - b.pos.y) < 2) { p.x = b.pos.x + (dx / (d || 1)) * 1.4; p.z = b.pos.z + (dz / (d || 1)) * 1.4; p.dodge = 0.6; }
      }
      if (p.dodge > 0) p.dodge -= dt;
      else if (p.wait > 0) {
        p.wait -= dt;
        if (p.wait <= 0) { p.i = (p.i + 1) % p.path.length; if (p.hidden) p.hidden = false; }
      } else {
        const t = p.path[p.i], dx = t.x - p.x, dz = t.z - p.z, d = Math.hypot(dx, dz);
        if (d < 0.15 || p.path.length === 1) {
          p.wait = t.wait; p.hidden = !!t.hide;
          if (t.face !== undefined) p.yaw = t.face;
        } else {
          const step = Math.min(d, p.speed * dt);
          p.x += (dx / d) * step; p.z += (dz / d) * step;
          const want = Math.atan2(dx, dz);
          p.yaw += Math.atan2(Math.sin(want - p.yaw), Math.cos(want - p.yaw)) * Math.min(1, dt * 8);
          walking = p.speed / 1.3; // >1.5 means running: faster legs, bigger swing
        }
      }
      if (p.hidden) continue; const fx = p.x - focus.x, fz = p.z - focus.z;
      if (look && fx * look.x + fz * look.z < -14) continue; // well behind the camera
      if (Math.abs(fx) < R && Math.abs(fz) < R) this.place(p, walking, focus); else this.late.push([p, walking]);
    }
    this.used.forEach((n, i) => { this.shade[i] = n; }); for (const [p, w] of this.late) this.place(p, w, focus); // the first ones in each list are the ones with shadows
    this.meshes.forEach((m, i) => { m.count = this.used[i]; m.visible = m.count > 0; if (m.count) { m.instanceMatrix.needsUpdate = true; this.walk[i].needsUpdate = true; } });
  }

  private place(p: Person, walking: number, focus: THREE.Vector3) {
    const d = Math.hypot(p.x - focus.x, p.z - focus.z); let k = p.mesh + (d < 26 * detail.props * detail.ease ? 0 : 1); if (k === p.mesh && this.used[k] >= this.meshes[k].instanceMatrix.count) k++;
    const i = this.used[k]++, tall = 0.94 + (p.phase / 6.28) * 0.12; this.p.set(p.x, this.height(p.x, p.z), p.z); this.one.set(tall, tall, tall);
    this.m.compose(this.p, this.q.setFromAxisAngle(this.up, p.yaw), this.one); this.meshes[k].setMatrixAt(i, this.m); this.walk[k].setXY(i, p.phase, walking);
  }
}

function pip(p: [number, number][], x: number, z: number) {
  let c = false;
  for (let a = 0, b = p.length - 1; a < p.length; b = a++) { const [xa, za] = p[a], [xb, zb] = p[b]; if ((za > z) !== (zb > z) && x < ((xb - xa) * (z - za)) / (zb - za) + xa) c = !c; }
  return c;
}
function closestOnPoly(poly: [number, number][], x: number, z: number): [number, number] {
  let best: [number, number] = poly[0], bd = Infinity;
  for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
    const [ax, az] = poly[b], [bx, bz] = poly[a], dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    const cx = ax + dx * t, cz = az + dz * t, d = (cx - x) ** 2 + (cz - z) ** 2;
    if (d < bd) { bd = d; best = [cx, cz]; }
  }
  return best;
}
