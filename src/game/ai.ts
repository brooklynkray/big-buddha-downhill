// Racing-line autopilot: used by rivals and by the headless ride test.
import * as THREE from 'three';
import type { Bike } from './bike';
import type { Controls } from './input';
import type { Route } from '../core/route';

export interface AiStyle { skill: number; aggression: number; lineOffset: number; cornerSpeed: number }

const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();

/** Curvature (1/m) of the route around s, from heading change over +-span metres. */
export function curvature(route: Route, s: number, span = 12): number {
  const a = route.tangentAt(Math.max(0, s - span), tmp), b = route.tangentAt(Math.min(route.length, s + span), tmp2);
  const ang = Math.atan2(a.x * b.z - a.z * b.x, a.x * b.x + a.z * b.z);
  return ang / (2 * span);
}

export function drive(b: Bike, route: Route, style: AiStyle, sideOffset = 0): Controls {
  const sp = b.speed;
  const look = 6 + sp * 0.55;
  const target = route.pointAt(Math.min(route.length, b.s + look));
  const r = route.rightAt(Math.min(route.length, b.s + look));
  target.addScaledVector(r, style.lineOffset + sideOffset);
  const want = Math.atan2(target.x - b.pos.x, target.z - b.pos.z);
  let err = want - b.yaw;
  err = Math.atan2(Math.sin(err), Math.cos(err));
  const steer = THREE.MathUtils.clamp(-err * 2.6, -1, 1); // err > 0 means turn left, which is negative steer
  // brake for the tightest bend in the next stretch
  let kmax = 0;
  for (let d = 5; d < 18 + sp * 2.2; d += 5) kmax = Math.max(kmax, Math.abs(curvature(route, b.s + d)));
  const vCorner = Math.sqrt((style.cornerSpeed * style.skill) / Math.max(kmax, 1e-3));
  const brake = sp > vCorner + 1 ? THREE.MathUtils.clamp((sp - vCorner) / 4, 0, 1) : 0;
  const pedal = brake > 0 ? 0 : sp < vCorner ? 1 : 0;
  return { steer, pedal, brake, tuck: brake === 0 && kmax < 0.01 && sp > 12, bump: false, pause: false, restart: false, confirm: false };
}
