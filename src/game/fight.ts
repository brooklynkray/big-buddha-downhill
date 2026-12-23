// Handlebar rough and tumble: punches, kicks, wobbles and getting knocked clean off. Nobody is hurt; everybody gets back on.
import * as THREE from 'three';
import type { Rider } from './race';
import type { Controls } from './input';

export type Blow = 'punch' | 'kick';
export interface Swing { kind: Blow; side: 1 | -1; t: number; dur: number; done: boolean; at: Rider | null }
/** Fighting state of one rider. `guts` is balance: at nothing you come off. */
export interface Fight { guts: number; swing: Swing | null; cool: number; safe: number; flinch: number; flinchSide: number; fall: number; fallDur: number; fallSide: number; shout: number; grudge: Rider | null; grudgeT: number; wait: number; ko: number; seen: number }
export const newFight = (): Fight => ({ guts: 1, swing: null, cool: 0, safe: 0, flinch: 0, flinchSide: 1, fall: 0, fallDur: 1, fallSide: 1, shout: 0, grudge: null, grudgeT: 0, wait: 2 + Math.random() * 5, ko: 0, seen: 0 });
export const resetFight = (f: Fight) => { Object.assign(f, newFight()); };

export const BLOWS = {
  punch: { dur: 0.42, land: 0.42, reach: 1.75, hurt: 0.36, shove: 2.4, cool: 0.14 },
  kick: { dur: 0.62, land: 0.45, reach: 2.2, hurt: 0.52, shove: 5.2, cool: 0.5 },
} as const;
const ALONG = 1.5;
export const FALL = 2.3;

export interface FightEvents { swing(a: Rider, kind: Blow): void; hit(a: Rider, b: Rider, kind: Blow): void; off(a: Rider, b: Rider, kind: Blow): void; miss(a: Rider): void }

const rel = (a: Rider, b: Rider) => { const dx = b.bike.pos.x - a.bike.pos.x, dz = b.bike.pos.z - a.bike.pos.z; return { along: dx * a.bike.fwd.x + dz * a.bike.fwd.z, side: dx * a.bike.right.x + dz * a.bike.right.z, up: Math.abs(b.bike.pos.y - a.bike.pos.y) }; };
const up = (r: Rider) => r.bike.crashed <= 0 && r.finished === undefined;

/** The rider you would hit: closest one roughly alongside. */
export function sparring(a: Rider, riders: Rider[], reach = 3): { r: Rider; side: number } | null {
  let best: { r: Rider; side: number } | null = null, d = 9;
  for (const b of riders) { if (b === a || !up(b)) continue; const q = rel(a, b); if (Math.abs(q.along) > ALONG + 0.7 || Math.abs(q.side) > reach || q.up > 1.4) continue; const k = Math.abs(q.side) + Math.abs(q.along) * 0.6; if (k < d) { d = k; best = { r: b, side: q.side }; } }
  return best;
}

export function stepFights(riders: Rider[], controls: Controls[], dt: number, me: Rider, on: FightEvents, rnd = Math.random) {
  riders.forEach((a, i) => {
    const f = a.fight, b = a.bike, c = controls[i];
    f.cool = Math.max(0, f.cool - dt); f.safe = Math.max(0, f.safe - dt); f.shout = Math.max(0, f.shout - dt); f.flinch = Math.max(0, f.flinch - dt * 2.2); f.grudgeT -= dt; if (f.grudgeT <= 0) f.grudge = null;
    f.guts = Math.min(1, f.guts + dt * 0.085); f.seen = Math.max(0, f.seen - dt);
    if (b.crashed > 0) { if (f.fall <= 0) { f.fallDur = Math.max(1.2, b.crashed); f.fall = f.fallDur; } f.fall = b.crashed; f.swing = null; if (b.crashed < 0.1) { f.guts = 1; f.safe = 3.5; } return; }
    f.fall = 0;
    if (!f.swing && f.cool <= 0 && b.onGround && a.finished === undefined) {
      let kind: Blow | null = null, at: Rider | null = null, side = 0;
      if (a.ai && a !== me) {
        // rivals pick a fight now and then: more often when you started it, and never piling on to somebody who has just got back on
        f.wait -= dt;
        if (f.wait <= 0) {
          const t = sparring(a, riders, 2.1);
          if (!t) f.wait = 0.3; else if (t.r.fight.safe > 0 || (t.r === me && riders.some((o) => o !== a && o.fight.swing?.at === me))) f.wait = 0.8;
          else { const keen = a.ai.aggression + (f.grudge === t.r ? 0.6 : 0); f.wait = 1.6 + rnd() * 4.5 / Math.max(0.25, keen); if (rnd() < keen) { kind = Math.abs(t.side) > 1.35 || rnd() < 0.3 ? 'kick' : 'punch'; at = t.r; side = t.side; } }
        }
      } else if (c.punch || c.kick || c.hit) {
        const t = sparring(a, riders); at = t?.r ?? null; side = t?.side ?? (c.steer || f.flinchSide);
        kind = c.kick ? 'kick' : c.punch ? 'punch' : t && Math.abs(t.side) > 1.45 ? 'kick' : f.ko % 3 === 2 ? 'kick' : 'punch';
        // drift towards the one you are aiming at, so a swing that looks right lands
        if (t && Math.abs(side) > 1.2) { const k = Math.sign(side) * Math.min(2.6, (Math.abs(side) - 1.0) * 3); b.vel.x += b.right.x * k; b.vel.z += b.right.z * k; }
      }
      if (kind) { f.swing = { kind, side: side >= 0 ? 1 : -1, t: 0, dur: BLOWS[kind].dur, done: false, at }; on.swing(a, kind); }
    }
    const s = f.swing; if (!s) return; s.t += dt; const B = BLOWS[s.kind];
    if (!s.done && s.t >= s.dur * B.land) {
      s.done = true; let hit: Rider | null = null, d = 9;
      for (const o of riders) { if (o === a || !up(o) || o.fight.safe > 0) continue; const q = rel(a, o); if (Math.abs(q.along) > ALONG || q.up > 1.4 || Math.sign(q.side) !== s.side || Math.abs(q.side) > B.reach) continue; if (Math.abs(q.side) < d) { d = Math.abs(q.side); hit = o; } }
      if (hit) strike(a, hit, s, me, on, rnd); else on.miss(a);
    }
    if (s.t >= s.dur) { f.swing = null; f.cool = B.cool; }
  });
}

function strike(a: Rider, o: Rider, s: Swing, me: Rider, on: FightEvents, rnd: () => number) {
  const B = BLOWS[s.kind], f = o.fight, n = a.bike.right, k = s.side * B.shove * (o === me ? 0.6 : 1), rivals = a !== me && o !== me;
  // being hit costs you less than hitting them, and rivals mostly wobble each other
  f.guts -= B.hurt * (o === me ? 0.62 : rivals ? 0.55 : 1) * (0.9 + rnd() * 0.2);
  o.bike.vel.x += n.x * k; o.bike.vel.z += n.z * k; a.bike.vel.x -= n.x * k * 0.18; a.bike.vel.z -= n.z * k * 0.18;
  o.bike.yaw -= s.side * (s.kind === 'kick' ? 0.10 : 0.04) * (o === me ? 0.6 : 1);
  f.flinch = 1; f.flinchSide = -(rel(o, a).side >= 0 ? 1 : -1); f.grudge = a; f.grudgeT = 25; f.wait = Math.min(f.wait, 0.7 + rnd());
  if (f.guts <= 0) { o.bike.crashed = FALL; f.fall = f.fallDur = FALL; f.fallSide = f.flinchSide; f.swing = null; a.fight.ko++; o.bike.trick = null; on.off(a, o, s.kind); } else on.hit(a, o, s.kind);
}

/** 0..1 through the swing: wind up, snap out, pull back. */
export function swingPose(s: Swing | null): { wind: number; out: number } {
  if (!s) return { wind: 0, out: 0 }; const u = s.t / s.dur, S = THREE.MathUtils.smoothstep;
  return { wind: S(u, 0, 0.2) * (1 - S(u, 0.24, 0.40)), out: S(u, 0.22, 0.42) * (1 - S(u, 0.60, 1)) };
}
