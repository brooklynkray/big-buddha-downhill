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
