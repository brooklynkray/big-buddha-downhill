// The racer on a downhill bike: sculpted body with a proper skeleton. Hands stay on the bars and feet on the pedals while
// the body crouches, leans, pedals and lands, so every movement comes from the riding itself.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { model, paintMaterial, sculpt, tag, type Paint } from './sculpt';

export interface RiderColours { jersey: number; pants: number; helmet: number; frame: number; accent: number; skin?: number; hair?: number; name?: string; number?: number }
export interface Pose { yaw: number; lean: number; pitch: number; spin: number; pedal: number; tuck: number; steer: number; crouch: number; air: number; comp: number; trick: number; trickKind: number; shift: number; look: number; roll: number; flip: number; whip: number; punch: number; punchWind: number; kick: number; side: number; flinch: number; fist: number; fall: number; fallSide: number; shake: number }
export const restPose = (): Pose => ({ yaw: 0, lean: 0, pitch: 0, spin: 0, pedal: 0, tuck: 0, steer: 0, crouch: 0, air: 0, comp: 0, trick: 0, trickKind: 0, shift: 0, look: 0, roll: 0, flip: 0, whip: 0, punch: 0, punchWind: 0, kick: 0, side: 1, flinch: 0, fist: 0, fall: 0, fallSide: 1, shake: 0 });

type V = THREE.Vector3; const v = (a: ArrayLike<number>) => new THREE.Vector3(a[0], a[1], a[2]);
const UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);

let shared: { rest: ReturnType<typeof prep>; wheel: THREE.BufferGeometry; wheelLo: THREE.BufferGeometry; crank: THREE.BufferGeometry; frames: THREE.BufferGeometry[] } | null = null;
function prep() {
  const b = Object.fromEntries(sculpt.bones.map((x) => [x.name, { a: v(x.a), b: v(x.b) }])), hip = b.pelvis.a, neck = b.chest.b, bike = sculpt.bike;
  const seg = (a: V, c: V, side: V) => { const y = c.clone().sub(a).normalize(), z = side.clone().cross(y).normalize(), x = y.clone().cross(z); return new THREE.Matrix4().makeBasis(x, y, z).setPosition(a); };
  const limbInv = (a: V, m: V, c: V) => { const n = m.clone().sub(a).cross(c.clone().sub(m)).normalize(); return { up: seg(a, m, n).invert(), lo: seg(m, c, n).invert() }; };
  const top = v(bike.headTop), head = v(bike.head);
  return { b, hip, neck, seg, bb: v(bike.bb), steerAxis: top.clone().sub(head).normalize(), headTop: top, front: new THREE.Vector3(0, bike.R, bike.wb / 2), rear: new THREE.Vector3(0, bike.R, -bike.wb / 2),
    inv: { aL: limbInv(b.upL.a, b.upL.b, b.foL.b), aR: limbInv(b.upR.a, b.upR.b, b.foR.b), lL: limbInv(b.thL.a, b.thL.b, b.shL.b), lR: limbInv(b.thR.a, b.thR.b, b.shR.b) } };
}
/** Wheel: knobbly tyre, deep rim, thirty two spokes, hub and brake disc. Materials: 0 rubber, 1 rim, 2 spokes and disc. */
function wheelGeo(full: boolean): THREE.BufferGeometry {
  const R = sculpt.bike.R, p: THREE.BufferGeometry[] = [tag(new THREE.TorusGeometry(R - 0.031, 0.030, full ? 10 : 6, full ? 56 : 24).rotateY(Math.PI / 2), 0)];
  p.push(tag(new THREE.TorusGeometry(R - 0.066, 0.013, 6, full ? 48 : 20).scale(1, 1, 1.25).rotateY(Math.PI / 2), 1), tag(new THREE.CylinderGeometry(0.022, 0.022, 0.1, 10).rotateZ(Math.PI / 2), 1));
  if (full) { const n = 54; for (let i = 0; i < n; i++) for (const [x, r, w] of [[-0.010, R, 0.013], [0.010, R, 0.013], [-0.026, R - 0.010, 0.011], [0.026, R - 0.010, 0.011]]) { const a = ((i + (x > 0 ? 0.5 : 0) + (Math.abs(x) > 0.02 ? 0.25 : 0)) / n) * Math.PI * 2; p.push(tag(new THREE.BoxGeometry(w, 0.008, 0.019).rotateZ(-x * 26).translate(x, r - 0.001, 0).rotateX(a), 0)); } }
  const ns = full ? 32 : 12; for (let i = 0; i < ns; i++) { const a = (i / ns) * Math.PI * 2, s = i % 2 ? 1 : -1, off = (i % 4 < 2 ? 1 : -1) * 0.22, L = R - 0.075; p.push(tag(new THREE.CylinderGeometry(0.0014, 0.0014, L, 3).rotateZ(s * 0.10).rotateX(off).translate(s * 0.022, L / 2, 0).rotateX(a), 2)); }
  p.push(tag(new THREE.RingGeometry(0.068, 0.10, full ? 36 : 14, 1).rotateY(-Math.PI / 2).translate(-0.036, 0, 0), 2), tag(new THREE.RingGeometry(0.068, 0.10, full ? 36 : 14, 1).rotateY(Math.PI / 2).translate(-0.035, 0, 0), 2));
  return mergeGeometries(p)!;
}
function crankGeo() { // left arm forward (+x side), right arm back
  const p: THREE.BufferGeometry[] = []; const L = sculpt.bike.crank;
  for (const s of [1, -1]) { p.push(tag(new THREE.CapsuleGeometry(0.0125, L, 4, 8).rotateX(Math.PI / 2).translate(s * 0.082, 0, (s * L) / 2), 1)); }
  p.push(tag(new THREE.TorusGeometry(0.066, 0.006, 6, 32).rotateY(Math.PI / 2).translate(-0.058, 0, 0), 2), tag(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 12).rotateZ(Math.PI / 2), 2));
  for (let i = 0; i < 4; i++) p.push(tag(new THREE.BoxGeometry(0.006, 0.066, 0.014).translate(-0.058, 0.033, 0).rotateX((i * Math.PI) / 2), 2));
  return mergeGeometries(p)!;
}
const pedalGeo = (s: number) => tag(new THREE.BoxGeometry(0.105, 0.016, 0.105, 1, 1, 1).translate(s * 0.142, -0.004, 0), 1);
function driveGeo(front: V, rear: V) { // chain runs, cassette
  const p: THREE.BufferGeometry[] = []; for (const y of [0.064, -0.064]) { const a = new THREE.Vector3(-0.058, front.y + y, front.z), b = new THREE.Vector3(-0.058, rear.y + y * 0.5, rear.z), m = a.clone().add(b).multiplyScalar(0.5); p.push(tag(new THREE.BoxGeometry(0.007, 0.009, a.distanceTo(b)).rotateX(Math.atan2(-(a.y - b.y), a.z - b.z)).translate(m.x, m.y, m.z), 2)); }
  for (let i = 0; i < 6; i++) p.push(tag(new THREE.CylinderGeometry(0.03 + i * 0.006, 0.03 + i * 0.006, 0.0025, 18).rotateZ(Math.PI / 2).translate(-0.060 + i * 0.005, rear.y, rear.z), 2)); p.push(tag(new THREE.BoxGeometry(0.014, 0.10, 0.03).translate(-0.075, rear.y - 0.075, rear.z + 0.01), 1)); return mergeGeometries(p)!;
}
function coilGeo() { class C extends THREE.Curve<THREE.Vector3> { constructor() { super(); } getPoint(t: number) { const a = t * Math.PI * 2 * 7; return new THREE.Vector3(Math.cos(a) * 0.029, t * 0.13, Math.sin(a) * 0.029); } } const a = new THREE.Vector3(0, 0.505, 0.04), b = new THREE.Vector3(0, 0.655, -0.02), g = new THREE.TubeGeometry(new C(), 90, 0.0052, 5); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, b.clone().sub(a).normalize())); g.translate(a.x, a.y, a.z); return tag(g, 6); }

/** Name and race number printed on the back of the jersey. */
export function backPrint(name: string, num: number, ink = '#ffffff'): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d')!; x.textAlign = 'center'; x.fillStyle = ink; x.textBaseline = 'middle';
  let s = 46; const f = () => { x.font = `800 ${s}px "Barlow Condensed", "Arial Narrow", sans-serif`; }; f(); const t = name.toUpperCase().slice(0, 14); while (x.measureText(t).width > 220 && s > 18) { s -= 2; f(); } x.fillText(t, 128, 46);
  x.font = 'italic 900 150px "Barlow Condensed", "Arial Narrow", sans-serif'; x.fillText(String(num), 124, 158); const tx = new THREE.CanvasTexture(c); tx.anisotropy = 4; return tx;
}

const KIT = `float ja = dot(vBind - vec3(0., .99, -.34), vec3(0., .7228, .6910)); float jd = dot(vBind - vec3(0., .99, -.34), vec3(0., -.6910, .7228));
  if (mi == 0) { float ax = abs(vBind.x); vec3 acc = uPal[6].rgb, drk = uPal[1].rgb * .55;
    float sw = ja - ax * .55; pcol = mix(pcol, drk, smoothstep(.0, .004, .055 - ja + ax * .25)); float st = smoothstep(.003, .0, abs(sw - .13) - .020); pcol = mix(pcol, acc, st); pcol = mix(pcol, vec3(.9), smoothstep(.002, .0, abs(sw - .172) - .006));
    if (ax > .24) { float t = ax; pcol = mix(uPal[0].rgb, drk, smoothstep(.0, .004, t - .335)); pcol = mix(pcol, acc, smoothstep(.003, .0, abs(t - .325) - .010)); }
    vec2 bu = vec2(.5 - vBind.x / .30, (ja - .16) / .30); if (jd < -.02 && ax < .15 && bu.y > 0. && bu.y < 1.) pcol = mix(pcol, uInk, texture2D(uBack, bu).a * .96);
    gRough += .06 * sin(vBind.x * 900.) * sin(vBind.y * 900.); }
  if (mi == 1) { float sd = smoothstep(.003, 0., abs(vBind.z * .5 + vBind.y - .56) - .014); pcol = mix(pcol, uPal[6].rgb, sd * step(.0, abs(vBind.x) - .15)); }
  if (mi == 3) { float hy = vBind.y - 1.6; float s1 = abs(hy - .06 - abs(vBind.x) * .35 + (vBind.z - .2) * .45); pcol = mix(pcol, uPal[6].rgb, smoothstep(.003, 0., s1 - .016) * step(.015, hy)); pcol = mix(pcol, vec3(.03), smoothstep(.002, 0., abs(s1 - .026) - .004) * step(.015, hy)); if (hy < -.062) pcol = mix(pcol, uPal[0].rgb, .9); }`;

export interface RiderModel { root: THREE.Group; body: THREE.Group; pose: Pose; wheels: THREE.Object3D[]; colours: RiderColours; solo: boolean; /** full body, without small parts, with a shadow, and whether every part casts it */ setLod(near: boolean, far?: boolean, shade?: boolean, whole?: boolean): void; apply(): void; tint(c: RiderColours): void; dispose(): void }

/** Chain and spring never move against the frame, so they are drawn with it. */
function joined(l: THREE.BufferGeometry[]) {
  return mergeVertices(mergeGeometries(l.map((g) => {
    const from = g.index ? g.toNonIndexed() : g, c = new THREE.BufferGeometry();
    for (const [k, size] of [['position', 3], ['normal', 3], ['aMat', 2]] as const) { const a = from.attributes[k], f = new Float32Array(a.count * size); for (let i = 0; i < a.count; i++) for (let j = 0; j < size; j++) f[i * size + j] = a.getComponent(i, j); c.setAttribute(k, new THREE.BufferAttribute(f, size)); }
    return c;
  }))!);
}

export function buildRider(c: RiderColours, o: { near?: boolean; ponytail?: boolean } = {}): RiderModel {
  if (!shared) { const rest = prep(); shared = { rest, wheel: wheelGeo(true), wheelLo: wheelGeo(false), crank: crankGeo(), frames: ['frame.0', 'frame.1'].map((n) => joined([model(n), driveGeo(rest.bb, rest.rear), coilGeo()])) }; }
  const S = shared, B = S.rest, bike = sculpt.bike, root = new THREE.Group(), body = new THREE.Group(), sprung = new THREE.Group(), steer = new THREE.Group(), man = new THREE.Group(), small: THREE.Object3D[] = []; root.add(body, man); body.add(sprung); man.matrixAutoUpdate = false;
  const see = { value: o.near ? 0 : 1 }, comp = { value: 0 }, back = { value: backPrint(c.name ?? '', c.number ?? 1) as THREE.Texture }, ink = { value: new THREE.Color(0xffffff) };
  const skinPal = (k: RiderColours): Paint[] => [[k.jersey, 0.78], [k.pants, 0.82], [0x101012, 0.7], [k.helmet, 0.22], [0xff7a1a, 0.06, 0.85], [k.skin ?? 0xb98058, 0.55], [k.accent, 0.35], [0x17181b, 0.75], [0xe9e7e2, 0.7], [k.hair ?? 0x1b120c, 0.45]];
  const bikePal = (k: RiderColours): Paint[] => [[k.frame, 0.20, 0.25], [0x121316, 0.42, 0.3], [0xc9a24a, 0.18, 0.9], [k.accent, 0.28, 0.2], [0x1a1a1a, 0.9], [0xf4f4f2, 0.5], [k.accent, 0.35, 0.3]], wheelPal: Paint[] = [[0x111112, 0.92], [0x17181a, 0.35, 0.4], [0xb9bcc0, 0.28, 0.9]];
  const suit = paintMaterial(skinPal(c), { key: 'suit', seen: see, fragment: KIT, head: 'uniform sampler2D uBack; uniform vec3 uInk;', uniforms: { uBack: back, uInk: ink }, grime: 0.16 });
  const metal = paintMaterial(bikePal(c), { key: 'bike', head: 'uniform float uComp;', seen: see, uniforms: { uComp: comp }, vertex: 'if (position.y < .72 && position.z < 0. && aMat.x < .5) transformed.y += uComp * smoothstep(-.16, -.62, position.z);', grime: 0.3,
    fragment: 'if (mi == 0) { float sp = vBind.z * 1.0 + vBind.y * .55; pcol = mix(pcol, uPal[3].rgb, smoothstep(.004, 0., abs(sp - .34) - .022) * step(.035, abs(vBind.x) + .02)); pcol = mix(pcol, vec3(.92), smoothstep(.003, 0., abs(sp - .40) - .006)); }' });
  const forkM = paintMaterial(bikePal(c), { key: 'fork', head: 'uniform float uComp;', seen: see, uniforms: { uComp: comp }, vertex: 'if ((aMat.x > 2.5 && aMat.x < 3.5) || (position.y < .8 && aMat.x < 1.5 && position.z > .5)) transformed.y += uComp;', grime: 0.3 }), wheelM = paintMaterial(wheelPal, { key: 'wheel', seen: see, grime: 0.45 });
  // skeleton: we work the bone matrices out ourselves
  const bones = sculpt.bones.map((d) => { const b = new THREE.Bone(); b.name = d.name; b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; return b; }), skel = new THREE.Skeleton(bones, bones.map(() => new THREE.Matrix4())), bi = Object.fromEntries(bones.map((b) => [b.name, b.matrixWorld])) as Record<string, THREE.Matrix4>;
  const skinned = (n: string) => { const m = new THREE.SkinnedMesh(model(n), suit); m.bindMode = 'detached'; m.bind(skel, new THREE.Matrix4()); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; man.add(m); return m; };
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D) => { const x = new THREE.Mesh(g, m); x.castShadow = true; x.receiveShadow = true; to.add(x); return x; };
  const near = o.near ?? false, bodies = near ? [skinned('rider.0')] : [skinned('rider.0'), skinned('rider.1')]; const hair = o.ponytail ? skinned('ponytail.0') : null; if (hair) hair.name = 'hair';
  const frames = [mesh(S.frames[0], metal, sprung), mesh(S.frames[1], metal, sprung)], forks = [mesh(model('fork.0'), forkM, steer), mesh(model('fork.1'), forkM, steer)]; sprung.add(steer);
  const fw = new THREE.Group(), rw = new THREE.Group(); fw.position.copy(B.front); rw.position.copy(B.rear); steer.add(fw); sprung.add(rw); const wf = [mesh(S.wheel, wheelM, fw), mesh(S.wheelLo, wheelM, fw)], wr = [mesh(S.wheel, wheelM, rw), mesh(S.wheelLo, wheelM, rw)];
  const crank = new THREE.Group(); crank.position.copy(B.bb); sprung.add(crank); small.push(mesh(S.crank, metal, crank)); const pedals = [1, -1].map((s) => mesh(pedalGeo(s), metal, sprung)); small.push(...pedals);

  const pose = restPose(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), q = new THREE.Quaternion(), T = (p: V, r: THREE.Quaternion, from: V, out: THREE.Matrix4) => out.makeRotationFromQuaternion(r).multiply(m2.makeTranslation(-from.x, -from.y, -from.z)).premultiply(m1.makeTranslation(p.x, p.y, p.z));
  const reach = (a: V, c0: V, l1: number, l2: number, pole: V, inv: { up: THREE.Matrix4; lo: THREE.Matrix4 }, up: THREE.Matrix4, lo: THREE.Matrix4) => {
    const d = c0.clone().sub(a), D = Math.min(d.length(), (l1 + l2) * 0.998), u = d.clone().normalize(), x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(1e-6, l1 * l1 - x * x)), p = pole.clone().addScaledVector(u, -pole.dot(u)).normalize(), m = a.clone().addScaledVector(u, x).addScaledVector(p, h), c1 = a.clone().addScaledVector(u, D);
    const n = m.clone().sub(a).cross(c1.clone().sub(m)).normalize(); up.multiplyMatrices(B.seg(a, m, n), inv.up); lo.multiplyMatrices(B.seg(m, c1, n), inv.lo); return c1; };
  const steerAt = new THREE.Vector3(), rotHands = new THREE.Quaternion();

  const apply = () => {
    const P = pose, tk = P.trick; root.rotation.set(0, P.yaw, 0); body.rotation.set(P.pitch + P.flip, 0, P.lean + P.roll, 'YXZ'); body.position.set(0, 0, 0);
    if (P.flip || P.roll) { const c0 = new THREE.Vector3(0, 0.85, 0), r = c0.clone().applyEuler(new THREE.Euler(P.flip, 0, P.roll)); body.position.copy(c0.sub(r)); }  // flips turn about the rider's middle
    // knocked off: the bike lies down and skids, the rider is thrown clear, tumbles, sits up and gets back on
    const fl = P.fall, fs = -P.fallSide, S01 = THREE.MathUtils.smoothstep, bikeDown = fl > 0 ? S01(fl, 0, 0.16) * (1 - S01(fl, 0.80, 0.95)) : 0, thrown = fl > 0 ? S01(fl, 0, 0.14) * (1 - S01(fl, 0.78, 0.98)) : 0, sit = S01(fl, 0.52, 0.70);
    if (bikeDown) { body.rotation.z += -fs * bikeDown * 1.42; body.rotation.y = fs * bikeDown * 0.5; body.position.y += bikeDown * 0.10; body.position.x -= fs * bikeDown * 0.25; }
    comp.value = P.comp; sprung.position.y = -P.comp; fw.position.y = B.front.y + P.comp; rw.position.y = B.rear.y + P.comp; for (const w of [...wf, ...wr]) w.rotation.x = P.spin;
    // tricks move the bike away from the rider: 1 tabletop (bike laid flat), 2 tailwhip kick, 3 superman stretch
    const tab = P.trickKind === 1 ? tk : 0, sup = P.trickKind === 3 ? tk : 0, bar = P.trickKind === 2 ? tk : 0;
    q.setFromAxisAngle(B.steerAxis, -P.steer - tab * 0.5 + bar * 0.9); steer.quaternion.copy(q); steerAt.copy(B.headTop); steer.position.copy(steerAt).sub(steerAt.clone().applyQuaternion(q)); rotHands.copy(q);
    crank.rotation.x = P.pedal; const cr = bike.crank, ped = [1, -1].map((s) => new THREE.Vector3(0, -Math.sin(P.pedal) * cr * s, Math.cos(P.pedal) * cr * s)); pedals.forEach((m, i) => { m.position.copy(B.bb).add(ped[i]); m.rotation.x = 0.06; });
    // hips and spine
    const low = P.crouch * 0.15 + P.tuck * 0.10 - P.air * 0.03, bob = Math.sin(P.pedal * 2) * 0.012 * (1 - P.tuck), hip = B.hip.clone().add(new THREE.Vector3(P.shift * 0.10 + tab * 0.12, -low + bob + sup * 0.36 + tab * 0.05, -P.crouch * 0.10 - P.air * 0.07 * (1 - sup) - P.tuck * 0.05 - sup * 0.34));
    const bend = P.tuck * 0.34 + P.crouch * 0.24 - P.air * 0.05 * (1 - sup) + sup * 0.68, spine = new THREE.Quaternion().setFromEuler(new THREE.Euler(bend, P.shift * 0.18, -P.shift * 0.16 - P.lean * 0.25, 'YXZ')), blow = P.punch + P.kick, twist = new THREE.Quaternion().setFromEuler(new THREE.Euler(P.flinch * 0.12, -P.side * (P.punch * 0.55 - P.punchWind * 0.45), -P.side * P.punch * 0.34 + P.side * P.kick * 0.42 - P.flinch * P.fallSide * 0.5, 'YXZ')), chestQ = spine.clone().multiply(twist).multiply(new THREE.Quaternion()).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(P.tuck * 0.05, -P.steer * 0.35 + P.shift * 0.1, 0)));
    hip.x += P.side * P.kick * 0.12 - P.side * P.punch * -0.05 - P.flinch * P.fallSide * 0.08; if (thrown) { spine.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.25 + sit * 0.35, 0, 0)), thrown); chestQ.slerp(spine, thrown); } T(hip, spine, B.hip, bi.pelvis); const mid = B.hip.clone().lerp(B.neck, 0.45), midW = mid.clone().applyMatrix4(bi.pelvis); T(midW, chestQ, mid, bi.chest);
    const neckW = B.neck.clone().applyMatrix4(bi.chest), headQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-P.pitch * 0.6 + P.tuck * -0.05 + P.crouch * 0.05 - P.flip * 0.15, -P.steer * 0.9 + P.look - P.side * (blow + P.punchWind) * 0.75, -P.lean * 0.55 - P.roll * 0.2, 'YXZ')); T(neckW, headQ, B.neck, bi.head);
    // arms
    for (const s of ['L', 'R'] as const) { const sg = s === 'L' ? 1 : -1, mine = sg === -P.side, hand = B.b[`ha${s}`].a.clone().sub(steerAt).applyQuaternion(rotHands).add(steerAt), sh = B.b[`up${s}`].a.clone().applyMatrix4(bi.chest); const chestTo = (x: number, y: number, z: number) => sh.clone().add(new THREE.Vector3(x, y, z).applyQuaternion(chestQ)); let pole = new THREE.Vector3(sg, 0.35 + P.tuck * -0.4, -0.35);
      if (mine && P.punchWind) hand.lerp(chestTo(sg * 0.02, 0.02, 0.20), P.punchWind); if (mine && P.punch) { hand.lerp(chestTo(sg * 0.60, 0.04, 0.10), P.punch); } if (sg === 1 && P.fist) hand.lerp(chestTo(0.26 + P.shake * 0.05, 0.44, 0.10 + P.shake * 0.06), P.fist); if (thrown) { hand.lerp(chestTo(sg * (0.42 - sit * 0.1), 0.15 - sit * 0.5, 0.18 + sit * 0.05), thrown); pole.lerp(new THREE.Vector3(sg, -0.3, -0.6), thrown); }
      reach(sh, hand, sculpt.len.upper, sculpt.len.fore, pole, B.inv[`a${s}`], bi[`up${s}`], bi[`fo${s}`]); { const free = Math.max(thrown, mine ? Math.max(P.punch, P.punchWind) : 0, sg === 1 ? P.fist : 0), hq = free ? rotHands.clone().slerp(chestQ.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(sg === 1 && P.fist ? -1.3 * P.fist : 0, 0, mine ? sg * 1.1 * P.punch : 0))), free) : rotHands; const end = hand.clone().sub(sh); const L = sculpt.len.upper + sculpt.len.fore; if (end.length() > L * 0.995) hand.copy(sh).addScaledVector(end.normalize(), L * 0.995); T(hand, hq, B.b[`ha${s}`].a, bi[`ha${s}`]); }
      // legs
      const i = s === 'L' ? 0 : 1, rest = B.b[`ft${s}`].a, foot = rest.clone().setY(B.bb.y + 0.09).setZ(B.bb.z).add(ped[i]); if (sup) foot.lerp(new THREE.Vector3(sg * 0.12, 1.42, -1.47), sup); if (tab) foot.y += tab * 0.02; const hj = B.b[`th${s}`].a.clone().applyMatrix4(bi.pelvis); if (mine && P.kick) foot.lerp(hj.clone().add(new THREE.Vector3(sg * 0.78, -0.06, 0.10)), P.kick); if (thrown) foot.lerp(hj.clone().add(new THREE.Vector3(sg * 0.22, -0.62 + sit * 0.36, 0.22 + sit * 0.34).applyQuaternion(spine)), thrown); const end = reach(hj, foot, sculpt.len.thigh, sculpt.len.shin, new THREE.Vector3(sg * (0.35 + P.crouch * 0.4 + sg * P.shift * 0.5), 0.3, 1), B.inv[`l${s}`], bi[`th${s}`], bi[`sh${s}`]);
      T(end, q.setFromAxisAngle(X, Math.cos(P.pedal) * 0.0 + sup * 1.1 + 0.10 * Math.sin(P.pedal) * sg), rest, bi[`ft${s}`]); }
    // the rider rides with the bike's frame, unless they have parted company
    body.updateMatrix(); sprung.updateMatrix(); man.matrix.multiplyMatrices(body.matrix, sprung.matrix);
    if (thrown) {
      const air = S01(fl, 0, 0.12), roll = S01(fl, 0.02, 0.50) * Math.PI * 2 + S01(fl, 0, 0.14) * 1.35 * (1 - sit), hipY = 0.24 + Math.sin(Math.min(1, fl / 0.22) * Math.PI) * 0.75 * (1 - S01(fl, 0.2, 0.24));
      const at = new THREE.Vector3(fs * (0.5 * air + 1.0 * S01(fl, 0, 0.35)), hipY, 0.35 * air), rq = new THREE.Quaternion().setFromEuler(new THREE.Euler(sit * -0.5, 0, -fs * roll, 'YXZ'));
      const p0 = new THREE.Vector3(), q0 = new THREE.Quaternion(), s0 = new THREE.Vector3(), hipNow = hip.clone().applyMatrix4(man.matrix); man.matrix.decompose(p0, q0, s0); q0.slerp(rq, thrown); hipNow.lerp(at, thrown); const off = hip.clone().applyQuaternion(q0); man.matrix.compose(hipNow.sub(off), q0, s0.set(1, 1, 1));
    }
    man.matrixWorldNeedsUpdate = true;
    if (P.whip) { for (const g of [...frames, ...forks]) void g; }
  };
  const paint = (m: THREE.Material, p: Paint[]) => (m.userData.pal as THREE.Vector4[]).forEach((a, i) => { const e = p[Math.min(i, p.length - 1)], k = new THREE.Color(e[0]); a.set(k.r, k.g, k.b, e[1]); });
  const self: RiderModel = { root, body, pose, wheels: [fw, rw], colours: c, apply, solo: near, setLod(n, far = false, shade = true, whole = true) { const key = `${far}${shade}${whole}`; if (key !== small[0].userData.key) { for (const m of small) { m.visible = !far; m.userData.key = key; } root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = shade && (whole || (!small.includes(o) && o !== hair)); }); } bodies.forEach((b, i) => { b.visible = bodies.length === 1 || (i === 0) === n; }); frames[0].visible = n; frames[1].visible = !n; forks[0].visible = n; forks[1].visible = !n; wf[0].visible = wr[0].visible = n; wf[1].visible = wr[1].visible = !n; },
    tint(k) { self.colours = k; paint(suit, skinPal(k)); paint(metal, bikePal(k)); paint(forkM, bikePal(k)); back.value.dispose(); back.value = backPrint(k.name ?? '', k.number ?? 1); const l = new THREE.Color(k.jersey), y = l.r * 0.3 + l.g * 0.6 + l.b * 0.1; ink.value.set(y > 0.42 ? 0x111111 : 0xffffff); },
    dispose() { for (const m of [suit, metal, forkM, wheelM]) m.dispose(); back.value.dispose(); skel.dispose(); } };
  const move = root.updateMatrixWorld.bind(root); root.updateMatrixWorld = (f) => { if (root.visible) move(f); };
  self.tint(c); self.setLod(near); apply(); return self;
}

/** Simple pose for cyclists out on the road. */
export function poseRider(m: RiderModel, yaw: number, lean: number, pitch: number, spin: number, pedal: number, tuck: boolean) { const p = m.pose; p.yaw = yaw; p.lean = lean; p.pitch = pitch; p.spin = spin; p.pedal = pedal; p.tuck = tuck ? 1 : 0; m.apply(); }
