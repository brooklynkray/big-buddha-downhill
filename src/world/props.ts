// Roadside furniture: concrete power poles with sagging cable bundles, chevrons, guard rails,
// parked scooters, spirit houses, walls. Placement follows the route and the land-use map.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Route } from '../core/route';
import type { LanduseMap } from './landuse';

const lam = (c: number, extra: THREE.MeshLambertMaterialParameters = {}) => new THREE.MeshLambertMaterial({ color: c, ...extra });

function colour(g: THREE.BufferGeometry, c: number) {
  const n = g.attributes.position.count, a = new Float32Array(n * 3), col = new THREE.Color(c);
  for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g.index ? g.toNonIndexed() : g;
}

export function poleGeometry(transformer: boolean): THREE.BufferGeometry {
  const parts = [
    colour(new THREE.CylinderGeometry(0.11, 0.17, 10, 4).rotateY(Math.PI / 4).translate(0, 5, 0), 0xb9b4a8),
    colour(new THREE.BoxGeometry(1.8, 0.1, 0.1).translate(0, 9.2, 0), 0x8f8a7e),
    colour(new THREE.BoxGeometry(1.2, 0.08, 0.08).translate(0, 7.4, 0), 0x8f8a7e),
  ];
  for (const x of [-0.8, -0.3, 0.3, 0.8]) parts.push(colour(new THREE.CylinderGeometry(0.04, 0.05, 0.18, 5).translate(x, 9.34, 0), 0xdddddd));
  if (transformer) {
    parts.push(colour(new THREE.CylinderGeometry(0.32, 0.32, 0.9, 8).translate(0.45, 6.4, 0), 0x8d9294));
    parts.push(colour(new THREE.BoxGeometry(0.9, 0.08, 0.6).translate(0.3, 5.9, 0), 0x6d7274));
  }
  return mergeGeometries(parts)!;
}

function scooterGeometry(c: number): THREE.BufferGeometry {
  const parts = [
    colour(new THREE.TorusGeometry(0.22, 0.07, 5, 10).rotateY(Math.PI / 2).translate(0, 0.29, 0.55), 0x151515),
    colour(new THREE.TorusGeometry(0.22, 0.07, 5, 10).rotateY(Math.PI / 2).translate(0, 0.29, -0.55), 0x151515),
    colour(new THREE.BoxGeometry(0.34, 0.35, 0.9).translate(0, 0.55, -0.2), c),
    colour(new THREE.BoxGeometry(0.3, 0.12, 0.7).translate(0, 0.78, -0.25), 0x222222),
    colour(new THREE.BoxGeometry(0.3, 0.75, 0.16).translate(0, 0.65, 0.42).rotateX(-0.25), c),
    colour(new THREE.BoxGeometry(0.62, 0.05, 0.05).translate(0, 1.05, 0.5), 0x333333),
    colour(new THREE.BoxGeometry(0.16, 0.1, 0.05).translate(0, 0.95, 0.6), 0xfff6c0),
  ];
  return mergeGeometries(parts)!;
}

/** San phra phum: ornate gold spirit house on a pillar, tiered roofs with tall finials, garlands and a red cloth. */
function spiritHouseGeometry(): THREE.BufferGeometry {
  const gold = 0xe2b33c, gold2 = 0xf5d36a, white = 0xf1ece0;
  const parts = [
    colour(new THREE.CylinderGeometry(0.16, 0.2, 1.35, 8).translate(0, 0.68, 0), white),
    colour(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 8).translate(0, 1.3, 0), gold),
    colour(new THREE.BoxGeometry(1.0, 0.1, 1.0).translate(0, 1.42, 0), gold2),
    colour(new THREE.BoxGeometry(0.7, 0.6, 0.7).translate(0, 1.77, 0), gold),
    colour(new THREE.BoxGeometry(0.3, 0.38, 0.04).translate(0, 1.72, 0.36), 0x6b1f12),            // doorway
    // stacked roofs: three tiers, each a steep pyramid, getting smaller, with a tall spire on top
    colour(new THREE.ConeGeometry(0.62, 0.45, 4).rotateY(Math.PI / 4).translate(0, 2.27, 0), gold2),
    colour(new THREE.ConeGeometry(0.46, 0.42, 4).rotateY(Math.PI / 4).translate(0, 2.5, 0), gold),
    colour(new THREE.ConeGeometry(0.3, 0.4, 4).rotateY(Math.PI / 4).translate(0, 2.72, 0), gold2),
    colour(new THREE.ConeGeometry(0.06, 0.75, 6).translate(0, 3.2, 0), gold2),
    // corner finials and the red cloth tied round the pillar, orange garland, offerings tray
    ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => colour(new THREE.ConeGeometry(0.04, 0.3, 4).translate(x * 0.43, 2.2, z * 0.43), gold2)),
    colour(new THREE.CylinderGeometry(0.21, 0.23, 0.22, 8).translate(0, 1.05, 0), 0xd0262b),
    colour(new THREE.TorusGeometry(0.36, 0.05, 4, 10).rotateX(Math.PI / 2).translate(0, 1.5, 0), 0xff9a1a),
    colour(new THREE.BoxGeometry(0.5, 0.08, 0.3).translate(0, 1.5, 0.62), 0xd0262b),
  ];
  return mergeGeometries(parts)!;
}

function chevronTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const x = c.getContext('2d')!;
  x.fillStyle = '#111'; x.fillRect(0, 0, 128, 128);
  x.fillStyle = '#ffcc00';
  x.beginPath(); x.moveTo(30, 14); x.lineTo(70, 64); x.lineTo(30, 114); x.lineTo(55, 114); x.lineTo(95, 64); x.lineTo(55, 14); x.closePath(); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export interface PropsResult { group: THREE.Group; rails: { a: THREE.Vector3; b: THREE.Vector3 }[]; poles: THREE.Vector3[] }

export function buildProps(route: Route, lu: LanduseMap, height: (x: number, z: number) => number, opts: { townFrom: number }): PropsResult {
  const group = new THREE.Group();
  const vc = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
  let seed = 99; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const half = route.width / 2;

  // ---- power poles + cables (one side on the hill, both sides and heavier in town)
  const poleMats: THREE.Matrix4[] = [], txMats: THREE.Matrix4[] = [];
  const cable: number[] = [];
  const poles: THREE.Vector3[] = [];
  const lines: { side: number; spacing: number; from: number; to: number; wires: number }[] = [
    { side: 1, spacing: 42, from: 30, to: opts.townFrom, wires: 3 },
    { side: 1, spacing: 34, from: opts.townFrom, to: route.length, wires: 9 },
    { side: -1, spacing: 34, from: opts.townFrom + 17, to: route.length, wires: 6 },
  ];
  for (const L of lines) {
    let prev: THREE.Vector3 | null = null;
    for (let s = L.from; s < L.to; s += L.spacing) {
      const p = route.pointAt(s), r = route.rightAt(s), t = route.tangentAt(s);
      const off = half + 2.2;
      p.addScaledVector(r, L.side * off);
      const h = height(p.x, p.z);
      if (Number.isNaN(h) || lu.clearance(p.x, p.z) < 0.5 && lu.at(p.x, p.z) === 130) { prev = null; continue; }
      p.y = h - 0.2;
      const yaw = Math.atan2(t.x, t.z) + Math.PI / 2;
      q.setFromAxisAngle(up, yaw);
      const mat = m4.clone().compose(p, q, one);
      const tx = L.wires > 4 && rnd() < 0.18;
      (tx ? txMats : poleMats).push(mat);
      poles.push(p.clone());
      if (prev) {
        for (let w = 0; w < L.wires; w++) {
          const across = w < 4 ? [-0.8, -0.3, 0.3, 0.8][w] : (w - 6) * 0.12;
          const hgt = w < 4 ? 9.4 : 6.8 + (w % 3) * 0.15;
          const sag = w < 4 ? 0.5 : 0.9 + (w % 2) * 0.3;
          const dirA = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
          const a = prev.clone().addScaledVector(dirA, across).setY(prev.y + hgt);
          const b = p.clone().addScaledVector(dirA, across).setY(p.y + hgt);
          const N = 8;
          for (let k = 0; k < N; k++) {
            const t0 = k / N, t1 = (k + 1) / N;
            const P = (tt: number) => new THREE.Vector3().lerpVectors(a, b, tt).setY(a.y + (b.y - a.y) * tt - sag * 4 * tt * (1 - tt));
            const u = P(t0), v = P(t1);
            cable.push(u.x, u.y, u.z, v.x, v.y, v.z);
          }
        }
      }
      prev = p;
    }
  }
  const addInst = (g: THREE.BufferGeometry, mats: THREE.Matrix4[], m: THREE.Material = vc) => {
    if (!mats.length) return;
    const im = new THREE.InstancedMesh(g, m, mats.length);
    mats.forEach((x, i) => im.setMatrixAt(i, x));
    im.castShadow = true; im.computeBoundingSphere(); group.add(im);
  };
  addInst(poleGeometry(false), poleMats);
  addInst(poleGeometry(true), txMats);
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cable, 3));
  group.add(new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: 0x151515 })));

  // ---- chevron signs on the outside of tight bends, guard rails on drops
  const chev: THREE.Matrix4[] = [];
  const rails: { a: THREE.Vector3; b: THREE.Vector3 }[] = [];
  const railPos: number[] = [];
  for (let s = 40; s < opts.townFrom; s += 6) {
    const t1 = route.tangentAt(s - 10), t2 = route.tangentAt(s + 10);
    const turn = Math.atan2(t1.x * t2.z - t1.z * t2.x, t1.x * t2.x + t1.z * t2.z); // + = turning right
    const p = route.pointAt(s), r = route.rightAt(s);
    if (Math.abs(turn) > 0.5 && Math.floor(s / 6) % 2 === 0) {
      const side = turn > 0 ? -1 : 1; // outside of the bend
      const c = p.clone().addScaledVector(r, side * (half + 1.4));
      c.y = height(c.x, c.z);
      const t = route.tangentAt(s);
      q.setFromAxisAngle(up, Math.atan2(-t.x, -t.z));
      chev.push(new THREE.Matrix4().compose(c, q, one));
    }
    // guard rail where the ground drops away on a side
    for (const side of [-1, 1]) {
      const e = p.clone().addScaledVector(r, side * (half + 3));
      const drop = p.y - height(e.x, e.z);
      if (drop > 2.2) {
        const a = p.clone().addScaledVector(r, side * (half + 0.6));
        const pn = route.pointAt(s + 6), rn = route.rightAt(s + 6);
        const b = pn.clone().addScaledVector(rn, side * (half + 0.6));
        a.y = p.y; b.y = pn.y;
        rails.push({ a, b });
        railPos.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
  }
  const chevGeo = new THREE.BufferGeometry();
  {
    const post = new THREE.CylinderGeometry(0.04, 0.04, 1.2, 4).translate(0, 0.6, 0);
    const board = new THREE.PlaneGeometry(0.6, 0.6).translate(0, 1.4, 0.03);
    const im1 = new THREE.InstancedMesh(post, lam(0xdddddd), chev.length);
    const im2 = new THREE.InstancedMesh(board, lam(0xffffff, { map: chevronTexture(), side: THREE.DoubleSide }), chev.length);
    chev.forEach((x, i) => { im1.setMatrixAt(i, x); im2.setMatrixAt(i, x); });
    if (chev.length) { im1.computeBoundingSphere(); im2.computeBoundingSphere(); group.add(im1, im2); }
    void chevGeo;
  }
  // guard rail: W-beam strips with posts
  if (rails.length) {
    const pos: number[] = [], idx: number[] = [];
    const postMats: THREE.Matrix4[] = [];
    rails.forEach(({ a, b }, i) => {
      const base = i * 4;
      pos.push(a.x, a.y + 0.45, a.z, b.x, b.y + 0.45, b.z, b.x, b.y + 0.8, b.z, a.x, a.y + 0.8, a.z);
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      postMats.push(new THREE.Matrix4().makeTranslation(a.x, a.y, a.z));
    });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const railMesh = new THREE.Mesh(g, new THREE.MeshPhongMaterial({ color: 0xcfd3d6, specular: 0x666666, shininess: 40, side: THREE.DoubleSide }));
    railMesh.castShadow = true;
    group.add(railMesh);
    addInst(colour(new THREE.BoxGeometry(0.12, 0.85, 0.12).translate(0, 0.42, 0), 0x9aa0a4), postMats);
  }

  // ---- town clutter: parked scooters, spirit houses
  const scootCols = [0xd32f2f, 0x1e88e5, 0x212121, 0xfafafa, 0x43a047, 0xfdd835];
  const scootMats: THREE.Matrix4[][] = scootCols.map(() => []);
  const spirit: THREE.Matrix4[] = [];
  for (let s = opts.townFrom - 600; s < route.length; s += 4) {
    const p = route.pointAt(s), r = route.rightAt(s), t = route.tangentAt(s);
    for (const side of [-1, 1]) {
      const town = s > opts.townFrom;
      if (rnd() < (town ? 0.22 : 0.05)) {
        const c = p.clone().addScaledVector(r, side * (half + 1.3 + rnd()));
        if (lu.at(c.x, c.z) === 130) continue;
        c.y = height(c.x, c.z);
        q.setFromAxisAngle(up, Math.atan2(r.x, r.z) * side + (rnd() - 0.5) * 0.4);
        scootMats[Math.floor(rnd() * scootCols.length)].push(new THREE.Matrix4().compose(c, q, one));
      }
      if (rnd() < (town ? 0.018 : 0.01)) {
        const c = p.clone().addScaledVector(r, side * (half + 3.5));
        if (lu.at(c.x, c.z) === 130) continue;
        c.y = height(c.x, c.z);
        q.setFromAxisAngle(up, Math.atan2(-r.x * side, -r.z * side));
        spirit.push(new THREE.Matrix4().compose(c, q, one));
      }
    }
    void t;
  }
  scootCols.forEach((c, i) => addInst(scooterGeometry(c), scootMats[i]));
  addInst(spiritHouseGeometry(), spirit);
  return { group, rails, poles };
}
