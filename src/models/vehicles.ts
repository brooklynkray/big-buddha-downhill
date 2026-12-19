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

/**
 * Phuket tuk tuk: a small boxy four-wheel van (not the three-wheel Bangkok kind). Closed roof, painted side panels,
 * big open window bays with pillars, side benches inside, loud paint and a trim stripe; usually red, blue, lime or yellow.
 */
export function tukTukGeometry(body: number, trim: number): THREE.BufferGeometry {
  const dark = 0x1d2228;
  const parts = [
    wheel(0.3, 0.2, -0.74, 0.3, 1.15), wheel(0.3, 0.2, 0.74, 0.3, 1.15), wheel(0.3, 0.2, -0.74, 0.3, -1.15), wheel(0.3, 0.2, 0.74, 0.3, -1.15),
    box(1.5, 0.3, 3.7, 0, 0.5, 0, 0x2a2a2a),                       // chassis
    box(1.56, 0.75, 3.7, 0, 1.0, 0, body),                         // lower body all round
    box(1.58, 0.12, 3.72, 0, 1.3, 0, trim),                        // trim stripe
    box(1.4, 0.9, 3.4, 0, 1.75, -0.05, dark),                      // dark cabin interior seen through the open bays
    box(1.3, 0.6, 0.06, 0, 1.75, 1.83, 0x3a4c5a),                  // windscreen
    box(1.6, 0.14, 3.8, 0, 2.27, -0.02, body),                     // flat roof
    box(1.62, 0.1, 3.82, 0, 2.17, -0.02, trim),
    // window pillars down each side
    ...[-0.78, 0.78].flatMap((x) => [1.7, 0.6, -0.5, -1.6].map((z) => box(0.06, 0.9, 0.12, x, 1.75, z, body))),
    box(1.56, 0.9, 0.08, 0, 1.75, 1.8, body), box(1.56, 0.3, 0.08, 0, 2.05, -1.83, body),     // front frame, rear header
    box(0.25, 0.14, 0.05, -0.52, 0.95, 1.86, 0xfff4c0), box(0.25, 0.14, 0.05, 0.52, 0.95, 1.86, 0xfff4c0),
    box(1.5, 0.08, 0.05, 0, 0.75, 1.86, 0xbbbbbb),                 // bumper
    box(0.8, 0.12, 0.06, 0, 2.38, 1.6, 0xffffff),                  // roof sign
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

/** Thai step-through scooter with its rider sitting upright (helmet optional, as on the real road). */
export function scooterGeometry(c: number, shirt: number, helmet: number | null, skin = 0xa86e45): THREE.BufferGeometry {
  const parts = [
    col(new THREE.CylinderGeometry(0.24, 0.24, 0.1, 10).rotateZ(Math.PI / 2).translate(0, 0.24, 0.62), 0x141414),
    col(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 10).rotateZ(Math.PI / 2).translate(0, 0.24, -0.58), 0x141414),
    box(0.34, 0.5, 0.3, 0, 0.6, 0.6, c),          // front shield
    box(0.3, 0.1, 0.6, 0, 0.36, 0.1, 0x2a2a2a),   // floorboard
    box(0.36, 0.34, 0.75, 0, 0.55, -0.4, c),      // body under the seat
    box(0.3, 0.08, 0.6, 0, 0.76, -0.35, 0x1a1a1a),// seat
    box(0.62, 0.04, 0.04, 0, 1.02, 0.6, 0x333333),// handlebar
    box(0.14, 0.12, 0.06, 0, 0.88, 0.76, 0xfff4c0),// headlight
    // rider: legs forward on the floorboard, upright back, arms to the bars
    box(0.32, 0.14, 0.45, 0, 0.84, -0.1, 0x2b2d42), box(0.28, 0.4, 0.12, 0, 0.6, 0.15, 0x2b2d42),
    box(0.38, 0.55, 0.22, 0, 1.12, -0.25, shirt),
    box(0.09, 0.09, 0.55, -0.2, 1.15, 0.2, skin), box(0.09, 0.09, 0.55, 0.2, 1.15, 0.2, skin),
    box(0.22, 0.24, 0.23, 0, 1.55, -0.24, skin),
    helmet === null ? box(0.24, 0.08, 0.25, 0, 1.69, -0.25, 0x111111) : box(0.27, 0.15, 0.29, 0, 1.7, -0.25, helmet),
  ];
  return mergeGeometries(parts)!;
}
