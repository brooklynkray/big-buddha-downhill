// Things that never move are melted together into chunks, so hundreds of posts, planks and walls cost a handful of draws.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const CELL = 140, far: { o: THREE.Object3D; p: THREE.Vector3; d: number }[] = [];
const plain = (m: THREE.Material) => { const l = m as THREE.MeshLambertMaterial; return (l.isMeshLambertMaterial || (m as THREE.MeshStandardMaterial).isMeshStandardMaterial) && !l.map && !l.normalMap && !l.transparent && !l.alphaTest && !l.polygonOffset && m.onBeforeCompile === THREE.Material.prototype.onBeforeCompile && (!l.emissive || l.emissive.getHex() === 0); };

/** Merge every plain coloured, still mesh under `root`; signs and other pictures are only hidden when they are too far off to read. */
export function bundle(root: THREE.Object3D, picturesTo = 420) {
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), bins = new Map<string, { g: THREE.BufferGeometry[]; m: THREE.Material; shadow: boolean }>(), gone: THREE.Mesh[] = [], mat = new Map<string, THREE.Material>(), c = new THREE.Vector3();
  root.traverse((o) => {
    const x = o as THREE.Mesh; if (!x.isMesh || (x as THREE.InstancedMesh).isInstancedMesh || (x as THREE.SkinnedMesh).isSkinnedMesh || x.name || !x.visible) return;
    if (!x.geometry.boundingSphere) x.geometry.computeBoundingSphere(); const s = x.geometry.boundingSphere!; c.copy(s.center).applyMatrix4(x.matrixWorld); const r = s.radius * x.matrixWorld.getMaxScaleOnAxis(); if (r > 90) return;
    const list = Array.isArray(x.material) ? x.material : [x.material];
    if (!list.every(plain) || (Array.isArray(x.material) && !x.geometry.groups.length)) { if (r < 14) far.push({ o: x, p: c.clone(), d: picturesTo + r * 12 }); return; }
    const src = x.geometry.index ? x.geometry.toNonIndexed() : x.geometry, n = src.attributes.position.count, col = new Float32Array(n * 3), had = src.attributes.color, k = new THREE.Color();
    const span = Array.isArray(x.material) ? x.geometry.groups : [{ start: 0, count: n, materialIndex: 0 }];
    for (const g of span) { const m = list[g.materialIndex ?? 0] as THREE.MeshLambertMaterial; if (!m) return; for (let i = g.start; i < Math.min(n, g.start + g.count); i++) { k.copy(m.color); if (m.vertexColors && had) { k.r *= had.getX(i); k.g *= had.getY(i); k.b *= had.getZ(i); } col[i * 3] = k.r; col[i * 3 + 1] = k.g; col[i * 3 + 2] = k.b; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', src.attributes.position.clone()); if (list.some((m) => (m as THREE.MeshLambertMaterial).flatShading) || !src.attributes.normal) g.computeVertexNormals(); else g.setAttribute('normal', src.attributes.normal.clone()); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const w = inv.clone().multiply(x.matrixWorld); g.applyMatrix4(w); if (w.determinant() < 0) { for (const a of Object.values(g.attributes) as THREE.BufferAttribute[]) for (let i = 0; i < a.count; i += 3) for (let j = 0; j < 3; j++) { const t = a.array[i * 3 + 3 + j]; a.array[i * 3 + 3 + j] = a.array[i * 3 + 6 + j]; a.array[i * 3 + 6 + j] = t; } }
    const f = list[0] as THREE.MeshStandardMaterial, std = f.isMeshStandardMaterial, mk = `${f.side}|${std ? `${f.roughness.toFixed(1)}|${f.metalness.toFixed(1)}` : 'l'}`; if (!mat.has(mk)) mat.set(mk, std ? new THREE.MeshStandardMaterial({ vertexColors: true, side: f.side, roughness: f.roughness, metalness: f.metalness }) : new THREE.MeshLambertMaterial({ vertexColors: true, side: f.side }));
    const key = `${Math.floor(c.x / CELL)},${Math.floor(c.z / CELL)},${mk},${x.castShadow}`; (bins.get(key) ?? bins.set(key, { g: [], m: mat.get(mk)!, shadow: x.castShadow }).get(key)!).g.push(g); gone.push(x);
  });
  for (const x of gone) x.children.length ? (x.geometry = new THREE.BufferGeometry(), x.visible = true) : x.removeFromParent();
  for (const b of bins.values()) { const m = new THREE.Mesh(mergeGeometries(b.g)!, b.m); m.castShadow = b.shadow; m.receiveShadow = true; root.add(m); }
}
let tick = 0;
export function updateFar(cam: THREE.Vector3) { if (tick++ % 10) return; for (const f of far) f.o.visible = f.p.distanceToSquared(cam) < f.d * f.d; }
