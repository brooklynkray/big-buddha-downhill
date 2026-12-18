// Low-poly vehicles: Phuket-style tuk tuk (four-wheel mini truck), small car, ATV quad, pickup.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function col(g: THREE.BufferGeometry, c: number) {
  const n = g.attributes.position.count, a = new Float32Array(n * 3), cc = new THREE.Color(c);
  for (let i = 0; i < n; i++) { a[i * 3] = cc.r; a[i * 3 + 1] = cc.g; a[i * 3 + 2] = cc.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g.index ? g.toNonIndexed() : g;
}
const box = (w: number, h: number, d: number, x: number, y: number, z: number, c: number) => col(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c);
const wheel = (r: number, w: number, x: number, y: number, z: number) => col(new THREE.CylinderGeometry(r, r, w, 10).rotateZ(Math.PI / 2).translate(x, y, z), 0x141414);

export const VEHICLE_MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

/** Phuket tuk tuk: small 4-wheel cab-over truck, open passenger box with a roof and benches, loud paint. */
export function tukTukGeometry(body: number, trim: number): THREE.BufferGeometry {
  const parts = [
    wheel(0.3, 0.2, -0.72, 0.3, 1.05), wheel(0.3, 0.2, 0.72, 0.3, 1.05), wheel(0.3, 0.2, -0.72, 0.3, -1.1), wheel(0.3, 0.2, 0.72, 0.3, -1.1),
    box(1.5, 0.35, 3.6, 0, 0.55, 0, 0x2a2a2a),                 // chassis
    box(1.45, 1.25, 1.05, 0, 1.25, 1.25, body),                // cab
    box(1.3, 0.55, 0.06, 0, 1.55, 1.78, 0x223344),             // windscreen
    box(1.46, 0.18, 1.07, 0, 0.62, 1.25, trim),                // bumper stripe
    box(0.22, 0.12, 0.05, -0.5, 0.95, 1.79, 0xfff4c0), box(0.22, 0.12, 0.05, 0.5, 0.95, 1.79, 0xfff4c0),
    box(1.5, 0.5, 2.3, 0, 0.98, -0.6, body),                   // rear tub
    box(1.52, 0.1, 2.32, 0, 1.24, -0.6, trim),
    box(1.5, 0.08, 2.5, 0, 2.15, -0.55, body),                 // roof
    box(1.52, 0.18, 2.52, 0, 2.05, -0.55, trim),
    ...[-0.7, 0.7].flatMap((x) => [box(0.06, 0.9, 0.06, x, 1.65, -1.75, 0xcccccc), box(0.06, 0.9, 0.06, x, 1.65, 0.55, 0xcccccc)]),
    box(0.35, 0.35, 2.1, -0.52, 1.35, -0.6, 0x7a1f1f), box(0.35, 0.35, 2.1, 0.52, 1.35, -0.6, 0x7a1f1f), // benches
    box(1.3, 0.04, 0.04, 0, 2.0, -1.8, 0xff3cf0), box(1.3, 0.04, 0.04, 0, 2.0, 0.6, 0x37f0ff),             // disco strips
  ];
  return mergeGeometries(parts)!;
}

export function carGeometry(c: number): THREE.BufferGeometry {
  const parts = [
    wheel(0.32, 0.22, -0.78, 0.32, 1.3), wheel(0.32, 0.22, 0.78, 0.32, 1.3), wheel(0.32, 0.22, -0.78, 0.32, -1.3), wheel(0.32, 0.22, 0.78, 0.32, -1.3),
    box(1.7, 0.6, 4.2, 0, 0.7, 0, c), box(1.55, 0.55, 2.2, 0, 1.25, -0.25, c),
    box(1.5, 0.45, 0.05, 0, 1.25, 0.88, 0x26323c), box(1.5, 0.45, 0.05, 0, 1.25, -1.37, 0x26323c),
    box(1.57, 0.4, 2.0, 0, 1.25, -0.25, 0x26323c),
  ];
  return mergeGeometries(parts)!;
}

export function pickupGeometry(c: number): THREE.BufferGeometry {
  const parts = [
    wheel(0.36, 0.24, -0.82, 0.36, 1.5), wheel(0.36, 0.24, 0.82, 0.36, 1.5), wheel(0.36, 0.24, -0.82, 0.36, -1.4), wheel(0.36, 0.24, 0.82, 0.36, -1.4),
    box(1.8, 0.7, 5.0, 0, 0.85, 0, c), box(1.7, 0.7, 1.9, 0, 1.55, 0.6, c), box(1.6, 0.5, 1.92, 0, 1.6, 0.6, 0x26323c),
    box(1.8, 0.45, 2.1, 0, 1.38, -1.4, 0x333333),
  ];
  return mergeGeometries(parts)!;
}

export function atvGeometry(c: number): THREE.BufferGeometry {
  const parts = [
    wheel(0.32, 0.28, -0.55, 0.32, 0.6), wheel(0.32, 0.28, 0.55, 0.32, 0.6), wheel(0.34, 0.32, -0.55, 0.34, -0.55), wheel(0.34, 0.32, 0.55, 0.34, -0.55),
    box(0.7, 0.35, 1.5, 0, 0.62, 0, c), box(1.1, 0.08, 0.5, 0, 0.88, 0.62, c), box(1.1, 0.08, 0.55, 0, 0.88, -0.6, c),
    box(0.4, 0.18, 0.6, 0, 0.92, -0.05, 0x111111), box(0.7, 0.05, 0.05, 0, 1.15, 0.42, 0x333333), box(0.05, 0.3, 0.05, 0, 1.0, 0.42, 0x333333),
  ];
  return mergeGeometries(parts)!;
}
