// The downhill racer and the bike, sculpted in the attack position. +z is forwards, right hand is -x, metres.
import { type Bone, type Part, type Sdf, type V3, abs, add3, atan2, ball, box, clamp, cos, creases, cross3, cut, cyl, dot3, egg, frame, hypot, join, keep, limb, max, min, mirror, mix3, mul3, noise, norm3, puff, ring, sin, smax, smin, sub3, turnX, PI } from './sdf.ts';

export const J = { hip: [0, 0.99, -0.34] as V3, neck: [0, 1.45, 0.10] as V3, head: [0, 1.60, 0.20] as V3, sh: [0.185, 1.40, 0.055] as V3, el: [0.43, 1.23, 0.13] as V3, ha: [0.365, 1.045, 0.36] as V3, hj: [0.095, 0.97, -0.32] as V3 };
export const FOOT = { L: [0.14, 0.445, 0.085] as V3, R: [-0.14, 0.445, -0.255] as V3 };  // ankles, cranks level, left foot forward
/** Two-bone reach: where the knee (or elbow) goes. */
export function bendAt(a: V3, c: V3, l1: number, l2: number, pole: V3): V3 { const d = sub3(c, a), D = min(hypot(...d), (l1 + l2) * 0.999), u = norm3(d), x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(max(0, l1 * l1 - x * x)); const p = norm3(sub3(pole, mul3(u, dot3(pole, u)))); return add3(add3(a, mul3(u, x)), mul3(p, h)); }
export const LEN = { thigh: 0.435, shin: 0.43, upper: 0.30, fore: 0.29 };
const kneeL = bendAt(J.hj, FOOT.L, LEN.thigh, LEN.shin, [0.35, 0.3, 1]), hjR: V3 = [-J.hj[0], J.hj[1], J.hj[2]], kneeR = bendAt(hjR, FOOT.R, LEN.thigh, LEN.shin, [-0.35, 0.3, 1]);
const elL = bendAt(J.sh, J.ha, LEN.upper, LEN.fore, [1, 0.35, -0.35]);
const mx = (v: V3): V3 => [-v[0], v[1], v[2]];
const toe = (a: V3): V3 => [a[0] + Math.sign(a[0]) * 0.012, a[1] - 0.075, a[2] + 0.15];
export const bones: Bone[] = [
  { name: 'pelvis', a: J.hip, b: mix3(J.hip, J.neck, 0.25) }, { name: 'chest', a: mix3(J.hip, J.neck, 0.45), b: J.neck }, { name: 'head', a: add3(J.neck, [0, 0.05, 0.04]), b: J.head },
  { name: 'upL', a: J.sh, b: elL }, { name: 'foL', a: elL, b: J.ha }, { name: 'haL', a: J.ha, b: add3(J.ha, [0, 0, 0.05]) }, { name: 'upR', a: mx(J.sh), b: mx(elL) }, { name: 'foR', a: mx(elL), b: mx(J.ha) }, { name: 'haR', a: mx(J.ha), b: add3(mx(J.ha), [0, 0, 0.05]) },
  { name: 'thL', a: J.hj, b: kneeL }, { name: 'shL', a: kneeL, b: FOOT.L }, { name: 'ftL', a: FOOT.L, b: toe(FOOT.L) }, { name: 'thR', a: hjR, b: kneeR }, { name: 'shR', a: kneeR, b: FOOT.R }, { name: 'ftR', a: FOOT.R, b: toe(FOOT.R) },
];
const ax = norm3(sub3(J.neck, J.hip)), dp = norm3(cross3([1, 0, 0], ax));                // spine direction, and chest-forward
const T = (f: Sdf): Sdf => frame(f, J.hip, [1, 0, 0], ax, dp);                              // torso space: x across, y up the spine, z to the chest
const L = hypot(...sub3(J.neck, J.hip));

export function rider(): Part[] {
  // ---- jersey: loose, long sleeved, dropped tail
  const trunk = T(join(0.12, egg([0, 0.03, -0.012], [0.176, 0.16, 0.135]), egg([0, 0.22, -0.02], [0.158, 0.2, 0.122]), egg([0, 0.42, -0.005], [0.196, 0.19, 0.138]), limb([-0.13, L - 0.055, -0.01], [0.13, L - 0.055, -0.01], 0.085, 0.085)));
  const sleeve = (s: V3, e: V3, h: V3, k: number): Sdf => creases(creases(join(0.05, limb(s, e, 0.076, 0.054), limb(e, mix3(e, h, 0.86), 0.055, 0.040)), s, e, 0.012, 17, k), e, h, 0.010, 20, k + 3);
  const sl = sleeve(J.sh, elL, J.ha, 1), sr = sleeve(mx(J.sh), mx(elL), mx(J.ha), 9);
  const shell: Sdf = (x, y, z) => smin(trunk(x, y, z), min(sl(x, y, z), sr(x, y, z)), 0.07);
  const wr: Sdf = (x, y, z) => { const v = shell(x, y, z); if (abs(v) > 0.06) return v; const p = sub3([x, y, z], J.hip), a = dot3(p, ax), d = dot3(p, dp); // folds pull from armpits to waist, with a loose blouse at the hem
    const w = sin(a * 46 + abs(x) * 26 + noise(x * 7, y * 7, z * 7) * 3.2) * 0.5 + 0.5; return v + 0.008 * w * w * clamp(1.15 - a * 1.7, 0.1, 1) - 0.010 * clamp(1 - abs(a - 0.02) / 0.09, 0, 1) - 0.004 * noise(x * 12, a * 12, d * 12); };
  const hem = T((_x, y, z) => -(y + 0.115 - z * 0.25)), collar = ball(add3(J.neck, mul3(ax, 0.075)), 0.074);
  const jersey = cut(keep(wr, hem, 0.008), collar, 0.01);
  // ---- race trousers with knee armour under them
  const leg = (h: V3, k: V3, a: V3, s: number): Sdf => { const fw = norm3(sub3(k, mix3(h, a, 0.5))); return creases(creases(join(0.05, limb(h, k, 0.106, 0.076), limb(k, mix3(k, a, 0.94), 0.074, 0.050), egg(add3(k, mul3(fw, 0.022)), [0.062, 0.085, 0.062]), egg(add3(mix3(k, a, 0.33), mul3(fw, -0.028)), [0.055, 0.10, 0.055])), h, k, 0.013, 15, s), k, a, 0.011, 21, s + 5); };
  const lL = leg(J.hj, kneeL, FOOT.L, 2), lR = leg(hjR, kneeR, FOOT.R, 7), seat = T(join(0.09, egg([0, -0.02, -0.005], [0.166, 0.135, 0.128]), egg([-0.075, -0.05, -0.07], [0.09, 0.105, 0.085]), egg([0.075, -0.05, -0.07], [0.09, 0.105, 0.085])));
  const trousers: Sdf = keep((x, y, z) => smin(seat(x, y, z), smin(lL(x, y, z), lR(x, y, z), 0.02), 0.06), T((_x, y) => y - 0.075), 0.008);
  // ---- shoes on the pedals
  const shoe = (a: V3): { up: Sdf; sole: Sdf } => { const s = Math.sign(a[0]), o: V3 = [a[0] + s * 0.004, a[1] - 0.105, a[2] + 0.05]; const up = join(0.035, egg(add3(o, [0, 0.030, 0.075]), [0.047, 0.040, 0.085]), egg(add3(o, [0, 0.040, -0.045]), [0.041, 0.055, 0.062]), limb(add3(o, [0, 0.06, -0.045]), add3(a, [0, 0.015, 0]), 0.045, 0.047)); const sole = box(add3(o, [0, 0.004, 0.02]), [0.047, 0.016, 0.142], 0.014); return { up: keep(up, (_x, y) => -(y - (o[1] + 0.006)), 0.004), sole }; };
  const sL = shoe(FOOT.L), sR = shoe(FOOT.R), shoes = join(0, sL.up, sR.up), soles = join(0, sL.sole, sR.sole);
  // ---- gloves wrapped round the grips
  const glove = (h: V3): Sdf => { const s = Math.sign(h[0]), fs: Sdf[] = []; for (let i = 0; i < 4; i++) { const x = h[0] + s * (-0.034 + i * 0.0225); const k0: V3 = [x, h[1] + 0.012, h[2] + 0.022], k1: V3 = [x, h[1] + 0.006, h[2] + 0.052], k2: V3 = [x, h[1] - 0.030, h[2] + 0.050], k3: V3 = [x, h[1] - 0.036, h[2] + 0.018]; fs.push(limb(k0, k1, 0.0125, 0.012), limb(k1, k2, 0.012, 0.011), limb(k2, k3, 0.011, 0.010)); }
    const el = s > 0 ? elL : mx(elL), wrist = add3(h, mul3(norm3(sub3(el, h)), 0.055)); return join(0.012, join(0.006, ...fs), box(add3(h, [0, 0.010, -0.006]), [0.047, 0.018, 0.036], 0.017), limb(add3(h, [0, 0.008, -0.03]), wrist, 0.030, 0.034), limb(add3(h, [-s * 0.048, 0.004, -0.018]), add3(h, [-s * 0.056, -0.022, 0.022]), 0.014, 0.011)); };
  const gloves = join(0, glove(J.ha), glove(mx(J.ha)));
  // ---- full-face helmet, looking up the road
  const H = J.head, hd = (f: Sdf): Sdf => turnX(frame(f, H, [1, 0, 0], [0, 1, 0], [0, 0, 1]), H, -0.06);
  const crown: Sdf = join(0.05, egg([0, 0.035, -0.018], [0.124, 0.128, 0.150]), egg([0, -0.03, -0.035], [0.114, 0.112, 0.122]));
  const chin: Sdf = (x, y, z) => { const r = hypot(x / 0.108, (z - 0.01) / 0.178); const d = (r - 1) * 0.125; const yy = y + 0.088 - 0.03 * clamp(z / 0.17, 0, 1); return hypot(max(abs(d) - 0.004, 0), max(abs(yy) - 0.024, 0)) - 0.017 + (z < -0.02 ? (-0.02 - z) * 0.6 : 0); };
  let shellH: Sdf = join(0.045, crown, chin);
  shellH = cut(shellH, box([0, -0.004, 0.19], [0.104, 0.046, 0.115], 0.036), 0.012);                                         // eye port
  shellH = cut(shellH, egg([0, -0.055, 0.015], [0.089, 0.115, 0.118]), 0.008);                                                // hollow for the head
  shellH = cut(shellH, mirror(limb([0.036, 0.142, 0.095], [0.045, 0.178, -0.03], 0.015, 0.010)), 0.008);                       // vents
  shellH = cut(shellH, mirror(limb([0.085, 0.118, 0.07], [0.098, 0.120, -0.05], 0.013, 0.009)), 0.008);
  shellH = cut(shellH, mirror(limb([0.024, -0.088, 0.21], [0.055, -0.086, 0.185], 0.0095, 0.0095)), 0.005);                     // mouth vents
  shellH = join(0.012, shellH, mirror(limb([0.115, 0.012, 0.0], [0.082, 0.085, -0.135], 0.010, 0.006)));                        // ridge along the side
  const peak: Sdf = turnX((x, y, z) => { const q = y - 0.135 - 0.20 * x * x * 8 * 0.35 + x * x * 1.7; return max(smax(abs(q) - 0.004, abs(x) - 0.088 + max(0, z - 0.16) * 0.25, 0.01), abs(z - 0.145) - 0.085) - 0.003; }, [0, 0.135, 0.06], -0.10);
  const lens: Sdf = keep(keep(egg([0, 0.0, 0.0], [0.103, 0.13, 0.140]), box([0, -0.004, 0.13], [0.085, 0.036, 0.1], 0.03), 0.004), (_x, _y, z) => -(z - 0.03), 0.002);
  const gframe: Sdf = cut(keep(egg([0, 0, 0], [0.106, 0.133, 0.146]), box([0, -0.004, 0.13], [0.095, 0.047, 0.105], 0.034), 0.004), box([0, -0.004, 0.13], [0.078, 0.030, 0.2], 0.026), 0.003);
  const strap: Sdf = keep(puff(crown, 0.006), (x, y, z) => max(abs(y - 0.006 - z * 0.05) - 0.019, z - 0.05), 0.002);
  const neck = join(0.02, limb(add3(J.neck, [0, -0.03, 0]), add3(H, [0, -0.06, -0.01]), 0.060, 0.058), hd(egg([0, -0.03, 0.02], [0.082, 0.10, 0.108])));
  const every: Sdf = (x, y, z) => min(jersey(x, y, z), trousers(x, y, z), hd(shellH)(x, y, z));
  void every;
  const all: V3 = [-0.62, 0.25, -0.62], hi: V3 = [0.62, 1.95, 0.62], hl: V3 = [-0.2, 1.4, -0.05], hh: V3 = [0.2, 1.85, 0.52];
  // materials: 0 jersey, 1 trousers, 2 black (shoes, straps), 3 helmet, 4 lens, 5 skin, 6 accent (peak), 7 gloves, 8 white sole
  return [
    { f: jersey, mat: 0, lo: all, hi, cell: 0.0085, tris: 9000, bones: [0, 1, 3, 4, 6, 7] }, { f: trousers, mat: 1, lo: all, hi, cell: 0.0085, tris: 7000, bones: [0, 9, 10, 12, 13] },
    { f: shoes, mat: 2, lo: all, hi: [0.4, 0.62, 0.5], cell: 0.006, tris: 1700, bones: [11, 14] }, { f: soles, mat: 8, lo: all, hi: [0.4, 0.62, 0.5], cell: 0.006, tris: 500, bones: [11, 14] }, { f: gloves, mat: 7, lo: [-0.5, 0.9, 0.1], hi: [0.5, 1.25, 0.55], cell: 0.0045, tris: 3000, bones: [5, 8] },
    { f: hd(shellH), mat: 3, lo: hl, hi: hh, cell: 0.005, tris: 4200, bones: [2] }, { f: hd(peak), mat: 6, lo: hl, hi: hh, cell: 0.004, tris: 700, bones: [2] }, { f: hd(lens), mat: 4, lo: hl, hi: hh, cell: 0.005, tris: 300, bones: [2] },
    { f: join(0, hd(gframe), hd(strap)), mat: 2, lo: hl, hi: hh, cell: 0.004, tris: 1100, bones: [2] }, { f: neck, mat: 5, lo: [-0.2, 1.3, -0.1], hi: [0.2, 1.8, 0.4], cell: 0.008, tris: 500, bones: [1, 2] },
  ];
}
/** Ponytail out of the back of the helmet. */
export function ponytail(): Part[] { const h = J.head, pts: V3[] = [[0, -0.05, -0.12], [0, -0.075, -0.19], [0, -0.14, -0.245], [0, -0.24, -0.265], [0, -0.34, -0.25]].map((p) => add3(h, p as V3)), r = [0.022, 0.034, 0.036, 0.028, 0.008]; const f = join(0.03, ...pts.slice(1).map((p, i) => limb(pts[i], p, r[i], r[i + 1]))); return [{ f: (x, y, z) => { const v = f(x, y, z); return abs(v) > 0.05 ? v : v + 0.004 * sin(atan2(x, z - h[2] + 0.22) * 9 + y * 30); }, mat: 9, lo: [-0.1, 1.15, -0.2], hi: [0.1, 1.65, 0.15], cell: 0.006, tris: 900, bones: [2] }]; }

// ------------------------------------------------------------------ the bike
export const BIKE = { R: 0.365, wb: 1.24, bb: [0, 0.355, -0.085] as V3, head: [0, 0.80, 0.375] as V3, headTop: [0, 0.915, 0.335] as V3, bar: [0, 1.045, 0.345] as V3, crank: 0.17 };
const rear: V3 = [0, BIKE.R, -BIKE.wb / 2], front: V3 = [0, BIKE.R, BIKE.wb / 2];
const ob = (a: V3, b: V3, r1: number, r2: number, sx: number): Sdf => { const f = limb([a[0] / sx, a[1], a[2]], [b[0] / sx, b[1], b[2]], r1, r2); return (x, y, z) => f(x / sx, y, z) * min(1, sx); };
export function frameParts(): Part[] {
  const { bb, head, headTop } = BIKE, seatT: V3 = [0, 0.80, -0.205], ss: V3 = [0, 0.60, -0.115];
  const main: Sdf = cut(join(0.035, ob(add3(bb, [0, 0.02, 0.03]), add3(head, [0, 0.0, -0.02]), 0.047, 0.038, 0.78), ob(add3(seatT, [0, -0.045, 0.02]), add3(headTop, [0, -0.035, -0.025]), 0.026, 0.033, 0.8), limb(add3(bb, [0, 0.03, -0.01]), seatT, 0.034, 0.022), limb(head, headTop, 0.036, 0.035), cyl(bb, 0.047, 0.05, 0), ob([0, 0.71, -0.14], [0, 0.765, 0.03], 0.017, 0.015, 0.8)), cyl([0, 0.52, 0.02], 0.02, 0.2, 0), 0.01);
  const arm = (y0: number, z0: number, x0: number): Sdf => mirror(join(0.02, limb([x0, y0, z0], [0.052, (y0 + rear[1]) / 2 + 0.01, (z0 + rear[2]) / 2 - 0.02], 0.017, 0.016), limb([0.052, (y0 + rear[1]) / 2 + 0.01, (z0 + rear[2]) / 2 - 0.02], [0.074, rear[1], rear[2]], 0.016, 0.015)));
  const swing: Sdf = join(0.02, arm(0.40, -0.13, 0.035), arm(0.665, -0.165, 0.034), mirror(cyl([0.074, rear[1], rear[2]], 0.026, 0.012, 0, 0.004)), limb([-0.034, 0.665, -0.165], [0.034, 0.665, -0.165], 0.015, 0.015));
  const rocker: Sdf = mirror(join(0.02, limb([0.044, 0.665, -0.165], [0.044, 0.60, -0.095], 0.017, 0.014), limb([0.044, 0.60, -0.095], [0.044, 0.655, -0.02], 0.014, 0.017)));
  const black: Sdf = join(0.004, limb([0, 0.80, -0.205], [0, 0.862, -0.222], 0.0155, 0.0155), limb([0, 0.655, -0.02], [0, 0.47, 0.055], 0.017, 0.017)); void ss;
  const saddle: Sdf = (x, y, z) => { const t = clamp((z + 0.36) / 0.27, 0, 1), w = 0.068 * (1 - t) ** 0.8 + 0.018; return smax(hypot(x / w, (y - 0.885 + 0.012 * sin(t * PI) - (1 - t) * 0.012) / 0.021) * 0.021 - 0.021, abs(z + 0.225) - 0.135, 0.015); };
  const lo: V3 = [-0.16, 0.24, -0.72], hi: V3 = [0.16, 1.05, 0.5];
  return [{ f: main, mat: 0, lo, hi, cell: 0.005, tris: 3600 }, { f: swing, mat: 0, lo, hi, cell: 0.0045, tris: 2600 }, { f: rocker, mat: 3, lo, hi, cell: 0.004, tris: 700 }, { f: black, mat: 1, lo, hi, cell: 0.004, tris: 500 }, { f: saddle, mat: 1, lo, hi, cell: 0.005, tris: 600 }];
}
/** Fork, bars and controls: everything that turns with the steering. */
export function forkParts(): Part[] {
  const up = norm3(sub3(BIKE.headTop, BIKE.head)), fx = 0.071, top = add3(BIKE.headTop, mul3(up, 0.02)), low = add3(BIKE.head, mul3(up, -0.025)), off: V3 = [0, 0.012, 0.045], T1 = add3(top, off), T0 = add3(low, off), ax: V3 = [fx, front[1], front[2]];
  const crowns: Sdf = join(0.012, mirror(join(0.02, limb(top, add3(T1, [fx, 0, 0]), 0.017, 0.022), limb(low, add3(T0, [fx, 0, 0]), 0.020, 0.024))), limb(low, top, 0.016, 0.016));
  const mid: V3 = add3(mix3(T0, front, 0.42), [fx, 0, 0]);
  const stan: Sdf = mirror(limb(add3(T1, [fx, 0.02, 0]), mid, 0.0175, 0.0175)), lowers: Sdf = join(0.02, mirror(join(0.012, limb(mid, ax, 0.0265, 0.021), cyl(ax, 0.024, 0.018, 0, 0.005))), limb(add3(mid, [-fx * 2, -0.035, -0.02]), add3(mid, [0, -0.035, -0.02]), 0.012, 0.012));
  const b = BIKE.bar, bars: Sdf = join(0.008, mirror(join(0.02, limb([0, b[1], b[2] + 0.012], [0.11, b[1], b[2] + 0.012], 0.0155, 0.0155), limb([0.11, b[1], b[2] + 0.012], [0.21, b[1] + 0.012, b[2] + 0.014], 0.0155, 0.012), limb([0.21, b[1] + 0.012, b[2] + 0.014], [0.40, b[1] + 0.002, b[2] + 0.006], 0.0115, 0.0115))), mirror(limb([0.27, b[1] + 0.004, b[2] + 0.03], [0.27, b[1] - 0.004, b[2] + 0.055], 0.011, 0.013)), mirror(limb([0.275, b[1] - 0.006, b[2] + 0.055], [0.375, b[1] - 0.012, b[2] + 0.075], 0.006, 0.005)), limb(add3(top, [0, 0.01, 0.02]), [0, b[1], b[2] + 0.012], 0.022, 0.025));
  const grips: Sdf = mirror(cyl([0.345, b[1] + 0.006, b[2] + 0.009], 0.0175, 0.062, 0, 0.006));
  const plate: Sdf = turnX(keep(box([0, 0, 0], [0.095, 0.085, 0.004], 0.003), (x, y) => max(abs(x) + y * -0.22 - 0.088, 0) - 0.001 + (abs(x) + y * -0.22 - 0.088), 0.004), [0, 0, 0], 0.25);
  const guard: Sdf = (x, y, z) => { const dy = y - front[1], dz = z - front[2], r = hypot(dy, dz) - 0.392, a = atan2(dy, dz); return max(abs(r + x * x * 6) - 0.003, abs(x) - 0.048, abs(a - 1.95) - 0.55) - 0.002; };
  const lo: V3 = [-0.45, 0.3, 0.2], hi: V3 = [0.45, 1.2, 0.75], s: V3 = [-0.12, 0.3, 0.2], S: V3 = [0.12, 1.05, 0.75];
  return [{ f: crowns, mat: 1, lo: s, hi: S, cell: 0.004, tris: 900 }, { f: stan, mat: 2, lo: s, hi: S, cell: 0.004, tris: 400 }, { f: lowers, mat: 3, lo: s, hi: S, cell: 0.004, tris: 1500 }, { f: bars, mat: 1, lo, hi, cell: 0.004, tris: 1800 }, { f: grips, mat: 4, lo, hi, cell: 0.004, tris: 500 }, { f: frame(plate, [0, b[1] - 0.055, b[2] + 0.105], [1, 0, 0], [0, 1, 0], [0, 0, 1]), mat: 5, lo, hi, cell: 0.0035, tris: 400 }, { f: guard, mat: 1, lo: s, hi: S, cell: 0.004, tris: 500 }];
}
void ring; void cos;
