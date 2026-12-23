// Thai market stalls: a pole frame, a tin roof, a cloth covered table and proper things to sell.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { art } from './art';

export type Wares = 'clothes' | 'fruit' | 'gifts' | 'food';
const C = new THREE.Color();
/** Collects small painted shapes into one mesh. */
class Bag {
  private g: THREE.BufferGeometry[] = [];
  add(g: THREE.BufferGeometry, col: number, x = 0, y = 0, z = 0, shade = 1) { const b = g.index ? g.toNonIndexed() : g; b.deleteAttribute('uv'); b.translate(x, y, z); const n = b.attributes.position.count, c = new Float32Array(n * 3); C.setHex(col).multiplyScalar(shade); for (let i = 0; i < n; i++) c.set([C.r, C.g, C.b], i * 3); b.setAttribute('color', new THREE.BufferAttribute(c, 3)); this.g.push(b); return this; }
  box(w: number, h: number, d: number, col: number, x: number, y: number, z: number, shade = 1) { return this.add(new THREE.BoxGeometry(w, h, d), col, x, y, z, shade); }
  mesh() { const m = new THREE.Mesh(mergeGeometries(this.g)!, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide })); m.castShadow = true; return m; }
}
const CLOTH = [0xc8352e, 0x2468a8, 0xe0a526, 0x7a3a8c, 0x2f8a5a, 0xf0ece2, 0x1f2c44, 0xe0708a, 0x36a3a0, 0x3a3a3a], FRUIT = [0xf0a81e, 0xd8d23a, 0xb82c3e, 0x7ea832, 0xe8742a, 0x6a2a3a];

/** Front faces +z. About 5 m wide and 3.4 m deep, standing on the ground at the origin. */
export function marketStall(seed: number, kind: Wares, roofCol: number, w = 5): THREE.Group {
  let s = (Math.abs(Math.round(seed * 7919)) % 2147483646) + 1; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, pick = (a: number[]) => a[Math.floor(r() * a.length)];
  const g = new THREE.Group(), b = new Bag(), H = 2.55, D = 1.6, X = w / 2, cloth = pick([0xb8322c, 0x2a5f94, 0x2f7a4c, 0xd8952a, 0x6a3a7c]), wood = 0x7a5a3a;
  for (const x of [-X + 0.1, 0, X - 0.1]) for (const z of [-D, D]) b.add(new THREE.CylinderGeometry(0.045, 0.05, H + 0.3, 7), 0x8a7a62, x, (H + 0.3) / 2 - 0.1, z);
  b.box(w, 2.3, 0.06, 0xb9ad94, 0, 1.15, -D, 0.75); for (const sd of [-1, 1]) b.box(0.05, 1.5, D * 1.6, 0xb9ad94, sd * (X - 0.05), 0.75, -0.35, 0.8);
  b.box(w, 0.05, 0.05, wood, 0, H - 0.18, D); b.box(w, 0.05, 0.05, wood, 0, H - 0.25, 0.4); b.box(w - 0.3, 0.12, D * 2, 0x8d8a82, 0, 0.0, 0);
  // the table: boards, with a cloth hanging in soft folds to the ground
  b.box(w - 0.35, 0.06, 1.15, wood, 0, 0.86, 0.95); { const n = 44, p = new THREE.PlaneGeometry(w - 0.3, 0.82, n, 1), a = p.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, Math.sin(a.getX(i) * 9 + seed) * (a.getY(i) < 0 ? 0.055 : 0.012)); p.computeVertexNormals(); b.add(p, cloth, 0, 0.47, 1.55); b.box(w - 0.3, 0.05, 1.2, cloth, 0, 0.9, 0.95, 1.05); b.box(w - 0.29, 0.07, 0.02, 0xe8cf8a, 0, 0.8, 1.575); }
  const shirt = (x: number, y: number, z: number, col: number) => { b.box(0.36, 0.52, 0.05, col, x, y - 0.3, z); for (const q of [-1, 1]) { const a = new THREE.BoxGeometry(0.2, 0.17, 0.045); a.rotateZ(q * -0.65); b.add(a, col, x + q * 0.24, y - 0.14, z, 0.92); } b.box(0.14, 0.1, 0.055, [0xf4efe4, 0xe8b93a, 0x1d1d1f][Math.floor(Math.abs(x * 13 + y)) % 3], x, y - 0.27, z + 0.004); b.box(0.02, 0.1, 0.02, 0x555555, x, y + 0.02, z); };
  const crate = (x: number, z: number, col: number, big: number) => { b.box(0.62, 0.16, 0.5, 0xa07a4a, x, 0.99, z); for (let l = 0; l < 3; l++) for (let i = 0; i < 4 - l; i++) for (let j = 0; j < 3 - l; j++) b.add(new THREE.IcosahedronGeometry(big, 1), col, x + (i - (3 - l) / 2) * 0.145, 1.1 + l * 0.1, z + (j - (2 - l) / 2) * 0.145, 0.82 + r() * 0.35); };
  if (kind === 'clothes') { for (let x = -X + 0.45; x < X - 0.3; x += 0.5) { if (r() < 0.9) shirt(x, H - 0.22, D - 0.02, pick(CLOTH)); shirt(x + 0.2, H - 0.3, 0.42, pick(CLOTH)); shirt(x, 2.1, -D + 0.1, pick(CLOTH)); } for (let x = -X + 0.4; x < X - 0.3; x += 0.42) for (let k = 0; k < 2; k++) { const n = 2 + Math.floor(r() * 5); for (let i = 0; i < n; i++) b.box(0.34, 0.045, 0.38, pick(CLOTH), x, 0.95 + i * 0.05, 0.7 + k * 0.48); } }
  else if (kind === 'fruit') { for (let x = -X + 0.5, i = Math.floor(r() * 6); x < X - 0.3; x += 0.68, i++) for (let k = 0; k < 2; k++) crate(x, 0.66 + k * 0.54, FRUIT[(i + k * 3) % FRUIT.length], 0.075); for (let i = 0; i < 4; i++) for (let k = 0; k < 9; k++) { const q = new THREE.CapsuleGeometry(0.03, 0.14, 2, 5); q.rotateZ((k % 3 - 1) * 0.5); b.add(q, 0xe6c02c, -X + 0.8 + i * (w - 1.6) / 3 + (k % 3 - 1) * 0.07, H - 0.42 - Math.floor(k / 3) * 0.13, D - 0.05, 0.85 + r() * 0.25); } }
  else if (kind === 'gifts') { for (let x = -X + 0.4; x < X - 0.3; x += 0.3) for (let k = 0; k < 3; k++) { const col = pick([0xd8a030, 0x8a5a34, 0xb84a34, 0x2a7a8a, 0xe8e2d2, 0x3a6a3a]), h = 0.1 + r() * 0.18; r() < 0.5 ? b.add(new THREE.LatheGeometry([[0, 0], [0.07, 0], [0.09, h * 0.4], [0.04, h * 0.8], [0.055, h]].map(([a, c]) => new THREE.Vector2(a, c)), 9), col, x, 0.93, 0.55 + k * 0.36) : b.box(0.14, h, 0.11, col, x, 0.93 + h / 2, 0.55 + k * 0.36); } for (let x = -X + 0.5; x < X - 0.3; x += 0.55) { b.add(new THREE.ConeGeometry(0.24, 0.17, 14, 1, true), 0xd8b878, x, H - 0.42, D); shirt(x, 2.1, -D + 0.1, pick(CLOTH)); b.add(new THREE.SphereGeometry(0.13, 10, 8), pick([0xd8352e, 0xf0a020, 0x2f8a5a, 0xe0608a]), x + 0.27, H - 0.45, 0.42); } }
  else { b.box(1.25, 0.75, 0.62, 0xb8bcc0, -X + 1.05, 1.3, 1.05); b.box(1.15, 0.45, 0.02, 0x9fc0c8, -X + 1.05, 1.42, 1.37); for (let i = 0; i < 3; i++) { b.add(new THREE.CylinderGeometry(0.22, 0.19, 0.3, 14), 0xc4c8cc, 0.1 + i * 0.55, 1.08, 0.9); b.add(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 14), [0xc8642a, 0x8a9a3a, 0xb8322c][i], 0.1 + i * 0.55, 1.22, 0.9); } for (let i = 0; i < 9; i++) b.add(new THREE.CylinderGeometry(0.035, 0.04, 0.22, 8), pick([0xb8322c, 0x3a2a1a, 0xe0c890, 0x5a8a3a]), X - 0.4 - (i % 3) * 0.11, 1.03, 0.7 + Math.floor(i / 3) * 0.12); }
  // an ice box and a stool out front
  if (r() < 0.6) { const x = (r() < 0.5 ? -1 : 1) * (X - 0.5); b.box(0.75, 0.42, 0.46, pick([0xc8352e, 0x2468a8, 0xe07a2a]), x, 0.24, D + 0.35); b.box(0.78, 0.07, 0.49, 0xf0eee8, x, 0.48, D + 0.35); }
  g.add(b.mesh());
  const map = art.map.metal.clone(); map.repeat.set(2.2, 1.6); map.needsUpdate = true; const nm = art.nor.metal.clone(); nm.repeat.copy(map.repeat); nm.needsUpdate = true;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.05, 4.9), new THREE.MeshStandardMaterial({ map, normalMap: nm, color: roofCol, roughness: 0.55, metalness: 0.15 })); roof.position.set(0, H + 0.2, 0.35); roof.rotation.x = 0.11; roof.castShadow = true; g.add(roof);
  return g;
}
