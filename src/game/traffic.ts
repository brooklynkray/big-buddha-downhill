// Road traffic: cars, pickups, tuk tuks and scooters coming up the hill in their own lane (Thailand drives on the
// left, so uphill traffic passes on the downhill rider's right), slow scooters to overtake going down, and
// cyclists grinding up the climb. Vehicles slow and hoot for a bike in their way; hitting one hurts.
import * as THREE from 'three';
import type { Route } from '../core/route';
import type { Bike } from './bike';
import { curvature } from './ai';
import { carGeometry, hatchGeometry, vanGeometry, pickupGeometry, tukTukGeometry, scooterGeometry, VEHICLE_MAT } from '../models/vehicles';
import { buildRider, poseRider, type RiderModel } from '../models/rider';

type Kind = 'car' | 'pickup' | 'tuk' | 'scooter' | 'cyclist';
interface Vehicle {
  kind: Kind; obj: THREE.Object3D; rider?: RiderModel; s: number; lat: number; lane: number; dir: 1 | -1; v: number; cruise: number;
  hl: number; hw: number; horn: number; spin: number; heading: THREE.Vector3;
}

const SIZE: Record<Kind, [number, number]> = { car: [2.15, 0.88], pickup: [2.55, 0.92], tuk: [1.9, 0.8], scooter: [0.85, 0.35], cyclist: [0.75, 0.35] };

export class Traffic {
  readonly group = new THREE.Group();
  readonly list: Vehicle[] = [];
  private geos: Record<'car' | 'pickup' | 'tuk' | 'scooter', (() => THREE.BufferGeometry)[][]>;
  private spawnT = 0; private downT = 4; private cycleT = 8;
  onHorn?: (v: Vehicle) => void;
  onNear?: (v: Vehicle, gap: number) => void; private side = new WeakMap<Vehicle, number>();
  impacts = 0; // hits harder than 3 m/s, for the headless tests

  constructor(private route: Route, private roadY: (s: number, lateral: number) => number = (s) => route.pointAt(s).y) {
    const made = new Map<string, THREE.BufferGeometry>(); let id = 0; const pair = (f: (l: 0 | 1) => THREE.BufferGeometry) => { const k = id++; return ([0, 1] as const).map((l) => () => made.get(`${k}.${l}`) ?? (made.set(`${k}.${l}`, f(l)), made.get(`${k}.${l}`)!)); };
    this.geos = {
      car: [0xf2f2f2, 0x1c1c1c, 0xb3202a, 0x8a8f96].map((c) => pair((l) => carGeometry(c, l))).concat([0xf2f2f2, 0xd8b23a, 0x1f4e8c].map((c) => pair((l) => hatchGeometry(c, l))), [0xf5f5f5, 0xb8bcc2].map((c) => pair((l) => vanGeometry(c, l)))),
      pickup: [0xf5f5f5, 0x6d7278, 0x1d2c4d, 0x9e2a2b].map((c) => pair((l) => pickupGeometry(c, l))),
      tuk: [[0xd32f2f, 0xffd400], [0x1e88e5, 0xffffff], [0x9ccc2c, 0x111111], [0xffc107, 0xd32f2f]].map(([a, b]) => pair((l) => tukTukGeometry(a, b, l))),
      scooter: [[0xd32f2f, 0x2a9d8f, 0xffffff], [0x111111, 0xf4a261, null], [0xffffff, 0x5bc0eb, 0xd32f2f], [0x1e88e5, 0xeeeeee, 0x111111], [0xff8fab, 0x6a4c93, 0xffffff]]
        .map(([c, sh, h]) => pair((l) => scooterGeometry(c as number, sh as number, h as number | null, undefined, l))),
    };
  }

  reset() { for (const v of this.list) this.group.remove(v.obj); this.list.length = 0; this.spawnT = 0; this.downT = 4; this.cycleT = 8; }

  private spawn(kind: Kind, s: number, dir: 1 | -1, lat: number, cruise: number) {
    let obj: THREE.Object3D, rider: RiderModel | undefined;
    if (kind === 'cyclist') {
      const shirts = [0xffffff, 0xffd23f, 0x2a9d8f, 0xd64545];
      rider = buildRider({ jersey: shirts[Math.floor(Math.random() * shirts.length)], pants: 0x222222, helmet: 0xeeeeee, frame: 0x3a6a8a, accent: 0xf2f2f2, number: 1 + Math.floor(Math.random() * 98) }); rider.setLod(false);
      obj = rider.root;
    } else {
      const g = this.geos[kind]; const p = g[Math.floor(Math.random() * g.length)], lod = new THREE.LOD(); p.forEach((f, i) => { const m = new THREE.Mesh(f(), VEHICLE_MAT); m.castShadow = m.receiveShadow = true; lod.addLevel(m, i * 38); }); obj = lod;
    }
    const [hl, hw] = SIZE[kind];
    const v: Vehicle = { kind, obj, rider, s, lat, lane: lat, dir, v: cruise, cruise, hl, hw, horn: 0, spin: 0, heading: new THREE.Vector3() };
    this.list.push(v); this.group.add(obj);
    this.pose(v);
  }

  /** Keep a believable amount of traffic around the player at s. */
  update(dt: number, playerS: number, bikes: Bike[], player: Bike) {
    const R = this.route, town = playerS > 4100;
    // oncoming (uphill) traffic in the right-hand lane as seen riding down
    this.spawnT -= dt;
    const up = this.list.filter((v) => v.dir < 0 && v.kind !== 'cyclist');
    if (this.spawnT <= 0 && up.length < (town ? 6 : 3)) {
      const s = playerS + 280 + Math.random() * 160;
      if (s > 160 && s < R.length - 8 && !this.list.some((v) => Math.abs(v.s - s) < 30)) {
        const r = Math.random();
        const kind: Kind = r < 0.32 ? 'car' : r < 0.5 ? 'pickup' : r < 0.7 ? 'tuk' : 'scooter';
        this.spawn(kind, s, -1, kind === 'scooter' ? 2.9 : 2.25, kind === 'scooter' ? 7.5 + Math.random() * 2.5 : 8 + Math.random() * 3.5);
      }
      this.spawnT = (town ? 2 : 4) + Math.random() * (town ? 3 : 6);
    }
    // the odd slow scooter going down in the left lane, to overtake
    this.downT -= dt;
    if (this.downT <= 0 && !this.list.some((v) => v.dir > 0)) {
      const s = playerS + 160 + Math.random() * 90;
      if (s > 160 && s < R.length - 150) this.spawn('scooter', s, 1, -2.7, 6 + Math.random() * 2);
      this.downT = 12 + Math.random() * 15;
    }
    // a cyclist slogging up the hill
    this.cycleT -= dt;
    if (this.cycleT <= 0 && !town && !this.list.some((v) => v.kind === 'cyclist')) {
      const s = playerS + 220 + Math.random() * 120;
      if (s > 160 && s < 4200) this.spawn('cyclist', s, -1, 3.1, 2.2 + Math.random());
      this.cycleT = 18 + Math.random() * 20;
    }

    for (let i = this.list.length - 1; i >= 0; i--) {
      const v = this.list[i];
      // slow for sharp bends, a bike in the lane ahead, or the vehicle in front
      let want = Math.min(v.cruise, Math.sqrt(7 / Math.max(1e-3, Math.abs(curvature(R, v.s + v.dir * 10)))));
      // drivers pull over to the edge when a bike is coming at them through a bend
      let edge = false;
      for (const b of bikes) {
        const ahead = (b.s - v.s) * v.dir;
        if (ahead <= 0 || ahead >= 45) continue;
        const lat = R.project(b.pos, b.s).lateral;
        if (Math.abs(lat - v.lat) < v.hw + 1.6) edge = true;
        if (ahead < 22 && Math.abs(lat - v.lat) < v.hw + 1.0) {
          want = Math.min(want, Math.max(0, (ahead - 6) * 0.5));
          if (b === player && v.horn <= 0 && v.kind !== 'cyclist' && ahead < 18) { v.horn = 5; this.onHorn?.(v); }
        }
      }
      for (const o of this.list) {
        if (o === v || o.dir !== v.dir || Math.abs(o.lat - v.lat) > 1.5) continue;
        const gap = (o.s - v.s) * v.dir;
        if (gap > 0 && gap < 14) want = Math.min(want, o.v * 0.9);
      }
      const edgeLat = Math.sign(v.lane) * (R.width / 2 - v.hw - 0.15);
      v.lat += THREE.MathUtils.clamp((edge ? edgeLat : v.lane) - v.lat, -1.6 * dt, 1.6 * dt);
      v.horn -= dt;
      v.v += THREE.MathUtils.clamp(want - v.v, -6 * dt, 2.5 * dt);
      v.s += v.dir * v.v * dt;
      v.spin += v.v * dt / 0.36;
      const gone = playerS - v.s > 90 || v.s < 120 || v.s > R.length - 4 || v.s - playerS > 600;
      if (gone) { v.rider?.dispose(); this.group.remove(v.obj); this.list.splice(i, 1); continue; }
      this.pose(v);
      // a close shave: the player went past it fast with next to no gap
      const o = v.obj.position, dx = player.pos.x - o.x, dz = player.pos.z - o.z, along = dx * v.heading.x + dz * v.heading.z, was = this.side.get(v);
      if (was !== undefined && Math.sign(was) !== Math.sign(along) && Math.abs(along) < 6) {
        const gap = Math.abs(dx * v.heading.z - dz * v.heading.x) - v.hw - 0.35, rel = Math.hypot(player.vel.x - v.heading.x * v.v, player.vel.z - v.heading.z * v.v);
        if (gap > 0 && gap < 1.25 && rel > 9 && player.crashed <= 0) this.onNear?.(v, gap);
      }
      this.side.set(v, along);
    }
  }

  private pose(v: Vehicle) {
    const R = this.route, t = R.tangentAt(v.s), p = R.pointAt(v.s).addScaledVector(R.rightAt(v.s), v.lat);
    p.y = this.roadY(v.s, v.lat);
    v.heading.set(t.x * v.dir, 0, t.z * v.dir).normalize();
    const yaw = Math.atan2(v.heading.x, v.heading.z), pitch = -Math.asin(THREE.MathUtils.clamp(t.y * v.dir, -1, 1));
    if (v.rider) {
      poseRider(v.rider, yaw, 0, pitch, v.spin, v.spin * 0.5, false);
      v.rider.root.position.copy(p);
    } else { v.obj.position.copy(p); v.obj.rotation.set(pitch, yaw, 0, 'YXZ'); }
  }

  /** Push a bike out of any vehicle it hits. Returns the impact speed (m/s), as the static obstacles do. */
  resolve(b: Bike, r = 0.45): number {
    let worst = 0;
    for (const v of this.list) {
      const o = v.obj.position, dx = b.pos.x - o.x, dz = b.pos.z - o.z;
      if (dx * dx + dz * dz > 30 || Math.abs(b.pos.y - o.y) > 2.2) continue;
      const hx = v.heading.x, hz = v.heading.z;
      const along = dx * hx + dz * hz, across = dx * hz - dz * hx;
      const a = v.hl + r, c = v.hw + r;
      if (Math.abs(along) >= a || Math.abs(across) >= c) continue;
      let nx: number, nz: number, pen: number;
      if (a - Math.abs(along) < c - Math.abs(across)) { const sg = Math.sign(along) || 1; nx = hx * sg; nz = hz * sg; pen = a - Math.abs(along); }
      else { const sg = Math.sign(across) || 1; nx = hz * sg; nz = -hx * sg; pen = c - Math.abs(across); }
      b.pos.x += nx * pen; b.pos.z += nz * pen;
      const vx = b.vel.x - hx * v.v, vz = b.vel.z - hz * v.v, vn = vx * nx + vz * nz;
      if (vn < 0) { b.vel.x -= nx * vn * 1.3; b.vel.z -= nz * vn * 1.3; worst = Math.max(worst, -vn); if (-vn > 3) this.impacts++; }
      if (v.kind !== 'cyclist' && v.kind !== 'scooter') v.v = Math.min(v.v, 1);
    }
    return worst;
  }

  /** Sideways nudge (m) for a rival's racing line to miss traffic in the next stretch (checks where it really is, too). */
  avoid(b: Bike, line: number): number {
    let lat: number | null = null;
    let best = 0;
    for (const v of this.list) {
      const ahead = v.s - b.s, closing = b.speed - v.dir * v.v;
      if (ahead < -3 || ahead > 18 + Math.max(0, closing) * 2.4) continue;
      lat ??= this.route.project(b.pos, b.s).lateral;
      const band = v.hw + 1.4;
      if (Math.abs(v.lat - line) < band || Math.abs(v.lat - lat) < band) {
        const target = v.lat - Math.sign(v.lat || 1) * (band + 0.1);
        const nudge = target - line;
        if (Math.abs(nudge) > Math.abs(best)) best = nudge;
      }
    }
    return best;
  }
}
