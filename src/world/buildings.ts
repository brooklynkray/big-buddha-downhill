// Extruded OSM building footprints: rendered walls with windows, shop fronts by the road, hipped or flat roofs, signs.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Building } from '../core/data';
import type { Route } from '../core/route';
import { sign } from './textures';
import { art } from './art';
import { facadeMaterial } from './facade';

const STOREY = 3.2;
const WALL_TINTS = [0xefe6d2, 0xe6d2a2, 0xe0bd6c, 0xd9a58a, 0xaac6cf, 0xb4cdb0, 0xf1eee6, 0xdcc08c, 0xd8a9a6, 0xd9d2bc];
const AWNINGS = [0x1f6fbf, 0xd8312b, 0x2f8f55, 0xf2a71b, 0xe9e9e9, 0x7a3fa0];
// Fallback signs for shop fronts OSM says nothing about: common Thai shop types. Mapped places use pois.ts signs.
export const SHOP_SIGNS: [string, string, string, string?][] = [
  ['ร้านอาหาร', '#c8102e', '#fff', 'THAI FOOD'], ['ร้านกาแฟ', '#4a2c1a', '#f5deb3', 'COFFEE'], ['ซ่อมรถ', '#1f4fa0', '#fff', 'MOTORBIKE REPAIR'],
  ['ร้านขายยา', '#0a8a4a', '#fff', 'PHARMACY'], ['MASSAGE', '#7a2e8c', '#ffe9ff', 'นวดแผนไทย'], ['เช่ารถ', '#ff8c00', '#111', 'BIKE RENTAL'],
  ['LAUNDRY', '#2a9fd6', '#fff', 'ซักรีด'], ['ร้านตัดผม', '#1a1a1a', '#ffd400', 'BARBER'], ['TATTOO', '#111', '#e33', 'สัก'],
  ['ข้าวมันไก่', '#ffd400', '#c00', 'CHICKEN RICE'], ['ก๋วยเตี๋ยว', '#d62d20', '#fff', 'NOODLES'], ['ร้านทอง', '#b8860b', '#fff', 'GOLD'],
  ['วัสดุก่อสร้าง', '#0b5394', '#fff', 'HARDWARE'], ['คลินิก', '#e6f2ff', '#0b5394', 'CLINIC'],
];

function rng(seed: number) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

/** Minimum-area oriented rectangle of a polygon (via its convex hull edges). */
function obb(poly: [number, number][]) {
  const hull = convexHull(poly);
  let best = { area: Infinity, cx: 0, cz: 0, ux: 1, uz: 0, hw: 0, hd: 0 };
  for (let i = 0; i < hull.length; i++) {
    const [ax, az] = hull[i], [bx, bz] = hull[(i + 1) % hull.length];
    let ux = bx - ax, uz = bz - az; const L = Math.hypot(ux, uz); if (L < 1e-6) continue; ux /= L; uz /= L;
    let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
    for (const [x, z] of hull) { const u = x * ux + z * uz, v = -x * uz + z * ux; minU = Math.min(minU, u); maxU = Math.max(maxU, u); minV = Math.min(minV, v); maxV = Math.max(maxV, v); }
    const area = (maxU - minU) * (maxV - minV);
    if (area < best.area) {
      const cu = (minU + maxU) / 2, cv = (minV + maxV) / 2;
      best = { area, cx: cu * ux - cv * uz, cz: cu * uz + cv * ux, ux, uz, hw: (maxU - minU) / 2, hd: (maxV - minV) / 2 };
    }
  }
  return best;
}
function convexHull(pts: [number, number][]): [number, number][] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: [number, number][] = [], up: [number, number][] = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
function signedArea(p: [number, number][]) { let a = 0; for (let i = 0; i < p.length; i++) { const [x1, z1] = p[i], [x2, z2] = p[(i + 1) % p.length]; a += x1 * z2 - x2 * z1; } return a / 2; }

interface Bin { pos: number[]; uv: number[]; col: number[]; idx: number[]; id: number[] }
let house = 0; // which building is being drawn, so each gets its own mix of windows
const bin = (): Bin => ({ pos: [], uv: [], col: [], idx: [], id: [] });
function quad(b: Bin, a: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, e: THREE.Vector3, uv: number[], col: THREE.Color) {
  const i = b.pos.length / 3;
  for (const v of [a, c, d, e]) { b.pos.push(v.x, v.y, v.z); b.col.push(col.r, col.g, col.b); b.id.push(house); }
  b.uv.push(...uv);
  // wound so the face points out of a CCW (in x,-z) footprint, which is the side you see from the street
  b.idx.push(i, i + 2, i + 1, i, i + 3, i + 2);
}
function tri(b: Bin, a: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, uv: number[], col: THREE.Color) {
  const i = b.pos.length / 3;
  for (const v of [a, c, d]) { b.pos.push(v.x, v.y, v.z); b.col.push(col.r, col.g, col.b); b.id.push(house); }
  b.uv.push(...uv); b.idx.push(i, i + 2, i + 1);
}
function toMesh(b: Bin, m: THREE.Material) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(b.col, 3));
  if (b.id.length * 3 === b.pos.length) { g.setAttribute('aId', new THREE.Float32BufferAttribute(b.id, 1)); g.setAttribute('uv2f', g.attributes.uv); }
  g.setIndex(b.idx); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, m); mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
}

export interface BuildingInfo { poly: [number, number][]; base: number; top: number; shop: boolean; s: number; lateral: number }

export function buildBuildings(list: Building[], route: Route, height: (x: number, z: number) => number, opts: { townFrom: number; skipNear?: { x: number; z: number; r: number }[]; signs?: Map<number, [string, string, string, string?]> }) {
  const group = new THREE.Group();
  const walls = bin(), shops = bin(), tiles = bin(), metal = bin(), flat = bin(), awn = bin(), plain = bin();
  const boxQ = (c: THREE.Vector3, ax: THREE.Vector3, ay: THREE.Vector3, az: THREE.Vector3, colr: THREE.Color) => {
    // box from centre and three half-axis vectors (5 visible faces)
    const P = (i: number, j: number, k: number) => c.clone().addScaledVector(ax, i).addScaledVector(ay, j).addScaledVector(az, k);
    const u = [0, 0, 1, 0, 1, 1, 0, 1];
    quad(plain, P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1), u, colr);
    quad(plain, P(1, -1, -1), P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1), u, colr);
    quad(plain, P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), u, colr);
    quad(plain, P(1, -1, 1), P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), u, colr);
    quad(plain, P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1), u, colr);
  };
  const signs: THREE.Mesh[] = [], tanks: THREE.Matrix4[] = [];
  const info: BuildingInfo[] = [];
  const col = new THREE.Color();
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  let n = 0;
  for (const [bi, b] of list.entries()) {
    const tagged = opts.signs?.get(bi);
    let poly = b.poly.slice();
    if (poly.length > 3 && poly[0][0] === poly[poly.length - 1][0] && poly[0][1] === poly[poly.length - 1][1]) poly.pop();
    if (poly.length < 3) continue;
    if (signedArea(poly) < 0) poly = poly.reverse();
    const area = Math.abs(signedArea(poly));
    if (area < 6) continue;
    const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length, cz = poly.reduce((a, p) => a + p[1], 0) / poly.length;
    if (opts.skipNear?.some((q) => Math.hypot(q.x - cx, q.z - cz) < q.r)) continue;
    const r = rng(Math.floor(cx * 31 + cz * 17)); house = (bi * 0.6180339) % 1;
    const pr = route.project(v(cx, 0, cz));
    const town = pr.s > opts.townFrom;
    // town frontage gets shops; anywhere, a building OSM says is a shop (or has one mapped inside) gets its real kind of sign
    const shop = (town && pr.dist < 32 && area > 25) || (!!tagged && pr.dist < 40 && area > 10);
    let levels = b.levels ?? (shop ? 2 + (r() < 0.45 ? 1 : 0) : area < 45 ? 1 : r() < 0.3 ? 2 : 1);
    if (b.type === 'roof' || b.type === 'shed' || b.type === 'hut') levels = 1;
    levels = Math.min(levels, 8);
    const hs = poly.map(([x, z]) => height(x, z)).filter((h) => !Number.isNaN(h));
    if (!hs.length) continue;
    const ground = Math.min(...hs), groundMax = Math.max(...hs);
    const base = ground - 0.3;
    const top = groundMax + levels * STOREY;
    col.setHex(WALL_TINTS[Math.floor(r() * WALL_TINTS.length)]);
    if (b.type === 'roof') {
      // open-sided shelter: just a roof on posts (posts omitted)
    } else {
      let along = 0;
      const flatRoof = shop || area > 600 || b.type === 'commercial' || b.type === 'retail';
      const parapet = flatRoof ? 0.9 : 0;
      r(); void 0;
      const awnCol = new THREE.Color(AWNINGS[Math.floor(r() * AWNINGS.length)]);
      for (let i = 0; i < poly.length; i++) {
        const [x1, z1] = poly[i], [x2, z2] = poly[(i + 1) % poly.length];
        const L = Math.hypot(x2 - x1, z2 - z1);
        const u0 = along / 4, u1 = (along + L) / 4; along += L;
        const nx = (z2 - z1) / (L || 1), nz = -(x2 - x1) / (L || 1);
        // is this wall the shop's front? (faces the race road)
        let front = false;
        if (shop && L > 2.5) {
          const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2, m = route.project(v(mx, 0, mz), pr.s, 60), rp = route.pointAt(m.s);
          const dx = rp.x - mx, dz = rp.z - mz, dl = Math.hypot(dx, dz) || 1;
          front = (dx * nx + dz * nz) / dl > 0.45 && m.dist < 40;
        }
        if (front) {
          const gTop = groundMax + STOREY;
          quad(shops, v(x1, base, z1), v(x2, base, z2), v(x2, gTop, z2), v(x1, gTop, z1), [-u0, (base - groundMax) / STOREY, -u1, (base - groundMax) / STOREY, -u1, 0.999, -u0, 0.999], col); // u runs right-to-left along a CCW edge seen from outside
          quad(walls, v(x1, gTop, z1), v(x2, gTop, z2), v(x2, top + parapet, z2), v(x1, top + parapet, z1), [-u0, 0, -u1, 0, -u1, (top + parapet - gTop) / STOREY, -u0, (top + parapet - gTop) / STOREY], col);
          // sloping metal awning over the pavement
          const out = 1.9, yA = gTop - 0.25, yB = gTop - 0.85;
          quad(awn, v(x1, yA, z1), v(x2, yA, z2), v(x2 + nx * out, yB, z2 + nz * out), v(x1 + nx * out, yB, z1 + nz * out), [0, 0, L / 2, 0, L / 2, 1, 0, 1], awnCol);
          // some upstairs flats have a balcony with a rail and washing out
          for (let f = 1; f < levels; f++) if (L > 5 && r() < 0.5) {
            const w = Math.min(L * 0.42, 3.4), my = groundMax + f * STOREY + (f === 1 ? 0.92 : 0.12), mx = (x1 + x2) / 2, mz = (z1 + z2) / 2, ex = (x2 - x1) / L, ez = (z2 - z1) / L, rail = new THREE.Color([0x3a3d40, 0xe8e4da, 0x5c4632][Math.floor(r() * 3)]), D = 0.55, at = (a: number, o: number, y: number) => v(mx + ex * a + nx * o, y, mz + ez * a + nz * o);
            boxQ(at(0, D, my), v(ex * w, 0, ez * w), v(0, 0.08, 0), v(nx * D, 0, nz * D), new THREE.Color(0xb9b2a6)); boxQ(at(0, D * 2 - 0.04, my + 1.02), v(ex * w, 0, ez * w), v(0, 0.03, 0), v(nx * 0.03, 0, nz * 0.03), rail);
            for (let k = 0; k <= w * 5; k++) boxQ(at(-w + (k / Math.floor(w * 5)) * w * 2 * 0.99, D * 2 - 0.04, my + 0.52), v(ex * 0.012, 0, ez * 0.012), v(0, 0.48, 0), v(nx * 0.012, 0, nz * 0.012), rail);
            if (r() < 0.6) for (let k = 0; k < 4; k++) boxQ(at(-w * 0.7 + k * 0.62, D * 1.3, my + 1.25), v(ex * 0.22, 0, ez * 0.22), v(0, 0.33, 0), v(nx * 0.01, 0, nz * 0.01), new THREE.Color([0xd8d2c6, 0x3f6f94, 0xb5483a, 0xe0b23c, 0x4c7d5a][Math.floor(r() * 5)]));
          }
          // air-con units on the upper floors
          for (let f = 1; f < levels; f++) for (let k = 0; k < Math.floor(L / 4); k++) {
            if (r() < 0.45) continue;
            const t = (k + 0.5 + (r() - 0.5) * 0.4) / Math.floor(L / 4);
            const cx2 = x1 + (x2 - x1) * t + nx * 0.2, cz2 = z1 + (z2 - z1) * t + nz * 0.2;
            const yy = groundMax + f * STOREY + 0.8;
            boxQ(v(cx2, yy, cz2), v((x2 - x1) / L * 0.42, 0, (z2 - z1) / L * 0.42), v(0, 0.3, 0), v(nx * 0.2, 0, nz * 0.2), new THREE.Color(0xeeeeea));
          }
        } else {
          quad(walls, v(x1, base, z1), v(x2, base, z2), v(x2, top + parapet, z2), v(x1, top + parapet, z1), [-u0, (base - groundMax) / STOREY, -u1, (base - groundMax) / STOREY, -u1, levels + parapet / STOREY, -u0, levels + parapet / STOREY], col);
        }
      }
    }
    // roof
    const o = obb(poly);
    if (shop || area > 600 || b.type === 'commercial' || b.type === 'retail') {
      // flat concrete roof with a parapet lip
      const cxz = poly.map(([x, z]) => v(x, top + 0.01, z));
      const shape = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
      const sg = new THREE.ShapeGeometry(shape); sg.rotateX(-Math.PI / 2); sg.translate(0, top + 0.02, 0);
      const p = sg.attributes.position as THREE.BufferAttribute;
      const start = flat.pos.length / 3;
      for (let k = 0; k < p.count; k++) { flat.pos.push(p.getX(k), p.getY(k), p.getZ(k)); flat.uv.push(p.getX(k) / 6, p.getZ(k) / 6); flat.col.push(0.85, 0.83, 0.8); }
      const idx = sg.index!.array; for (let k = 0; k < idx.length; k += 3) flat.idx.push(start + idx[k], start + idx[k + 2], start + idx[k + 1]);
      void cxz;
      // steel water tanks on the roof, as on every shophouse in Thailand
      if (area > 40 && r() < 0.7) { const tx = o.cx + (r() - 0.5) * o.hw, tz = o.cz + (r() - 0.5) * o.hd; tanks.push(new THREE.Matrix4().compose(v(tx, top + 0.95, tz), new THREE.Quaternion().setFromAxisAngle(v(0, 1, 0), r() * 6), v(1, 1, 1))); if (r() < 0.4) tanks.push(new THREE.Matrix4().makeTranslation(tx + 1.35, top + 0.95, tz)); }
    } else {
      const ov = 0.6;
      const hw = o.hw + ov, hd = o.hd + ov;
      const ux = o.ux, uz = o.uz, wx = -uz, wz = ux;
      const ridgeH = Math.min(hd, hw) * 0.55 + 0.4;
      const along = hw >= hd;
      const [a, bb] = along ? [hw, hd] : [hd, hw];
      const ax = along ? ux : wx, az = along ? uz : wz, bx = along ? wx : ux, bz = along ? wz : uz;
      const P = (s: number, t: number, y: number) => v(o.cx + ax * s + bx * t, y, o.cz + az * s + bz * t);
      const y0 = top, y1 = top + ridgeH;
      const ridge = Math.max(0, a - bb);
      const target = r() < 0.55 ? tiles : metal;
      const rc = target === metal ? [0x2f7d4f, 0x2f7d4f, 0x2a5fa8, 0x9a3b2f, 0x8a8a8a][Math.floor(r() * 5)] : 0xffffff;
      const c2 = new THREE.Color(rc);
      quad(target, P(-a, -bb, y0), P(a, -bb, y0), P(ridge, 0, y1), P(-ridge, 0, y1), [0, 0, 2 * a / 3, 0, (a + ridge) / 3, bb / 3, (a - ridge) / 3, bb / 3], c2);
      quad(target, P(a, bb, y0), P(-a, bb, y0), P(-ridge, 0, y1), P(ridge, 0, y1), [0, 0, 2 * a / 3, 0, (a + ridge) / 3, bb / 3, (a - ridge) / 3, bb / 3], c2);
      tri(target, P(a, -bb, y0), P(a, bb, y0), P(ridge, 0, y1), [0, 0, 2 * bb / 3, 0, bb / 3, bb / 3], c2);
      tri(target, P(-a, bb, y0), P(-a, -bb, y0), P(-ridge, 0, y1), [0, 0, 2 * bb / 3, 0, bb / 3, bb / 3], c2);
    }
    // shop sign on the wall facing the race road
    if (shop) {
      let best = -1, bestD = Infinity;
      for (let i = 0; i < poly.length; i++) {
        const [x1, z1] = poly[i], [x2, z2] = poly[(i + 1) % poly.length];
        if (Math.hypot(x2 - x1, z2 - z1) < 3) continue;
        const m = route.project(v((x1 + x2) / 2, 0, (z1 + z2) / 2));
        if (m.dist < bestD) { bestD = m.dist; best = i; }
      }
      if (best >= 0) {
        const [x1, z1] = poly[best], [x2, z2] = poly[(best + 1) % poly.length];
        const L = Math.hypot(x2 - x1, z2 - z1);
        const [txt, bg, fg, sub] = tagged ?? SHOP_SIGNS[n++ % SHOP_SIGNS.length];
        const w = Math.min(L * 0.92, 9);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.25), new THREE.MeshStandardMaterial({ map: sign(txt, { bg, fg, sub, w: 512, h: 140 }), roughness: 0.42, emissive: 0x111111 }));
        // outward normal of a CCW (in x,-z) polygon edge
        const nx = (z2 - z1) / L, nz = -(x2 - x1) / L;
        const out = 1;
        m.position.set((x1 + x2) / 2 + nx * out * 0.35, groundMax + STOREY + 0.2, (z1 + z2) / 2 + nz * out * 0.35);
        m.rotation.y = Math.atan2(nx * out, nz * out);
        const ex = (x2 - x1) / L, ez = (z2 - z1) / L; boxQ(m.position.clone().add(v(-nx * 0.11, 0, -nz * 0.11)), v(ex * w / 2, 0, ez * w / 2).multiplyScalar(1.008), v(0, 0.65, 0), v(nx * 0.09, 0, nz * 0.09), new THREE.Color(0x3a3a3c));
        signs.push(m);
      }
    }
    info.push({ poly, base, top, shop, s: pr.s, lateral: pr.lateral });
  }
  const std = (k: 'tiles' | 'metal' | 'concrete' | null, rep: number, o: THREE.MeshStandardMaterialParameters) => {
    const c = (t: THREE.Texture) => { const x = t.clone(); x.repeat.set(rep, rep); x.needsUpdate = true; return x; };
    return new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, ...(k ? { map: c(art.map[k]), normalMap: c(art.nor[k]) } : {}), ...o });
  };
  const wallMat = facadeMaterial(false), shopMat = facadeMaterial(true), awnMat = std('metal', 0.8, { color: 0xffffff, roughness: 0.5, metalness: 0.2 }), plainMat = std(null, 1, { roughness: 0.7 });
  const tileMat = std('tiles', 1.1, { roughness: 0.8 }), metalMat = std('metal', 1, { roughness: 0.55, metalness: 0.25 }), flatMat = std('concrete', 1.5, { roughness: 0.95 });
  if (tanks.length) { const im = new THREE.InstancedMesh(mergeGeometries([new THREE.CylinderGeometry(0.52, 0.52, 1.35, 18), new THREE.ConeGeometry(0.53, 0.16, 18).translate(0, 0.75, 0), ...[-0.4, 0, 0.4].map((y) => new THREE.TorusGeometry(0.525, 0.018, 5, 18).rotateX(Math.PI / 2).translate(0, y, 0))])!, new THREE.MeshStandardMaterial({ color: 0xc9ccd0, metalness: 0.95, roughness: 0.28 }), tanks.length); tanks.forEach((t, i) => im.setMatrixAt(i, t)); im.castShadow = true; group.add(im); }
  for (const [b, m] of [[walls, wallMat], [shops, shopMat], [tiles, tileMat], [metal, metalMat], [flat, flatMat], [awn, awnMat], [plain, plainMat]] as const) if (b.pos.length) group.add(toMesh(b, m));
  for (const s of signs) group.add(s);
  return { group, info };
}
