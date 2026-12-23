// Plants built from the baked leaf sheet: every leaf is a photograph on a curved card, lit as part of a round crown,
// glowing when the sun is behind it and moving in the wind.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { art } from './art';
import { light, TIME } from './sky';

/** Tiles of the leaf sheet as [x, y, w, h] in quarters, y from the top. */
export const T = { money: [0, 0, 1, 1], moneyTall: [1, 0, 1, 1], bough: [2, 0, 1, 1], crown: [3, 0, 1, 1], anthurium: [0, 1, 1, 1], fern: [1, 1, 1, 1], calathea: [2, 1, 1, 1], flower: [3, 1, 1, 1], palm: [0, 2, 1, 2], banana: [1, 2, 0.5, 2], dry: [1.5, 2.95, 0.5, 1.05], tallGrass: [2, 2, 1, 1], grass: [3, 2, 1, 1], nettle: [2, 3, 1, 1], weed: [3, 3, 1, 1] } as const;
type Tile = readonly [number, number, number, number];
let seed = 77; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const reseed = (n: number) => { seed = n; };

const mats = new Map<string, THREE.MeshLambertMaterial>();
const AMB = (n: string, ao: string) => `reflectedLight.indirectDiffuse += diffuseColor.rgb * mix(vec3(${light.ambGround.join(',')}), vec3(${light.ambSky.join(',')}), ${n}) * ${ao};`;
const f = (x: number) => x.toFixed(4);

/** Leaves (cut-out cards). `sway` is how far tips travel in the wind. */
export function leafMaterial(high: boolean): THREE.MeshLambertMaterial {
  const key = `leaf${high}`; const had = mats.get(key); if (had) return had;
  const m = new THREE.MeshLambertMaterial({ map: art.leaves, alphaTest: 0.42, side: THREE.DoubleSide, vertexColors: true }); m.alphaToCoverage = high;
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = TIME; s.uniforms.lN = { value: art.leavesN }; s.uniforms.uBark = { value: art.map.bark };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aBend; uniform float uT; varying float vAo; varying vec3 vWood;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vAo = color.r; vWood = vec3(-1.); if (color.g < 0.) { vAo = .55; vWood = vec3(color.r, -color.g, color.b); } // trunks: the colour is their tint
        #ifdef USE_INSTANCING
          vec3 ip = instanceMatrix[3].xyz; float ph = ip.x * .13 + ip.z * .17; float g = .6 + .4 * sin(uT * .45 + ip.x * .012 + ip.z * .009);
          transformed.xz += vec2(sin(uT * 1.5 + ph), cos(uT * 1.2 + ph)) * aBend * .16 * g; transformed.y += sin(uT * 3.4 + ph + position.x * 1.7 + position.z) * aBend * .055 * g;
        #endif`)
      .replace('#include <color_vertex>', `#ifdef USE_INSTANCING_COLOR
          vColor = vec4(instanceColor.rgb, 1.);
        #else
          vColor = vec4(1.);
        #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D lN, uBark; varying float vAo; varying vec3 vWood;')
      .replace('#include <alphatest_fragment>', `diffuseColor.a = (diffuseColor.a - .42) / max(fw, .06) + .5; if (diffuseColor.a < .5${high ? ' - .45' : ''}) discard; diffuseColor.a = clamp(diffuseColor.a, 0., 1.); diffuseColor.rgb *= 1.28;`.replace(/^/, `bool wood = vWood.x >= 0.; float fw = fwidth(diffuseColor.a); if (wood) { diffuseColor = vec4(texture2D(uBark, vMapUv).rgb * vWood, 1.);\n#ifdef USE_INSTANCING_COLOR\ndiffuseColor.rgb *= vColor.rgb;\n#endif\n} else { `) + ' }')
      .replace('#include <normal_fragment_begin>', `float faceDirection = 1.; vec3 normal = normalize(vNormal); ${high ? 'vec3 ln = texture2D(lN, vMapUv).xyz * 2. - 1.; normal = normalize(normal + vec3(ln.xy, ln.z * .3) * .55);' : ''} vec3 nonPerturbedNormal = normal;`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        { vec3 V = normalize(vViewPosition); vec3 L = normalize((viewMatrix * vec4(${light.sun.toArray().map(f).join(',')}, 0.)).xyz); float up = dot(normal, normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz)) * .5 + .5;
          ${AMB('up', 'vAo * 1.05')}
          float back = wood ? 0. : pow(clamp(dot(-V, L), 0., 1.), 3.) * .85 + .12 * clamp(-dot(normal, L), 0., 1.);                       // light through the leaf
          reflectedLight.directDiffuse *= .35 + .65 * vAo;
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.1, .45) * directLight.color * .30 * back * vAo; }`);
  };
  m.customProgramCacheKey = () => key; mats.set(key, m); return m;
}

/** Trunks and stems: scanned bark, with the same sky light as the leaves. */
export function barkMaterial(kind: 'bark' | 'palmbark', tint = 0xffffff): THREE.MeshLambertMaterial {
  const key = `${kind}${tint}`; const had = mats.get(key); if (had) return had;
  const m = new THREE.MeshLambertMaterial({ map: art.map[kind], color: tint, normalMap: art.nor[kind], normalScale: new THREE.Vector2(1.2, 1.2) });
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${AMB('.55', '.62')}`); };
  m.customProgramCacheKey = () => key; mats.set(key, m); return m;
}

// ---------------------------------------------------------------------------------------------- geometry
type V3 = [number, number, number];
interface Cards { pos: number[]; nor: number[]; uv: number[]; col: number[]; bend: number[]; idx: number[] }
export const cards = (): Cards => ({ pos: [], nor: [], uv: [], col: [], bend: [], idx: [] });
export function cardGeo(c: Cards): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(); const a = (n: string, d: number[], k: number) => g.setAttribute(n, new THREE.Float32BufferAttribute(d, k));
  a('position', c.pos, 3); a('normal', c.nor, 3); a('uv', c.uv, 2); a('color', c.col, 3); a('aBend', c.bend, 1); g.setIndex(c.idx); return g;
}
const uvOf = (t: Tile, u: number, v: number): [number, number] => { const e = 0.004; return [(t[0] + (e + u * (1 - 2 * e)) * t[2]) / 4, 1 - (t[1] + (1 - (e + v * (1 - 2 * e))) * t[3]) / 4]; };

/** One flat card: centre, the direction of its up edge and its right edge, normal taken from a crown centre. */
function card(c: Cards, t: Tile, o: THREE.Vector3, right: THREE.Vector3, up: THREE.Vector3, ctr: THREE.Vector3, bend: number, ao: (p: THREE.Vector3) => number) {
  const b = c.pos.length / 3;
  for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
    const p = o.clone().addScaledVector(right, u - 0.5).addScaledVector(up, v - 0.5), n = p.clone().sub(ctr).normalize(); n.y = n.y * 0.8 + 0.25; n.normalize();
    c.pos.push(p.x, p.y, p.z); c.nor.push(n.x, n.y, n.z); c.uv.push(...uvOf(t, u, v)); const k = ao(p); c.col.push(k, k, k); c.bend.push(bend);
  }
  c.idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
}

/** A long leaf that arches and droops: palm frond or banana leaf, folded along its midrib. */
function longLeaf(c: Cards, t: Tile, base: THREE.Vector3, yaw: number, rise: number, len: number, wid: number, droop: number, seg: number, fold: number, ao: number) {
  let p = base.clone(), a = rise; const fw = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), side = new THREE.Vector3(fw.z, 0, -fw.x); const b = c.pos.length / 3;
  for (let i = 0; i <= seg; i++) {
    const v = i / seg, dirv = fw.clone().multiplyScalar(Math.cos(a)).setY(Math.sin(a)), nrm = fw.clone().multiplyScalar(-Math.sin(a)).setY(Math.cos(a));
    for (const u of [0, 0.5, 1]) {
      const k = (u - 0.5) * 2, q = p.clone().addScaledVector(side, k * wid / 2).addScaledVector(nrm, (k ? 1 : 0) * fold * wid * 0.5 * (k ? 1 : 0));
      const n = nrm.clone().addScaledVector(side, k * 0.45).setY(Math.abs(nrm.y) + 0.35).normalize(), s = ao * (0.55 + 0.45 * Math.min(1, v * 2.2));
      c.pos.push(q.x, q.y, q.z); c.nor.push(n.x, n.y, n.z); c.uv.push(...uvOf(t, u, v)); c.col.push(s, s, s); c.bend.push(v * v * 2.6);
    }
    if (i < seg) { const r = b + i * 3; c.idx.push(r, r + 1, r + 3, r + 1, r + 4, r + 3, r + 1, r + 2, r + 4, r + 2, r + 5, r + 4); }
    p = p.clone().addScaledVector(dirv, len / seg); a -= droop / seg * (0.4 + v * 1.4);
  }
}

/** A tapering, bending tube through points (trunk or limb). */
export function tube(pts: V3[], r: number[], sides: number, vScale = 1.4): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], idx: number[] = []; let along = 0; const up = new THREE.Vector3(0.01, 0, 1).normalize();
  pts.forEach((p, i) => {
    const a = new THREE.Vector3(...pts[Math.max(0, i - 1)]), b = new THREE.Vector3(...pts[Math.min(pts.length - 1, i + 1)]), t = b.sub(a).normalize(), x = new THREE.Vector3().crossVectors(up, t).normalize(), y = new THREE.Vector3().crossVectors(t, x);
    if (i) along += new THREE.Vector3(...p).distanceTo(new THREE.Vector3(...pts[i - 1]));
    for (let k = 0; k <= sides; k++) { const th = (k / sides) * Math.PI * 2, n = x.clone().multiplyScalar(Math.cos(th)).addScaledVector(y, Math.sin(th)); pos.push(p[0] + n.x * r[i], p[1] + n.y * r[i], p[2] + n.z * r[i]); nor.push(n.x, n.y, n.z); uv.push((k / sides) * Math.max(1, Math.round(r[0] * 4)), along / vScale); }
    if (i) for (let k = 0; k < sides; k++) { const q = (i - 1) * (sides + 1) + k, d = q + sides + 1; idx.push(q, d, q + 1, q + 1, d, d + 1); }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}

const PALM = new THREE.Color(1.51, 1.63, 1.92); // how much paler the palm scan is than the tree one
/** For distant plants: put the trunk on the same card material (the leaf shader paints it with the real bark), so a tree is one draw. */
export function oneDraw(p: Plant): THREE.BufferGeometry {
  if (!p.wood) return p.leaf;
  const w = p.wood, n = w.attributes.position.count, uv = w.attributes.uv as THREE.BufferAttribute, col = new Float32Array(n * 3), t = new THREE.Color(p.tint ?? 0xc8bca8); if (p.bark === 'palmbark') t.multiply(PALM);
  for (let i = 0; i < n; i++) col.set([t.r, -Math.max(0.01, t.g), t.b], i * 3); // a negative green marks it as trunk for the leaf shader
  const g = new THREE.BufferGeometry(); g.setAttribute('position', w.attributes.position); g.setAttribute('normal', w.attributes.normal); g.setAttribute('uv', uv); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aBend', new THREE.BufferAttribute(new Float32Array(n), 1)); g.setIndex(w.index);
  return mergeGeometries([g, p.leaf])!;
}

export interface Plant { wood?: THREE.BufferGeometry; leaf: THREE.BufferGeometry; bark?: 'bark' | 'palmbark'; tint?: number }
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function coconutPalm(lod: 0 | 1, s: number): Plant {
  reseed(s); const h = 8.5 + rnd() * 3.5, lean = 0.6 + rnd() * 1.6, N = lod ? 4 : 11, pts: V3[] = [], r: number[] = [];
  for (let i = 0; i <= N; i++) { const t = i / N; pts.push([lean * t * t * 1.4, h * t, Math.sin(t * 2) * 0.25]); r.push(0.15 + 0.12 * Math.exp(-t * 9) - 0.035 * t); }
  const top = V(...pts[N]), c = cards(), n = lod ? 9 : 19;
  for (let i = 0; i < n; i++) { const t = i / n, rise = lod ? 0.75 - t * 0.9 : 1.15 - t * 1.75; longLeaf(c, T.palm, top.clone(), i * 2.399 + rnd() * 0.3, rise, 4.3 + rnd() * 0.8, lod ? 1.9 : 1.5, 1.25 + rnd() * 0.5, lod ? 2 : 6, 0.3, 1.12 - t * 0.45); }
  if (!lod) for (let i = 0; i < 4; i++) longLeaf(c, T.dry, top.clone().setY(top.y - 0.15), rnd() * 6.28, -0.9 - rnd() * 0.4, 2.6, 0.9, 0.5, 3, 0.2, 0.75);
  const wood = [tube(pts, r, lod ? 4 : 8, 1.1)];
  if (!lod) for (let i = 0; i < 7; i++) { const g = new THREE.SphereGeometry(0.15, 7, 5); const a = i * 0.9; g.translate(top.x + Math.cos(a) * 0.3, top.y - 0.28 - (i % 2) * 0.16, top.z + Math.sin(a) * 0.3); wood.push(g); }
  return { wood: mergeGeometries(wood)!, leaf: cardGeo(c), bark: 'palmbark', tint: 0xf4ead8 };
}

export function bananaPlant(lod: 0 | 1, s: number): Plant {
  reseed(s); const c = cards(), wood: THREE.BufferGeometry[] = [];
  for (let k = 0; k < (lod ? 1 : 3); k++) { const x = k ? Math.cos(k * 2.3) * 0.7 : 0, z = k ? Math.sin(k * 2.3) * 0.7 : 0, h = 2.3 - k * 0.55; wood.push(tube([[x, -0.2, z], [x, h * 0.6, z], [x + 0.05, h, z]], [0.15, 0.12, 0.07], lod ? 4 : 7));
    const n = lod ? 6 : 8; for (let i = 0; i < n; i++) longLeaf(c, T.banana, V(x, h - 0.1, z), i * 2.399 + k, 1.25 - (i / n) * 0.75, 2.5 - k * 0.4 + rnd() * 0.4, 0.72, 1.5 + rnd() * 0.5, lod ? 2 : 5, 0.18, 1.1); }
  return { wood: mergeGeometries(wood)!, leaf: cardGeo(c), bark: 'palmbark', tint: 0x9fb06a };
}

interface TreeOpt { h: number; crownR: number; crownH: number; trunk: number; cards: number; size: number; tiles: Tile[]; limbs: number; spread: number; tint: number }
function broadleaf(o: TreeOpt, lod: 0 | 1, s: number): Plant {
  reseed(s); const wood: THREE.BufferGeometry[] = [], c = cards(), y0 = o.h - o.crownH * 0.55, ctr = V(0, o.h - o.crownH * 0.15, 0), kx = (rnd() - 0.5) * 1.2, kz = (rnd() - 0.5) * 1.2;
  const mid: V3 = [kx * 0.6, y0 * 0.6, kz * 0.6], fork: V3 = [kx, y0, kz];
  wood.push(tube(lod ? [[0, -0.5, 0], fork] : [[0, -0.6, 0], [0, 0.5, 0], [kx * 0.25, y0 * 0.28, kz * 0.2], mid, fork, [kx * 1.1, y0 + o.crownH * 0.4, kz]], lod ? [o.trunk, o.trunk * 0.5] : [o.trunk * 1.9, o.trunk * 1.15, o.trunk * 0.92, o.trunk * 0.8, o.trunk * 0.62, o.trunk * 0.25], lod ? 4 : 9, 2.4));
  const ends: THREE.Vector3[] = [];
  for (let i = 0; i < o.limbs; i++) { const a = i * 2.399 + rnd() * 0.5, rr = o.crownR * (0.45 + rnd() * 0.4) * o.spread, y = y0 + o.crownH * (0.15 + rnd() * 0.55), e = V(kx + Math.cos(a) * rr, y, kz + Math.sin(a) * rr); ends.push(e);
    if (!lod) { const st = rnd() * 0.5; wood.push(tube([[kx * (1 - st * 0.4), y0 * (1 - st * 0.3), kz * (1 - st * 0.4)], [kx + (e.x - kx) * 0.5, (y0 + e.y) / 2 - 0.1, kz + (e.z - kz) * 0.5], [e.x, e.y, e.z]], [o.trunk * 0.42, o.trunk * 0.28, 0.04], 5, 2.4)); } }
  // the crown is a handful of separate leafy domes, one on each limb end, with sky showing between them
  const domes = [{ p: V(kx * 1.1, y0 + o.crownH * 0.50, kz), r: o.crownR * 0.56 }, ...ends.map((e, i) => ({ p: e.clone(), r: o.crownR * (0.36 + ((i * 7) % 5) * 0.045) }))], all = domes.reduce((t, d) => t + d.r * d.r, 0);
  const lo = y0 - o.crownH * 0.1, total = lod ? Math.max(9, Math.round(o.cards * 0.3)) : o.cards, sz = o.size * (lod ? 1.45 : 0.86); let j = 0;
  for (const dm of domes) {
    const n = Math.max(1, Math.round(total * dm.r * dm.r / all)); if (lod && dm.r < o.crownR * 0.4 && j > total) break;
    const ao = (p: THREE.Vector3) => { const d = p.clone().sub(dm.p).divideScalar(dm.r); return THREE.MathUtils.clamp(0.50 + 0.34 * d.y + 0.16 * d.length() + 0.30 * (p.y - lo) / o.crownH, 0.2, 1.2); }, heart = dm.p.clone().lerp(ctr, 0.25).setY(dm.p.y - dm.r * 0.5);
    for (let i = 0; i < n; i++) {
      const a = (j++) * 2.39996, v = (i + 0.5) / n, up1 = 1 - v * 1.28, el = Math.asin(Math.max(-0.4, up1)), rr = 0.7 + rnd() * 0.35, d = V(Math.cos(a) * Math.cos(el), Math.sin(el), Math.sin(a) * Math.cos(el)), p = V(dm.p.x + d.x * dm.r * rr, dm.p.y + d.y * dm.r * 0.72 * rr, dm.p.z + d.z * dm.r * rr);
      const nrm = d.clone().add(V((rnd() - 0.5) * 1.1, rnd() * 0.5, (rnd() - 0.5) * 1.1)).normalize(), right = V(0, 1, 0).cross(nrm).normalize(), up = nrm.clone().cross(right).normalize(), roll = (rnd() - 0.5) * 1.6, k = sz * (0.75 + rnd() * 0.5);
      const R = right.clone().multiplyScalar(Math.cos(roll)).addScaledVector(up, Math.sin(roll)), U = up.clone().multiplyScalar(Math.cos(roll)).addScaledVector(right, -Math.sin(roll));
      card(c, o.tiles[Math.floor(rnd() * o.tiles.length)], p, R.multiplyScalar(k), U.multiplyScalar(k), heart, 0.5 + p.y / o.h * 0.7, ao);
    }
  }
  return { wood: mergeGeometries(wood)!, leaf: cardGeo(c), bark: 'bark', tint: o.tint };
}
export const giantTree = (l: 0 | 1, s: number) => broadleaf({ h: 19 + (s % 3) * 2, crownR: 6.2, crownH: 6.5, trunk: 0.42, cards: 62, size: 3.9, tiles: [T.bough, T.bough, T.crown], limbs: 7, spread: 1.25, tint: 0xd8d0c0 }, l, s);
export const midTree = (l: 0 | 1, s: number) => broadleaf({ h: 9.5 + (s % 3), crownR: 3.7, crownH: 6.6, trunk: 0.24, cards: 46, size: 2.7, tiles: [T.bough, T.crown, T.moneyTall, T.bough], limbs: 5, spread: 0.9, tint: 0xb0a090 }, l, s);
export const rubberTree = (l: 0 | 1, s: number) => broadleaf({ h: 11, crownR: 2.7, crownH: 5.2, trunk: 0.15, cards: 24, size: 2.5, tiles: [T.crown, T.bough, T.crown], limbs: 4, spread: 0.9, tint: 0xf2ece0 }, l, s);
export const moneyTree = (l: 0 | 1, s: number) => broadleaf({ h: 5.4, crownR: 2.2, crownH: 4.2, trunk: 0.11, cards: 22, size: 2.1, tiles: [T.money, T.moneyTall], limbs: 4, spread: 0.8, tint: 0xa89a80 }, l, s);

export function bamboo(lod: 0 | 1, s: number): Plant {
  reseed(s); const wood: THREE.BufferGeometry[] = [], c = cards(), n = lod ? 4 : 13;
  for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.15 + (i % 4) * 0.16, h = 8.5 + rnd() * 4, L = 1.2 + rnd() * 2.2, pts: V3[] = [], rs: number[] = [], N = lod ? 2 : 6;
    for (let k = 0; k <= N; k++) { const t = k / N; pts.push([Math.cos(a) * (r + L * t * t), h * t * (1 - 0.12 * t * t), Math.sin(a) * (r + L * t * t)]); rs.push(0.055 * (1 - t * 0.75)); }
    wood.push(tube(pts, rs, lod ? 3 : 5, 0.8));
    for (let k = 0; k < (lod ? 3 : 4); k++) { const t = 0.42 + k * 0.17, p = V(Math.cos(a) * (r + L * t * t), h * t, Math.sin(a) * (r + L * t * t)), y = rnd() * 6.28, z = lod ? 2.8 : 1.9; card(c, T.crown, p, V(Math.cos(y) * z, 0, Math.sin(y) * z), V(0.2 * z, z, 0), V(0, h * 0.5, 0), t * 1.6, () => 0.55 + t * 0.5); } }
  return { wood: mergeGeometries(wood)!, leaf: cardGeo(c), bark: 'palmbark', tint: 0xa9b060 };
}

/** Low plants: a few crossed cards standing on the ground, tipped outwards. */
export function lowPlant(tiles: Tile[], size: number, n: number, s: number, lean = 0.25, spread = 0.25): Plant {
  reseed(s); const c = cards();
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI + rnd() * 0.5, z = size * (0.8 + rnd() * 0.4), off = V((rnd() - 0.5) * size * spread * 2, 0, (rnd() - 0.5) * size * spread * 2), R = V(Math.cos(a) * z, 0, Math.sin(a) * z), out = V(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(rnd() < 0.5 ? 1 : -1), U = V(0, z, 0).addScaledVector(out, lean * z);
    card(c, tiles[i % tiles.length], off.addScaledVector(U, 0.5).add(V(0, -0.04 * z, 0)), R, U, V(0, -size * 0.8, 0), 0, (p) => 0.42 + 0.7 * Math.min(1, p.y / (size * 0.8))); }
  c.bend = c.pos.filter((_, i) => i % 3 === 1).map((y) => Math.max(0, y) * 0.35 / Math.max(0.6, size));
  return { leaf: cardGeo(c) };
}

/** A tree seen from half a kilometre: a few crossed cards and a sliver of trunk. */
export function speck(kind: 'tree' | 'palm' | 'banana' | 'bamboo', h: number, r: number, s: number): THREE.BufferGeometry {
  reseed(s); const c = cards(), low = kind === 'banana' ? 0.8 : kind === 'bamboo' ? h * 0.15 : h - r * 1.25, mid = V(0, (low + h) / 2, 0), ao = (p: THREE.Vector3) => 0.42 + 0.7 * THREE.MathUtils.clamp((p.y - low) / (h - low), 0, 1);
  if (kind === 'palm' || kind === 'banana') { const n = kind === 'palm' ? 7 : 5; for (let i = 0; i < n; i++) longLeaf(c, kind === 'palm' ? T.palm : T.banana, V(0, kind === 'palm' ? h : 2, 0), i * 2.399, 0.5 - (i / n) * 0.5, r, kind === 'palm' ? 2 : 0.9, 0.9, 1, 0.2, 0.95); }
  else { for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI + s; card(c, i % 2 ? T.crown : T.bough, mid.clone().add(V((rnd() - 0.5) * r * 0.5, (rnd() - 0.5) * r * 0.2, (rnd() - 0.5) * r * 0.5)), V(Math.cos(a) * r * 2.1, 0, Math.sin(a) * r * 2.1), V(0, (h - low) * 1.25, 0), V(0, low, 0), 0, ao); } card(c, T.crown, V(0, h - r * 0.45, 0), V(r * 1.8, 0, 0), V(0, 0.4 * r, r * 1.8), V(0, low, 0), 0, ao); }
  const leaf = cardGeo(c), top = kind === 'palm' ? h : low + r * 0.5; if (kind === 'banana' || kind === 'bamboo') return leaf;
  return oneDraw({ leaf, wood: tube([[0, -0.5, 0], [0, top, 0]], [0.28, 0.16], 3) });
}
