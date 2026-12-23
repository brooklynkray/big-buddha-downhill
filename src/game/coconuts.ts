// Coconuts to collect: trails of green drinking coconuts (top cut off, straw in) hovering over the road.
// Lines, weaves and switches across the lanes, a trail down the shortcut, and some over the far lane where the
// traffic comes up. Only the player collects them.
import * as THREE from 'three';
import { coatMaterial, painted } from '../models/sculpt';
const glow = () => { const m = coatMaterial({ key: 'nut', grime: 0.1 }); m.emissive.set(0x24380a); return m; };
import type { Route } from '../core/route';
import type { Shortcut } from './track';

const coconutGeometry = () => painted('coconut.0', [[0x5f9a2c, 0.42], [0xf3ecd2, 0.6], [0xf0467f, 0.35]], (_x, y, _z, m, c) => { if (m === 0) c.multiplyScalar(0.75 + 0.45 * Math.min(1, y + 0.6)); });

export class Coconuts {
  readonly mesh: THREE.InstancedMesh;
  readonly total: number;
  private pts: THREE.Vector3[] = [];
  private got: boolean[] = [];
  private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private sc = new THREE.Vector3(); private up = new THREE.Vector3(0, 1, 0); private pos = new THREE.Vector3();
  private t = 0;
  collected = 0;

  constructor(route: Route, cuts: Shortcut[], roadY: (s: number) => number) {
    let seed = 1219;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const at = (s: number, lat: number) => route.pointAt(s).addScaledVector(route.rightAt(s), lat).setY(roadY(s) + 1.0);
    const half = route.width / 2 - 0.9;
    for (let s = 120; s < route.length - 40;) {
      if (cuts.some((c) => s > c.a - 10 && s < c.b + 10)) { s += 20; continue; }
      const n = 5 + Math.floor(rnd() * 4), gap = 4.5, pattern = Math.floor(rnd() * 4);
      const lat0 = (rnd() * 2 - 1) * half, lat1 = (rnd() * 2 - 1) * half;
      for (let k = 0; k < n; k++) {
        const f = k / (n - 1);
        const lat = pattern === 0 ? lat0 : pattern === 1 ? Math.sin(f * Math.PI * 2) * half * 0.8 : pattern === 2 ? lat0 + (lat1 - lat0) * f : lat0 * Math.cos(f * Math.PI);
        this.pts.push(at(s + k * gap, THREE.MathUtils.clamp(lat, -half, half)));
      }
      s += n * gap + 70 + rnd() * 70;
    }
    // a reward trail down each shortcut chute
    for (const c of cuts) for (let d = 6; d < c.route.length - 4; d += 5) {
      const p = c.route.pointAt(d); p.y += 1.0; this.pts.push(p);
    }
    this.total = this.pts.length;
    this.mesh = new THREE.InstancedMesh(coconutGeometry(), glow(), this.total);
    this.mesh.castShadow = true; this.mesh.frustumCulled = false;
    this.reset();
  }

  reset() {
    this.got = this.pts.map(() => false); this.collected = 0;
    this.pts.forEach((_, i) => this.write(i));
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  private write(i: number) {
    const p = this.pts[i], hidden = this.got[i];
    const yaw = this.t * 2.2 + i * 0.7, bob = Math.sin(this.t * 3 + i) * 0.08;
    this.m.compose(this.pos.set(p.x, p.y + bob, p.z), this.q.setFromAxisAngle(this.up, yaw), this.sc.setScalar(hidden ? 0 : 1));
    this.mesh.setMatrixAt(i, this.m);
  }

  /** Spin the ones near the player and collect any it touches. Returns how many were collected this frame. */
  update(dt: number, bike: { pos: THREE.Vector3 } | null): number {
    this.t += dt;
    let n = 0;
    const f = bike?.pos;
    for (let i = 0; i < this.pts.length; i++) {
      const p = this.pts[i];
      if (f && (Math.abs(p.x - f.x) > 160 || Math.abs(p.z - f.z) > 160)) continue;
      if (f && !this.got[i]) {
        const dx = p.x - f.x, dz = p.z - f.z, dy = p.y - (f.y + 0.9);
        if (dx * dx + dz * dz < 1.6 * 1.6 && Math.abs(dy) < 1.6) { this.got[i] = true; this.collected++; n++; }
      }
      this.write(i);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    return n;
  }
}
