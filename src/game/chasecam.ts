// The chase camera: low and close, swings wide in slides, drops back under boost, and shakes only when it should.
import * as THREE from 'three';
import type { Bike } from './bike';
export class ChaseCam {
  private yaw = 0; private y = 0; private init = false; private back = 4; private roll = 0; private dip = 0; private dipV = 0; private t = 0; private lag = new THREE.Vector3(); private vel = new THREE.Vector3();
  shake = 0;
  constructor(readonly camera: THREE.PerspectiveCamera) {}
  land(impact: number) { this.dipV -= Math.min(3.2, impact * 0.32); this.shake = Math.max(this.shake, Math.min(0.25, impact * 0.018)); }
  update(dt: number, b: Bike, groundAt: (x: number, z: number) => number) {
    const sp = b.speed, wide = innerWidth / innerHeight < 1.2 ? 1.25 : 1; this.t += dt;
    // it looks the way the bike is really moving, so a slide shows you the side of the rider
    const travel = sp > 3 ? Math.atan2(b.vel.x, b.vel.z) : b.yaw, mix = b.yaw + Math.atan2(Math.sin(travel - b.yaw), Math.cos(travel - b.yaw)) * 0.75;
    if (!this.init) { this.yaw = b.yaw; this.y = b.pos.y; this.init = true; this.back = 3.9; this.roll = 0; this.dip = this.dipV = 0; this.lag.set(0, 0, 0); this.vel.copy(b.vel); }
    this.yaw += Math.atan2(Math.sin(mix - this.yaw), Math.cos(mix - this.yaw)) * (1 - Math.exp(-dt * (b.onGround ? 7.5 : 4)));
    this.y += (b.pos.y - this.y) * (1 - Math.exp(-dt * (b.onGround ? 16 : 9)));
    this.dipV += (-this.dip * 130 - this.dipV * 15) * dt; this.dip += this.dipV * dt;
    this.back += (3.7 + sp * 0.022 + b.boosting * 0.9 + (b.onGround ? 0 : 0.5) - this.back) * (1 - Math.exp(-dt * 4));
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), d = this.back * wide, up = 1.72 + sp * 0.008, c = this.camera.position; c.set(b.pos.x - fx * d, this.y + up + this.dip, b.pos.z - fz * d);
    const g = Math.max(groundAt(c.x, c.z), groundAt((c.x + b.pos.x) / 2, (c.z + b.pos.z) / 2) - 0.35); if (c.y < g + 0.85) c.y = g + 0.85;
    const rough = this.shake + (b.onGround ? Math.max(0, sp - 16) * 0.0009 + b.offRoad * Math.min(1, sp / 12) * 0.028 : 0) + b.boosting * 0.010, n = (k: number) => Math.sin(this.t * 41 * k + k * 9) * 0.6 + Math.sin(this.t * 67 * k + k * 3) * 0.4; c.x += n(1) * rough; c.y += n(1.3) * rough;
    const slope = THREE.MathUtils.clamp(b.pos.y - groundAt(b.pos.x + fx * 9, b.pos.z + fz * 9), -2, 5);
    this.camera.lookAt(b.pos.x + fx * 7, this.y + 1.05 - slope * 0.42 + this.dip * 0.4, b.pos.z + fz * 7);
    this.roll += (-b.lean * 0.16 - b.drift * 0.03 - this.roll) * (1 - Math.exp(-dt * 6)); this.camera.rotateZ(this.roll);
    const fov = 60 + Math.min(17, Math.max(0, sp - 5) * 0.62) + b.boosting * 9; this.camera.fov += (fov - this.camera.fov) * (1 - Math.exp(-dt * 4)); this.camera.updateProjectionMatrix(); this.shake *= Math.exp(-dt * 6);
  }
  snap() { this.init = false; }
}
