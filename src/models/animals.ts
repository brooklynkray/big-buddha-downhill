// Low-poly animals and statues for the landmarks.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function col(g: THREE.BufferGeometry, c: number) {
  const n = g.attributes.position.count, a = new Float32Array(n * 3), cc = new THREE.Color(c);
  for (let i = 0; i < n; i++) { a[i * 3] = cc.r; a[i * 3 + 1] = cc.g; a[i * 3 + 2] = cc.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); if (g.attributes.uv) g.deleteAttribute('uv');
  return g.index ? g.toNonIndexed() : g;
}
const ell = (rx: number, ry: number, rz: number, x: number, y: number, z: number, c: number, d = 1) => col(new THREE.IcosahedronGeometry(1, d).scale(rx, ry, rz).translate(x, y, z), c);
const cyl = (r1: number, r2: number, h: number, x: number, y: number, z: number, c: number, rx = 0) => col(new THREE.CylinderGeometry(r1, r2, h, 7).rotateX(rx).translate(x, y, z), c);

export const ANIMAL_MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

/** Asian elephant, ~2.6 m at the shoulder, facing +z. */
export function elephantGeometry(): THREE.BufferGeometry {
  const grey = 0x75706b, dark = 0x5d5853, pink = 0xb89a8e;
  const parts = [
    ell(1.2, 1.15, 1.9, 0, 2.05, -0.1, grey),
    ell(0.85, 0.85, 0.8, 0, 2.55, 1.75, grey),
    ell(0.55, 0.45, 0.4, 0, 3.15, 1.85, dark),            // twin domes of the head
    ...[-1, 1].map((s) => col(new THREE.CircleGeometry(0.75, 7).scale(0.8, 1, 1).rotateY(s * 1.2).translate(s * 0.75, 2.45, 1.45), dark)),
    ...[-1, 1].map((s) => ell(0.12, 0.12, 0.12, s * 0.5, 2.65, 2.4, 0x222222, 0)),
    cyl(0.32, 0.26, 1.0, 0, 2.0, 2.35, grey, 0.4), cyl(0.26, 0.18, 0.9, 0, 1.25, 2.55, grey, 0.1), cyl(0.18, 0.12, 0.7, 0, 0.6, 2.62, pink, -0.2),
    ...[[-0.6, 1.2], [0.6, 1.2], [-0.6, -1.3], [0.6, -1.3]].map(([x, z]) => cyl(0.38, 0.36, 1.6, x, 0.8, z, grey)),
    cyl(0.05, 0.03, 1.1, 0, 1.8, -2.0, dark, -0.4),
  ];
  return mergeGeometries(parts)!;
}

/** Tiger statue on a plinth (orange with black bands), facing +z. */
export function tigerGeometry(): THREE.BufferGeometry {
  const o = 0xe07a1f, k = 0x1a1a1a, w = 0xf4efe6;
  const parts = [
    col(new THREE.BoxGeometry(2.6, 1.2, 3.6).translate(0, 0.6, 0), 0xb8b2a6),
    ell(0.7, 0.6, 1.4, 0, 2.0, 0, o),
    ...[-0.7, -0.2, 0.3, 0.8].map((z) => col(new THREE.TorusGeometry(0.66, 0.07, 4, 10).scale(1.05, 0.95, 1).translate(0, 2.0, z), k)),
    ell(0.55, 0.5, 0.55, 0, 2.55, 1.35, o), ell(0.32, 0.25, 0.3, 0, 2.38, 1.8, w),
    ...[-1, 1].map((s) => ell(0.14, 0.16, 0.08, s * 0.33, 3.0, 1.3, k, 0)),
    ...[[-0.35, 0.9], [0.35, 0.9], [-0.35, -0.9], [0.35, -0.9]].map(([x, z]) => cyl(0.17, 0.15, 0.8, x, 1.55, z, o)),
    cyl(0.08, 0.06, 1.4, 0, 2.2, -1.9, o, -0.9),
  ];
  return mergeGeometries(parts)!;
}

export function rabbitGeometry(c = 0xf6f4ef): THREE.BufferGeometry {
  const parts = [ell(0.22, 0.2, 0.3, 0, 0.22, 0, c), ell(0.15, 0.14, 0.15, 0, 0.42, 0.22, c),
    col(new THREE.BoxGeometry(0.05, 0.28, 0.08).translate(-0.06, 0.66, 0.2), c), col(new THREE.BoxGeometry(0.05, 0.28, 0.08).translate(0.06, 0.66, 0.2), c),
    ell(0.07, 0.07, 0.07, 0, 0.22, -0.3, 0xffffff, 0)];
  return mergeGeometries(parts)!;
}
