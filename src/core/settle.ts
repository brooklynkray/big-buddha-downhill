// Savings on things that never move: no more working out where they are, and no swapping of shaders between look-alikes.
import * as THREE from 'three';

/** One material drawn both singly and in crowds makes the renderer look up its shader again every time it changes over. Give each use its own copy. */
function split(root: THREE.Object3D) {
  const kinds = new Map<THREE.Material, Map<string, THREE.Material>>(), kind = (o: THREE.Mesh) => `${(o as THREE.InstancedMesh).isInstancedMesh ? ((o as THREE.InstancedMesh).instanceColor ? 'c' : 'i') : (o as THREE.SkinnedMesh).isSkinnedMesh ? 's' : 'm'}${o.receiveShadow ? 1 : 0}`;
  const own = (m: THREE.Material, k: string) => {
    let by = kinds.get(m); if (!by) kinds.set(m, (by = new Map())); const had = by.get(k); if (had) return had; if (k === 'm1') { by.set(k, m); return m; } // single things keep the original, so passing traffic can share it
    const data = m.userData; m.userData = {}; const c = m.clone(); m.userData = data; c.userData = data; c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; by.set(k, c); return c;
  };
  root.traverse((o) => { const x = o as THREE.Mesh; if (!x.isMesh) return; const k = kind(x); x.material = Array.isArray(x.material) ? x.material.map((m) => own(m, k)) : own(x.material, k); });
}
/** Call once everything still is in place; whatever is added to the scene later moves as usual. */
export function settle(scene: THREE.Scene) { scene.updateMatrixWorld(true); split(scene); for (const c of scene.children) if (!(c as THREE.Light).isLight && !c.children.some((k) => (k as THREE.Light).isLight)) { c.updateMatrixWorld = () => { /* it has not moved */ }; } }
