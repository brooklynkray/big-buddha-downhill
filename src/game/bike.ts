// Arcade downhill MTB physics on the real heightmap.
// Gravity follows the true slope, so the real hill is what gives you speed.
import * as THREE from 'three';
import type { Controls } from './input';

export interface Ground { height(x: number, z: number): number; onRoad(x: number, z: number): { lateral: number; s: number; halfWidth: number } }

export const G = 9.81;
/** Air tricks. The number is what the rider model shows. */
export const TRICKS = { table: { id: 1, name: 'TABLETOP', pts: 250 }, tweak: { id: 2, name: 'BAR TWEAK', pts: 120 }, superman: { id: 3, name: 'SUPERMAN', pts: 350 }, flip: { id: 4, name: 'BACKFLIP', pts: 600 } } as const;
export type Trick = keyof typeof TRICKS;
export type BikeEvent = { kind: 'trick'; trick: Trick } | { kind: 'drift'; time: number } | { kind: 'land'; air: number; impact: number; hop: boolean } | { kind: 'hop' } | { kind: 'takeoff' };

export class Bike {
  pos = new THREE.Vector3();
  vel = new THREE.Vector3();          // world velocity (m/s), y included
  yaw = 0;                            // forward = (sin yaw, 0, cos yaw)
  lean = 0;
  pitch = 0;
  onGround = true;
  airTime = 0;
  offRoad = 0;                        // 0 on tarmac .. 1 deep in the bush
  wheelSpin = 0;
  pedalPhase = 0;
  crashed = 0;                        // seconds left in a wipe-out
  s = 0;                              // distance along the route
  lastLanding = 0;                    // impact speed of last landing
  cleanLanding = 0;                   // air time of the last clean landing (for the HUD), 0 once read
  // ---- the fun stuff. `arcade` is on for the person playing; rivals and the autopilot ride without it
  arcade = false;
  boost = 0.3;                        // the boost tank, 0..1
  boosting = 0;                       // how hard it is firing right now, 0..1
  drift = 0;                          // which way it is sliding: -1, 0 or 1
  driftT = 0; private driftOut = 0;
  trick: { kind: Trick; t: number; dur: number } | null = null;
  private hopped = false; private hopCool = 0; private trickCool = 0; private airTricks = 0;
  events: BikeEvent[] = [];
  readonly fwd = new THREE.Vector3();
  readonly right = new THREE.Vector3();
  stats = { gravity: 1.5, pedalTop: 18, pedalAccel: 6, drag: 0.0030, tuckDrag: 0.0019, grip: 11, turn: 2.6, topClamp: 33 };

  place(p: THREE.Vector3, yaw: number) {
    this.pos.copy(p); this.yaw = yaw; this.vel.set(0, 0, 0); this.onGround = true; this.airTime = 0; this.crashed = 0;
    this.boost = 0.3; this.boosting = 0; this.drift = 0; this.driftT = 0; this.trick = null; this.events.length = 0;
    this.fwd.set(Math.sin(yaw), 0, Math.cos(yaw)); this.right.set(-this.fwd.z, 0, this.fwd.x);
  }

  get speed() { return Math.hypot(this.vel.x, this.vel.z); }

  /** Seconds until the wheels touch down again, following the arc over the real ground. */
  private timeToLand(ground: Ground): number {
    for (let t = 0.05; t < 3.5; t += 0.05) if (this.pos.y + this.vel.y * t - 0.5 * G * t * t <= ground.height(this.pos.x + this.vel.x * t, this.pos.z + this.vel.z * t)) return t;
    return 3.5;
  }

  step(dt: number, c: Controls, ground: Ground) {
    const f = this.fwd.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const r = this.right.set(-f.z, 0, f.x);
    const road = ground.onRoad(this.pos.x, this.pos.z);
    this.s = road.s;
    const edge = Math.abs(road.lateral) - road.halfWidth;
    this.offRoad = THREE.MathUtils.clamp(edge / 4, 0, 1);

    if (this.crashed > 0) {
      this.crashed -= dt;
      this.vel.multiplyScalar(Math.exp(-3 * dt));
      c = { ...c, steer: 0, pedal: 0, brake: 0, tuck: false };
    }

    this.hopCool -= dt; this.trickCool -= dt;
    const firing = !!c.boost && this.boost > 0 && this.crashed <= 0;
    this.boosting += ((firing ? 1 : 0) - this.boosting) * Math.min(1, dt * 7);
    if (firing) this.boost = Math.max(0, this.boost - dt * 0.32);

    let vf = this.vel.x * f.x + this.vel.z * f.z;
    let vl = this.vel.x * r.x + this.vel.z * r.z;

    if (this.onGround) {
      // slope along the direction of travel
      const h0 = ground.height(this.pos.x - f.x, this.pos.z - f.z);
      const h1 = ground.height(this.pos.x + f.x, this.pos.z + f.z);
      const grade = (h1 - h0) / 2;
      let a = -G * this.stats.gravity * grade / Math.sqrt(1 + grade * grade);
      if (c.pedal > 0 && vf < this.stats.pedalTop) a += this.stats.pedalAccel * c.pedal * (1 - Math.max(0, vf) / this.stats.pedalTop);
      const k = (c.tuck ? this.stats.tuckDrag : this.stats.drag) * (1 + this.offRoad * 2.5);
      a -= k * vf * Math.abs(vf);
      a -= Math.sign(vf) * (0.12 + this.offRoad * 2.2);
      if (firing) a += 6.5;
      // sliding: brake and steer together at speed. Holds its pace better than plain braking and fills the boost tank
      if (this.arcade && !this.drift && c.brake > 0.3 && Math.abs(c.steer) > 0.35 && vf > 8.5 && this.offRoad < 0.6) { this.drift = Math.sign(c.steer); this.driftT = 0; this.driftOut = 0; }
      if (this.drift) {
        this.driftT += dt;
        const against = c.steer * this.drift < -0.4, straight = c.brake < 0.2 && Math.abs(c.steer) < 0.3;
        this.driftOut = against || straight ? this.driftOut + dt : 0;
        if (this.driftOut > 0.16 || vf < 6 || this.crashed > 0) {
          if (this.driftT > 0.45) { this.boost = Math.min(1, this.boost + Math.min(0.4, this.driftT * 0.2)); this.events.push({ kind: 'drift', time: this.driftT }); if (this.crashed <= 0 && vf > 6) vf += Math.min(2.2, this.driftT * 1.4); }
          this.drift = 0;
        }
      }
      if (c.brake > 0) a -= Math.sign(vf) * Math.min(Math.abs(vf) / dt, (this.drift ? 4.2 : 9) * c.brake);
      vf += a * dt;
      if (vf < -2) vf = -2;
      // steering: tighter at low speed, still twitchy enough at 60 km/h
      const sp = Math.abs(vf);
      const turn = this.stats.turn / (1 + sp * 0.045) * (c.tuck ? 0.75 : 1);
      // +steer = right. Increasing yaw swings the heading from +z (south) towards +x (east), which is a LEFT turn, hence the minus.
      this.yaw -= (this.drift ? this.drift * 0.55 + c.steer * 0.85 : c.steer) * turn * dt * Math.min(1, sp / 2 + 0.2);
      // lateral grip (less off-road, less when braking hard: a little drift)
      const grip = this.stats.grip * (1 - this.offRoad * 0.55) * (this.drift ? 0.24 : c.brake > 0.5 && sp > 10 ? 0.45 : 1);
      vl *= Math.exp(-grip * dt);
      // bumps off-road
      if (this.offRoad > 0.3 && sp > 3) vf *= 1 - 0.25 * dt * this.offRoad;
    } else {
      this.yaw -= c.steer * 0.8 * dt; // a little air steering
      vf -= (c.tuck ? this.stats.tuckDrag : this.stats.drag) * vf * Math.abs(vf) * dt;
    }
    vf = Math.min(vf, this.stats.topClamp + this.boosting * 2.5);

    // rebuild velocity from the (possibly rotated) heading
    const nf = this.fwd.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const nr = this.right.set(-nf.z, 0, nf.x);
    const vy = this.vel.y;
    this.vel.set(nf.x * vf + nr.x * vl, vy, nf.z * vf + nr.z * vl);

    // integrate horizontally
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    const hNew = ground.height(this.pos.x, this.pos.z);

    if (this.onGround && c.hop && this.hopCool <= 0 && this.crashed <= 0 && this.speed > 2) { // bunny hop
      this.onGround = false; this.airTime = 0; this.hopped = true; this.hopCool = 0.35; this.trickCool = 0.1; this.airTricks = 0; this.drift = 0;
      this.vel.y = Math.max(vy, -20) + 4.4; this.pos.y += this.vel.y * dt; this.events.push({ kind: 'hop' });
    } else if (this.onGround) {
      // ballistic check: would we fly off this crest?
      const yBall = this.pos.y + vy * dt - 0.5 * G * dt * dt;
      if (yBall > hNew + 0.04 && this.speed > 7) {
        this.onGround = false; this.airTime = 0; this.hopped = false; this.airTricks = 0; this.drift = 0; this.events.push({ kind: 'takeoff' });
        this.pos.y = yBall; this.vel.y = vy - G * dt;
      } else {
        const newVy = (hNew - this.pos.y) / dt;
        this.vel.y = THREE.MathUtils.clamp(newVy, -30, 30);
        this.pos.y = hNew;
      }
    } else {
      this.airTime += dt;
      this.vel.y -= G * dt;
      this.pos.y += this.vel.y * dt;
      if (this.arcade && c.bump && !this.trick && this.trickCool <= 0 && this.crashed <= 0) {
        const left = this.timeToLand(ground) * 0.94;
        if (left > 0.32) {
          const kind: Trick = left < 0.5 ? 'tweak' : c.brake > 0.3 && left > 0.75 ? 'flip' : Math.abs(c.steer) > 0.3 ? 'table' : 'superman';
          this.trick = { kind, t: 0, dur: kind === 'flip' ? Math.min(left, 1.15) : Math.min(left, 0.95) }; this.trickCool = 0.15;
        }
      }
      if (this.trick) { this.trick.t += dt; if (this.trick.t >= this.trick.dur) { this.events.push({ kind: 'trick', trick: this.trick.kind }); this.boost = Math.min(1, this.boost + TRICKS[this.trick.kind].pts / 1900); this.airTricks++; this.trick = null; } }
      if (this.pos.y <= hNew) {
        if (this.trick) { if (this.trick.t > this.trick.dur * 0.7) this.events.push({ kind: 'trick', trick: this.trick.kind }); this.trick = null; }
        // impact = vertical speed relative to the slope under the wheels (landing on a downslope is smooth)
        const hA = ground.height(this.pos.x + nf.x, this.pos.z + nf.z), hB = ground.height(this.pos.x - nf.x, this.pos.z - nf.z);
        const slopeVy = ((hA - hB) / 2) * vf;
        this.lastLanding = Math.max(0, slopeVy - this.vel.y);
        this.pos.y = hNew; this.onGround = true; this.events.push({ kind: 'land', air: this.airTime, impact: this.lastLanding, hop: this.hopped }); this.hopCool = Math.max(this.hopCool, 0.12);
        // hard landings scrub speed; huge ones crash you; clean ones after real air give a kick
        if (this.lastLanding > 12) { this.crashed = 1.6; }
        else if (this.lastLanding > 8) { this.vel.multiplyScalar(0.85); }
        else if (!this.hopped && this.airTime > 0.45 && Math.abs(this.lean) < 0.3) { this.vel.x += nf.x * 1.5; this.vel.z += nf.z * 1.5; this.cleanLanding = this.airTime; }
        this.vel.y = 0;
      }
    }

    // visuals
    const sp = this.speed;
    const targetLean = this.onGround ? c.steer * Math.min(0.55, sp * 0.03) : this.lean * 0.98;
    this.lean += (targetLean - this.lean) * Math.min(1, dt * 8);
    const ahead = ground.height(this.pos.x + nf.x * 0.6, this.pos.z + nf.z * 0.6) - ground.height(this.pos.x - nf.x * 0.6, this.pos.z - nf.z * 0.6);
    const targetPitch = this.onGround ? -Math.atan2(ahead, 1.2) : Math.atan2(-this.vel.y, Math.max(1, sp)) * 0.5;
    this.pitch += (targetPitch - this.pitch) * Math.min(1, dt * 10);
    this.wheelSpin += (vf / 0.36) * dt;
    if (c.pedal > 0 && this.onGround) this.pedalPhase += dt * 9;
  }
}
