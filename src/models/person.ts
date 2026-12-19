// Low-poly people, built facing +z, about 1.65 m tall. Arms and legs swing in the vertex shader (see PERSON_MAT),
// so hundreds of walkers cost one draw call per outfit.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface Outfit { shirt: number; legs: number; skin: number; hair: number; shorts?: boolean; hat?: number; pack?: number; robe?: boolean; skirt?: boolean }

/** A box with flat colour plus the limb tags the shader reads: limb = swing direction (+1/-1, 0 = rigid), pivot = hinge height. */
function part(w: number, h: number, d: number, x: number, y: number, z: number, c: number, limb = 0, pivot = 0): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed();
  g.deleteAttribute('uv');
  const n = g.attributes.position.count, col = new Float32Array(n * 3), cc = new THREE.Color(c);
  for (let i = 0; i < n; i++) { col[i * 3] = cc.r; col[i * 3 + 1] = cc.g; col[i * 3 + 2] = cc.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aLimb', new THREE.BufferAttribute(new Float32Array(n).fill(limb), 1));
  g.setAttribute('aPivot', new THREE.BufferAttribute(new Float32Array(n).fill(pivot), 1));
  return g;
}

export function personGeometry(o: Outfit): THREE.BufferGeometry {
  const HIP = 0.86, SH = 1.42, parts: THREE.BufferGeometry[] = [];
  for (const [sx, limb] of [[-0.095, 1], [0.095, -1]] as const) {
    if (o.robe || o.skirt) {
      parts.push(part(0.14, 0.5, 0.16, sx, 0.28, 0, o.robe ? o.legs : o.skin, limb, HIP));
    } else if (o.shorts) {
      parts.push(part(0.15, 0.36, 0.17, sx, HIP - 0.18, 0, o.legs, limb, HIP));
      parts.push(part(0.12, 0.46, 0.13, sx, 0.27, 0, o.skin, limb, HIP));
    } else parts.push(part(0.14, 0.82, 0.16, sx, 0.45, 0, o.legs, limb, HIP));
    parts.push(part(0.13, 0.07, 0.24, sx, 0.035, 0.04, 0x222222, limb, HIP)); // shoes / sandals
  }
  if (o.robe) parts.push(part(0.4, 0.42, 0.26, 0, 0.66, 0, o.legs));          // robe hangs past the knees
  if (o.skirt) parts.push(part(0.38, 0.5, 0.26, 0, 0.62, 0, o.legs));
  parts.push(part(0.38, 0.6, 0.22, 0, 1.16, 0, o.shirt));                       // torso
  for (const [sx, limb] of [[-0.245, -0.8], [0.245, 0.8]] as const) {
    parts.push(part(0.1, 0.28, 0.11, sx, 1.29, 0, o.robe && sx < 0 ? o.skin : o.shirt, limb, SH)); // upper arm (monks: one bare shoulder)
    parts.push(part(0.09, 0.3, 0.1, sx, 1.0, 0, o.skin, limb, SH));
  }
  parts.push(part(0.11, 0.08, 0.11, 0, 1.49, 0, o.skin));                        // neck
  parts.push(part(0.22, 0.24, 0.23, 0, 1.64, 0, o.skin));                        // head
  if (!o.robe) parts.push(part(0.24, 0.08, 0.25, 0, 1.78, -0.01, o.hair));       // hair (monks are shaved)
  if (o.hat !== undefined) { parts.push(part(0.44, 0.03, 0.44, 0, 1.79, 0, o.hat)); parts.push(part(0.25, 0.1, 0.25, 0, 1.84, 0, o.hat)); }
  if (o.pack !== undefined) parts.push(part(0.3, 0.38, 0.14, 0, 1.18, -0.18, o.pack));
  return mergeGeometries(parts)!;
}

/** Outfits seen on the road: tourists in shorts and sun hats, locals, market vendors and monks. */
export const OUTFITS: Record<'tourist' | 'local' | 'monk', Outfit[]> = {
  tourist: [
    { shirt: 0xffffff, legs: 0xc8b48a, skin: 0xf0c8a8, hair: 0x9a6b3c, shorts: true, hat: 0xe8d9a8 },
    { shirt: 0x5bc0eb, legs: 0x2f4f7f, skin: 0xf3cfb3, hair: 0xd8b25a, shorts: true, pack: 0x333333 },
    { shirt: 0xff6f91, legs: 0xffffff, skin: 0xe8b894, hair: 0x5a3a1e, skirt: true, hat: 0xf5f0e0 },
    { shirt: 0xffd23f, legs: 0x3a5a40, skin: 0xd9a07a, hair: 0x222222, shorts: true },
    { shirt: 0xd64545, legs: 0x23395b, skin: 0xf6d5c0, hair: 0xb5651d, shorts: true, hat: 0x1d3557, pack: 0x2a9d8f },
  ],
  local: [
    { shirt: 0x2a9d8f, legs: 0x222222, skin: 0xb07a50, hair: 0x111111 },
    { shirt: 0xf4a261, legs: 0x3d3d3d, skin: 0xa86e45, hair: 0x111111 },
    { shirt: 0x6a4c93, legs: 0x1b1b1b, skin: 0xb98058, hair: 0x111111, skirt: true },
    { shirt: 0xeeeeee, legs: 0x2b2d42, skin: 0x9c6a42, hair: 0x111111, shorts: true },
    { shirt: 0x8ab17d, legs: 0x5a4632, skin: 0xab7650, hair: 0x1a1a1a, hat: 0xd6c08a },
  ],
  monk: [{ shirt: 0xe07b1a, legs: 0xe07b1a, skin: 0xa8734b, hair: 0, robe: true }],
};

/** Shared material: limbs swing by `aWalk` (x = phase, y = stride amount, 0 = standing still). */
export const PERSON_TIME = { value: 0 };
export const PERSON_MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
PERSON_MAT.onBeforeCompile = (sh) => {
  sh.uniforms.uTime = PERSON_TIME;
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float aLimb;\nattribute float aPivot;\nattribute vec2 aWalk;\nuniform float uTime;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      float wph = uTime * (4.5 + 2.5 * min(aWalk.y, 2.2)) + aWalk.x;
      float sw = sin(wph) * 0.55 * min(aWalk.y, 1.6) * aLimb;
      float cs = cos(sw), sn = sin(sw);
      vec2 yz = vec2(transformed.y - aPivot, transformed.z);
      transformed.y = yz.x * cs - yz.y * sn + aPivot;
      transformed.z = yz.x * sn + yz.y * cs;
      transformed.y += abs(sin(wph)) * 0.035 * aWalk.y;
      transformed.z += step(1.5, aWalk.y) * (transformed.y - aPivot) * 0.12; // runners lean forward`);
};
PERSON_MAT.customProgramCacheKey = () => 'person-walk';
