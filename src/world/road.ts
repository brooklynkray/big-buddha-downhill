// Road ribbon along the route.
import * as THREE from 'three';
import type { Route } from '../core/route';

export function buildRoadRibbon(route: Route, width: number, lift = 0.06, step = 2, material?: THREE.Material): THREE.Mesh {
  const n = Math.ceil(route.length / step) + 1;
  const pos = new Float32Array(n * 2 * 3);
  const uv = new Float32Array(n * 2 * 2);
  const p = new THREE.Vector3(), r = new THREE.Vector3();
  for (let k = 0; k < n; k++) {
    const s = Math.min(k * step, route.length);
    route.pointAt(s, p); route.rightAt(s, r);
    for (let side = 0; side < 2; side++) {
      const o = (side === 0 ? -0.5 : 0.5) * width;
      const v = (k * 2 + side) * 3;
      pos[v] = p.x + r.x * o; pos[v + 1] = p.y + lift; pos[v + 2] = p.z + r.z * o;
      uv[(k * 2 + side) * 2] = side; uv[(k * 2 + side) * 2 + 1] = s / width;
    }
  }
  const idx: number[] = [];
  for (let k = 0; k < n - 1; k++) {
    const a = k * 2, b = a + 1, c = a + 2, d = a + 3;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, material ?? new THREE.MeshLambertMaterial({ color: 0x555555 }));
  m.receiveShadow = true;
  return m;
}

/** Side roads draped over the terrain (one merged mesh per surface). */
export function buildSideRoads(roads: { kind: string; pts: [number, number][] }[], height: (x: number, z: number) => number,
  widthOf: (k: string) => number, paved: THREE.Material, dirt: THREE.Material): THREE.Group {
  const out = new THREE.Group();
  const bins: Record<'paved' | 'dirt', { pos: number[]; uv: number[]; idx: number[] }> = { paved: { pos: [], uv: [], idx: [] }, dirt: { pos: [], uv: [], idx: [] } };
  for (const r of roads) {
    const w = widthOf(r.kind);
    if (w < 2.5) continue;
    const bin = r.kind === 'track' ? bins.dirt : bins.paved;
    // densify
    const pts: [number, number][] = [];
    for (let i = 0; i < r.pts.length - 1; i++) {
      const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 3));
      for (let k = 0; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
    }
    pts.push(r.pts[r.pts.length - 1]);
    let along = 0;
    const base = bin.pos.length / 3;
    for (let i = 0; i < pts.length; i++) {
      const [x, z] = pts[i];
      const [px, pz] = pts[Math.max(0, i - 1)], [nx, nz] = pts[Math.min(pts.length - 1, i + 1)];
      let dx = nx - px, dz = nz - pz; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
      if (i) along += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
      for (const side of [-0.5, 0.5]) {
        const vx = x - dz * side * w, vz = z + dx * side * w;
        const y = height(vx, vz);
        bin.pos.push(vx, (Number.isNaN(y) ? 0 : y) + 0.04, vz);
        bin.uv.push(side + 0.5, along / w);
      }
      if (i) { const a = base + (i - 1) * 2; bin.idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
  }
  for (const [k, b] of Object.entries(bins)) {
    if (!b.pos.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
    g.setIndex(b.idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, k === 'dirt' ? dirt : paved);
    m.receiveShadow = true;
    out.add(m);
  }
  return out;
}
