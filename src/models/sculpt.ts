// Loads the sculpted models (made offline by tools/sculpt) and paints them: each point knows which material it belongs to.
import * as THREE from 'three';
import { NOISE } from '../world/terrain';

interface Meta { off: number; nv: number; ni: number; lo: [number, number, number]; hi: [number, number, number] }
export interface BoneDef { name: string; a: [number, number, number]; b: [number, number, number] }
interface Index { models: Record<string, Meta>; bones: BoneDef[]; bike: { R: number; wb: number; bb: number[]; head: number[]; headTop: number[]; bar: number[]; crank: number }; len: { thigh: number; shin: number; upper: number; fore: number } }
export let sculpt: Index; let bin: ArrayBuffer; const cache = new Map<string, THREE.BufferGeometry>();
export async function loadSculpt(base = './art/') { const [j, b] = await Promise.all([fetch(`${base}models.json`).then((r) => r.json()), fetch(`${base}models.bin`).then((r) => r.arrayBuffer())]); sculpt = j as Index; bin = b as ArrayBuffer; }

export function model(name: string): THREE.BufferGeometry {
  const had = cache.get(name); if (had) return had; const m = sculpt.models[name]; if (!m) throw new Error(`no model ${name}`); const { nv, ni, lo, hi } = m; let o = m.off;
  const P = new Uint16Array(bin, o, nv * 4); o += nv * 8; const N = new Int8Array(bin, o, nv * 4); o += nv * 4; const BI = new Uint8Array(bin, o, nv * 4); o += nv * 4; const BW = new Uint8Array(bin, o, nv * 4); o += nv * 4; const I = new Uint16Array(bin, o, ni);
  const pos = new Float32Array(nv * 3), ex = new Float32Array(nv * 2); for (let i = 0; i < nv; i++) { for (let c = 0; c < 3; c++) pos[i * 3 + c] = lo[c] + (P[i * 4 + c] / 65535) * (hi[c] - lo[c]); ex[i * 2] = P[i * 4 + 3]; ex[i * 2 + 1] = N[i * 4 + 3] / 127; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aMat', new THREE.BufferAttribute(ex, 2));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(BI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(BW, 4, true)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); cache.set(name, g); return g;
}

/** Paint: colour, roughness, metalness and clear lacquer (0..1) for each material number. */
export type Paint = [colour: number, rough: number, metal?: number];
export interface PaintOpt { vertex?: string; fragment?: string; head?: string; uniforms?: Record<string, THREE.IUniform>; key?: string; side?: THREE.Side; grime?: number; /** 1: melts away right in front of the camera, so it never blocks the view */ seen?: THREE.IUniform }
export function paintMaterial(pal: Paint[], o: PaintOpt = {}): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0, side: o.side ?? THREE.FrontSide }); const n = 12, a: THREE.Vector4[] = [], b: number[] = [];
  for (let i = 0; i < n; i++) { const p = pal[Math.min(i, pal.length - 1)], c = new THREE.Color(p[0]); a.push(new THREE.Vector4(c.r, c.g, c.b, p[1])); b.push(p[2] ?? 0); }
  m.userData.pal = a;
  m.onBeforeCompile = (s) => {
    s.uniforms.uPal = { value: a }; s.uniforms.uMet = { value: b }; Object.assign(s.uniforms, o.uniforms ?? {}, o.seen ? { uSeen: o.seen } : {});
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec2 aMat; varying vec2 vMat; varying vec3 vBind; ${o.head ?? ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvMat = aMat; vBind = position; ${o.vertex ?? ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec4 uPal[${n}]; uniform float uMet[${n}]; varying vec2 vMat; varying vec3 vBind; float gRough; float gMetal; ${o.seen ? 'uniform float uSeen;' : ''} ${NOISE} ${o.head ?? ''}`)
      .replace('#include <map_fragment>', `${o.seen ? 'if (uSeen > .5 && smoothstep(1.5, 3.3, vViewPosition.z) < fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * .99 + .005) discard;' : ''} int mi = int(vMat.x + .5); vec4 pc = uPal[mi]; vec3 pcol = pc.rgb; gRough = pc.a; gMetal = uMet[mi]; ${o.fragment ?? ''}
        float gr = vn(vBind.xz * 7. + vBind.y * 5.) * .6 + vn(vBind.xy * 23. + vBind.z * 19.) * .4; pcol *= 1. - ${(o.grime ?? 0.2).toFixed(2)} * smoothstep(.45, .9, gr); gRough = clamp(gRough + (gr - .5) * .16, .04, 1.); diffuseColor.rgb = pcol;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gMetal;')
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vMat.y; reflectedLight.indirectSpecular *= vMat.y * vMat.y; reflectedLight.directDiffuse *= mix(.55, 1., vMat.y);');
  };
  m.customProgramCacheKey = () => `paint${o.key ?? ''}`; return m;
}
/** Give an ordinary three.js shape a material number, so it can be painted with the rest. */
export function tag(g: THREE.BufferGeometry, mat: number, ao = 1): THREE.BufferGeometry { const n = g.attributes.position.count, e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { e[i * 2] = mat; e[i * 2 + 1] = ao; } g.setAttribute('aMat', new THREE.BufferAttribute(e, 2)); if (g.attributes.uv) g.deleteAttribute('uv'); return g.index ? g.toNonIndexed() : g; }

// ---- things drawn many times over: colours baked on to the points, one shared material, so a crowd or a car park is a few draws
const FINISH = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>(); void FINISH;
export type Coat = (x: number, y: number, z: number, mat: number, c: THREE.Color) => void;
/** A painted copy of a sculpted model. `coat` can add markings (stripes, patches) by position. */
export function painted(name: string, pal: Paint[], coat?: Coat): THREE.BufferGeometry {
  const s = model(name), n = s.attributes.position.count, M = s.attributes.aMat, P = s.attributes.position, col = new Uint8Array(n * 4), sf = new Uint8Array(n * 4), cs = pal.map((p) => new THREE.Color(p[0])), c = new THREE.Color();
  for (let i = 0; i < n; i++) { const m = Math.min(M.getX(i), pal.length - 1); c.copy(cs[m]); coat?.(P.getX(i), P.getY(i), P.getZ(i), m, c); col[i * 4] = Math.sqrt(c.r) * 255; col[i * 4 + 1] = Math.sqrt(c.g) * 255; col[i * 4 + 2] = Math.sqrt(c.b) * 255; sf[i * 4] = pal[m][1] * 255; sf[i * 4 + 1] = (pal[m][2] ?? 0) * 255; sf[i * 4 + 2] = Math.max(0, M.getY(i)) * 255; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', P); g.setAttribute('normal', s.attributes.normal); g.setAttribute('aCol', new THREE.BufferAttribute(col, 4, true)); g.setAttribute('aSurf', new THREE.BufferAttribute(sf, 4, true)); g.setAttribute('aBi', s.attributes.skinIndex); g.setAttribute('aBw', s.attributes.skinWeight); g.setIndex(s.index); g.boundingSphere = s.boundingSphere; return g;
}
export interface CoatOpt { head?: string; normal?: string; vertex?: string; uniforms?: Record<string, THREE.IUniform>; key: string; grime?: number }
export function coatMaterial(o: CoatOpt): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial(); m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, o.uniforms ?? {});
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 aCol; attribute vec4 aSurf; varying vec3 vC; varying vec3 vS; varying vec3 vB; ${o.head ?? ''}`).replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${o.normal ?? ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvC = aCol.rgb * aCol.rgb; vS = aSurf.rgb; vB = position; ${o.vertex ?? ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vC; varying vec3 vS; varying vec3 vB; ${NOISE}`).replace('#include <map_fragment>', `float gr = vn(vB.xz * 5. + vB.y * 4.) * .6 + vn(vB.xy * 17. + vB.z * 13.) * .4; diffuseColor.rgb = vC * (1. - ${(o.grime ?? 0.2).toFixed(2)} * smoothstep(.45, .95, gr));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vS.x + (gr - .5) * .14, .04, 1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vS.y;').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vS.z; reflectedLight.indirectSpecular *= vS.z * vS.z; reflectedLight.directDiffuse *= mix(.6, 1., vS.z);');
  }; m.customProgramCacheKey = () => `coat${o.key}`; return m;
}
