// Everything built with plain matt colours gets the same light as the scanned surfaces, plus a little natural grime.
import * as THREE from 'three';
import { NOISE } from './terrain';

const done = new Map<THREE.Material, THREE.Material>();
/** World-space dirt and roughness variation, so painted things stop looking like plastic. */
export function weather(m: THREE.MeshStandardMaterial, amount = 1): THREE.MeshStandardMaterial {
  const prev = m.onBeforeCompile; m.onBeforeCompile = (s, r) => {
    prev.call(m, s, r);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWw;').replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 wp = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp;
      #endif
      vWw = (modelMatrix * wp).xyz; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWw; ${NOISE}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        { float g = vn(vWw.xz * 1.3 + vWw.y * 2.1) * .6 + vn(vWw.xz * 5.1 + vWw.y * 7.) * .4; diffuseColor.rgb *= 1. - ${(0.30 * amount).toFixed(2)} * smoothstep(.35, .85, g); roughnessFactor = clamp(roughnessFactor + (g - .5) * .3, .08, 1.); }`);
  };
  const k = m.customProgramCacheKey.bind(m); m.customProgramCacheKey = () => `${k()}w${amount}`;
  return m;
}
export function upgradeMaterials(root: THREE.Object3D) {
  const up = (m: THREE.Material): THREE.Material => {
    if (!(m as THREE.MeshLambertMaterial).isMeshLambertMaterial || m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) return m;
    const had = done.get(m); if (had) return had; const l = m as THREE.MeshLambertMaterial;
    const s = weather(new THREE.MeshStandardMaterial({ color: l.color, map: l.map, vertexColors: l.vertexColors, side: l.side, transparent: l.transparent, alphaTest: l.alphaTest, emissive: l.emissive, flatShading: l.flatShading, roughness: 0.78, metalness: 0, polygonOffset: l.polygonOffset, polygonOffsetFactor: l.polygonOffsetFactor }));
    done.set(m, s); return s;
  };
  root.traverse((o) => { const x = o as THREE.Mesh; if (!x.isMesh) return; x.material = Array.isArray(x.material) ? x.material.map(up) : up(x.material); x.receiveShadow = true; });
}
