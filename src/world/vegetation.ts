// Instanced tropical vegetation, chunked for frustum culling.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { LanduseMap } from './landuse';
import { LU } from './landuse';
import { frond } from './textures';
import { fbm } from './noise';

type Kind = 'jungle' | 'mid' | 'palm' | 'banana' | 'rubber' | 'bush' | 'bamboo';

function colourGeo(g: THREE.BufferGeometry, c: number, jitter = 0.08): THREE.BufferGeometry {
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  const base = new THREE.Color(c);
  for (let i = 0; i < n; i++) {
    const k = 1 - jitter + Math.random() * jitter * 2;
    col[i * 3] = base.r * k; col[i * 3 + 1] = base.g * k; col[i * 3 + 2] = base.b * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g.index ? g.toNonIndexed() : g;
}

const strip = (ps: THREE.BufferGeometry[]) => mergeGeometries(ps.map((p) => { if (p.attributes.uv) p.deleteAttribute('uv'); return p; }))!;
const clump = (r: number, x: number, y: number, z: number, c: number, flat = 0.45) =>
  colourGeo(new THREE.IcosahedronGeometry(r, 0).scale(1, flat, 1).rotateY(x * 1.7 + z).translate(x, y, z), c, 0.14);

/** Emergent rainforest tree: tall, thin, pale trunk and a wide flat umbrella crown of many small clumps. */
function umbrellaTree(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [colourGeo(new THREE.CylinderGeometry(0.22, 0.42, 14, 6).translate(0, 7, 0), 0x9d9483)];
  // two forked limbs up into the crown
  for (const [ax, az] of [[1, 0.3], [-0.8, -0.6], [0.2, 1]]) {
    const limb = new THREE.CylinderGeometry(0.08, 0.16, 4.2, 5).translate(0, 2.1, 0);
    limb.rotateZ(-ax * 0.55); limb.rotateX(az * 0.55); limb.translate(0, 12.5, 0);
    parts.push(colourGeo(limb, 0x8f8676));
  }
  const greens = [0x3f7a2a, 0x58912f, 0x2f6421, 0x6c9d36, 0x4a8530];
  for (let i = 0; i < 13; i++) {
    const a = i * 2.39, rr = i === 0 ? 0 : 1.6 + (i % 4) * 1.25;
    parts.push(clump(1.9 + (i % 3) * 0.5, Math.cos(a) * rr, 15.2 + (i % 3) * 0.6 - rr * 0.18, Math.sin(a) * rr, greens[i % greens.length], 0.42));
  }
  return strip(parts);
}

/** Mid-storey tree: crooked trunk, clumps at several heights (fig / mango / jackfruit kind of shape). */
function midTree(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const t = new THREE.CylinderGeometry(0.18, 0.32, 7.5, 5).translate(0, 3.75, 0); t.rotateZ(0.08);
  parts.push(colourGeo(t, 0x6e5d4a));
  const greens = [0x2c5a1f, 0x3c7028, 0x24501b, 0x4f8630];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.1, rr = 0.6 + (i % 3) * 1.1;
    parts.push(clump(1.5 + (i % 2) * 0.6, Math.cos(a) * rr + 0.4, 5.5 + (i % 4) * 1.1, Math.sin(a) * rr, greens[i % greens.length], 0.6));
  }
  return strip(parts);
}

/** Para rubber tree: slim smooth grey trunk, slight lean, light airy crown high up. */
function rubberTree(): THREE.BufferGeometry {
  const t = new THREE.CylinderGeometry(0.12, 0.18, 9, 5).translate(0, 4.5, 0); t.rotateZ(0.06);
  const parts = [colourGeo(t, 0x9a958a)];
  // tapping scar: a pale band near the bottom
  parts.push(colourGeo(new THREE.CylinderGeometry(0.185, 0.19, 0.7, 5).translate(0, 1.2, 0), 0xd8d0bc));
  const greens = [0x6a9a37, 0x7fac3e, 0x5c8c32];
  for (let i = 0; i < 6; i++) { const a = i * 2.5, rr = 0.5 + (i % 3) * 0.8; parts.push(clump(1.1 + (i % 2) * 0.4, Math.cos(a) * rr + 0.4, 8.2 + (i % 3) * 0.9, Math.sin(a) * rr, greens[i % 3], 0.65)); }
  return strip(parts);
}

function bush(): THREE.BufferGeometry {
  const parts = [colourGeo(new THREE.IcosahedronGeometry(1.3, 0).scale(1.2, 0.8, 1.2).translate(0, 0.8, 0), 0x3d7330, 0.15),
    colourGeo(new THREE.IcosahedronGeometry(0.9, 0).translate(0.9, 0.7, 0.4), 0x4b8436, 0.15)];
  return mergeGeometries(parts.map((p) => { p.deleteAttribute('uv'); return p; }))!;
}

function bamboo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, r = 0.3 + (i % 3) * 0.25, h = 8 + (i % 4) * 1.5;
    const g = new THREE.CylinderGeometry(0.07, 0.09, h, 4).translate(0, h / 2, 0);
    g.rotateZ((Math.cos(a) * 0.18)); g.rotateX(Math.sin(a) * 0.18); g.translate(Math.cos(a) * r, 0, Math.sin(a) * r);
    parts.push(colourGeo(g, 0x7d8f3a));
  }
  for (let i = 0; i < 6; i++) { const a = i * 1.1; parts.push(colourGeo(new THREE.IcosahedronGeometry(1.1, 0).scale(1, 0.5, 1).translate(Math.cos(a) * 1.3, 5 + i * 0.8, Math.sin(a) * 1.3), 0x5d8a34, 0.15)); }
  return mergeGeometries(parts.map((p) => { p.deleteAttribute('uv'); return p; }))!;
}

/** Palm: curved trunk (vertex coloured) + frond cards (textured, alpha tested). */
function palmTrunk(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  let x = 0, y = 0;
  for (let i = 0; i < 6; i++) {
    const h = 2.1, lean = 0.06 + i * 0.035;
    const g = new THREE.CylinderGeometry(0.17 - i * 0.012, 0.2 - i * 0.012, h, 6).translate(0, h / 2, 0).rotateZ(-lean).translate(x, y, 0);
    x += Math.sin(lean) * h; y += Math.cos(lean) * h;
    parts.push(colourGeo(g, i % 2 ? 0x7a6a55 : 0x6d5e4a));
  }
  parts.push(colourGeo(new THREE.IcosahedronGeometry(0.45, 0).translate(x, y, 0), 0x6b7a2c));
  const g = mergeGeometries(parts.map((p) => { p.deleteAttribute('uv'); return p; }))!;
  g.userData.top = [x, y];
  return g;
}
function palmFronds(top: [number, number]): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + (i % 2) * 0.2;
    const len = 4.6, droop = 0.55 + (i % 3) * 0.15;
    const g = new THREE.PlaneGeometry(1.6, len, 1, 3);
    // bend down along its length
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < p.count; k++) { const yy = p.getY(k) + len / 2; p.setXYZ(k, p.getX(k), yy, -Math.pow(yy / len, 2) * 2.2); }
    g.rotateX(-Math.PI / 2 + droop).rotateY(a).translate(top[0], top[1], 0);
    parts.push(g);
  }
  return mergeGeometries(parts)!;
}
function bananaLeaves(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 7; i++) {
    const g = new THREE.PlaneGeometry(1.1, 2.6, 1, 2);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < p.count; k++) { const yy = p.getY(k) + 1.3; p.setXYZ(k, p.getX(k), yy, -Math.pow(yy / 2.6, 2) * 0.9); }
    g.rotateX(-Math.PI / 2 + 0.9).rotateY((i / 7) * Math.PI * 2).translate(0, 2.6 + (i % 3) * 0.3, 0);
    parts.push(g);
  }
  return mergeGeometries(parts)!;
}
function bananaStem() { const g = colourGeo(new THREE.CylinderGeometry(0.14, 0.2, 2.8, 5).translate(0, 1.4, 0), 0x6f8a3a); g.deleteAttribute('uv'); return g; }

interface Instance { x: number; y: number; z: number; s: number; r: number; k: Kind; tint: number }

export function buildVegetation(lu: LanduseMap, height: (x: number, z: number) => number, roadY: (x: number, z: number) => number, opts: { density?: number } = {}): THREE.Group {
  const group = new THREE.Group();
  const dens = opts.density ?? 1;
  const inst: Instance[] = [];
  let seed = 12345;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const step = 5;
  const x1 = lu.x0 + lu.w * lu.res, z1 = lu.z0 + lu.h * lu.res;
  for (let z = lu.z0; z < z1; z += step) for (let x = lu.x0; x < x1; x += step) {
    const px = x + rnd() * step, pz = z + rnd() * step;
    const code = lu.at(px, pz);
    const clear = lu.clearance(px, pz);
    const dRoad = lu.distToRoad(px, pz);
    if (clear < 3.5 || code === LU.water || code === LU.building || code === LU.parking) continue;
    // keep a little open verge right by the race road, then thick growth
    if (dRoad < 6.5) continue;
    const near = dRoad < 60 ? 1 : dRoad < 200 ? 0.35 : 0.06;
    // downhill side of the road: keep it lower and sparser so the views over Chalong Bay stay open
    const below = dRoad < 90 ? roadY(px, pz) - height(px, pz) : 0;
    const view = below > 6 ? Math.max(0.15, 1 - (below - 6) / 25) : 1;
    const n = fbm(px / 60, pz / 60);
    let p = 0; let k: Kind = 'jungle';
    const r = rnd();
    switch (code) {
      case LU.jungle: case LU.forest:
        p = (0.45 + n * 0.5) * near * view;
        if (dRoad < 14) k = r < 0.36 ? 'bush' : r < 0.56 ? 'banana' : r < 0.78 ? 'palm' : r < 0.86 ? 'bamboo' : 'mid';
        else k = r < 0.2 ? 'palm' : r < 0.25 ? 'bamboo' : r < 0.36 ? 'bush' : r < 0.43 ? 'banana' : r < 0.72 ? 'mid' : 'jungle';
        if (view < 1 && (k === 'jungle' || k === 'mid') && r < 0.6) k = r < 0.3 ? 'palm' : 'bush';
        break;
      case LU.farm:
        p = 0.45 * near;
        k = r < 0.6 ? 'rubber' : r < 0.8 ? 'palm' : 'banana'; break;
      case LU.residential:
        p = 0.22 * Math.max(near, 0.5);
        k = r < 0.5 ? 'palm' : r < 0.72 ? 'banana' : r < 0.88 ? 'bush' : 'mid'; break;
      case LU.grass: p = 0.06 * near; k = r < 0.5 ? 'palm' : 'bush'; break;
      case LU.verge: p = dRoad < 12 ? 0.25 : 0.4; k = r < 0.4 ? 'bush' : r < 0.58 ? 'banana' : r < 0.8 ? 'palm' : 'mid'; break;
      case LU.bare: p = 0.02; k = 'bush'; break;
      default: p = 0.05; k = 'bush';
    }
    if (rnd() > p * dens) continue;
    // rubber trees grow in rows: snap to a 7 m grid
    let fx = px, fz = pz;
    if (k === 'rubber') { fx = Math.round(px / 7) * 7; fz = Math.round(pz / 5) * 5; if (lu.clearance(fx, fz) < 3.5) continue; }
    const y = height(fx, fz);
    if (Number.isNaN(y) || y < 1.2) continue;
    inst.push({ x: fx, y, z: fz, s: 0.75 + rnd() * 0.6, r: rnd() * Math.PI * 2, k, tint: rnd() });
  }

  const vc = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const leafTex = frond();
  // two-sided leaves without DoubleSide: add a reversed copy, and point every normal up so both faces catch the sun
  const upNormals = (g: THREE.BufferGeometry) => {
    const ni = g.index ? g.toNonIndexed() : g;
    const back = ni.clone();
    const p = back.attributes.position as THREE.BufferAttribute, u = back.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i += 3) { // swap 2nd and 3rd vertex of every triangle
      for (const a of [p, u]) { const t = [a.getX(i + 1), a.getY(i + 1), a.itemSize > 2 ? a.getZ(i + 1) : 0]; a.setXY(i + 1, a.getX(i + 2), a.getY(i + 2)); if (a.itemSize > 2) a.setZ(i + 1, a.getZ(i + 2)); a.setXY(i + 2, t[0], t[1]); if (a.itemSize > 2) a.setZ(i + 2, t[2]); }
    }
    const both = mergeGeometries([ni, back])!;
    const n = both.attributes.normal as THREE.BufferAttribute; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0.15, 1, 0.1);
    return both;
  };
  const leaf = new THREE.MeshLambertMaterial({ map: leafTex, alphaTest: 0.45 });
  const trunk = palmTrunk();
  const geos: Record<string, { g: THREE.BufferGeometry; m: THREE.Material; kinds: Kind[] }> = {
    jungle: { g: umbrellaTree(), m: vc, kinds: ['jungle'] },
    mid: { g: midTree(), m: vc, kinds: ['mid'] },
    rubber: { g: rubberTree(), m: vc, kinds: ['rubber'] },
    bush: { g: bush(), m: vc, kinds: ['bush'] },
    bamboo: { g: bamboo(), m: vc, kinds: ['bamboo'] },
    palmTrunk: { g: trunk, m: vc, kinds: ['palm'] },
    palmLeaf: { g: upNormals(palmFronds(trunk.userData.top)), m: leaf, kinds: ['palm'] },
    bananaStem: { g: bananaStem(), m: vc, kinds: ['banana'] },
    bananaLeaf: { g: upNormals(bananaLeaves()), m: leaf, kinds: ['banana'] },
  };
  // chunk instances into 300 m tiles so off-screen tiles are culled
  const CH = 300;
  const tiles = new Map<string, Instance[]>();
  for (const i of inst) { const key = `${Math.floor(i.x / CH)},${Math.floor(i.z / CH)}`; (tiles.get(key) ?? tiles.set(key, []).get(key)!).push(i); }
  const tint = new THREE.Color();
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), pos = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  for (const list of tiles.values()) {
    for (const { g, m, kinds } of Object.values(geos)) {
      const sel = list.filter((i) => kinds.includes(i.k));
      if (!sel.length) continue;
      const im = new THREE.InstancedMesh(g, m, sel.length);
      sel.forEach((i, n) => {
        q.setFromAxisAngle(up, i.r); m4.compose(pos.set(i.x, i.y - 0.2, i.z), q, sc.setScalar(i.s)); im.setMatrixAt(n, m4);
        const t = i.tint, l = 0.82 + t * 0.36;
        im.setColorAt(n, tint.setRGB(l * (0.92 + t * 0.16), l, l * (1.06 - t * 0.2)));
      });
      im.computeBoundingSphere();
      im.castShadow = m !== leaf; im.receiveShadow = false;
      group.add(im);
    }
  }
  group.userData.count = inst.length;
  return group;
}
