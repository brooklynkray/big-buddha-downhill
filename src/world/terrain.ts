// The ground: real heights, dressed in scanned leaf litter, grass, red laterite and concrete that blend by land use.
import * as THREE from 'three';
import type { HeightGrid } from '../core/data';
import { art } from './art';

/** Weights of grass, laterite, concrete and damp mud (whatever is left is leaf litter), plus a tint. */
export interface GroundMix { w: [number, number, number, number]; tint: THREE.Color }
export interface TerrainOptions {
  mix: (x: number, y: number, z: number, slope: number, out: GroundMix) => void;
  hole?: { x0: number; z0: number; x1: number; z1: number; drop: number };
  chunk?: number; material: THREE.Material;
}

const NOISE = `float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }`;
export { NOISE };

export function groundMaterial(far = false): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, vertexColors: true });
  m.onBeforeCompile = (s) => {
    s.uniforms.gMap = { value: art.ground }; s.uniforms.gNor = { value: art.groundN };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aW; varying vec4 vW; varying vec3 vWp; varying vec3 vWn;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = aW; vWp = position; vWn = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray gMap, gNor; varying vec4 vW; varying vec3 vWp; varying vec3 vWn; vec3 gN; float gR; ${NOISE}
      void layer(float l, float w, float sc, inout vec3 c, inout vec3 n){ if (w < .02) return; vec2 uv = vWp.xz * sc; c += texture(gMap, vec3(uv, l)).rgb * w; n += texture(gNor, vec3(uv, l)).rgb * w; }`)
      .replace('#include <map_fragment>', `
      float dist = length(vViewPosition); float m1 = vn(vWp.xz * .11), m2 = vn(vWp.xz * .9 + 7.);
      vec4 w = max(vW, 0.); w += (vec4(m2, 1. - m2, m1, 1. - m1) - .5) * .7 * smoothstep(0., .25, w) * smoothstep(1., .75, w); w = clamp(w, 0., 1.);
      float rest = max(0., 1. - w.x - w.y - w.z - w.w); float sum = rest + w.x + w.y + w.z + w.w; w /= sum; rest /= sum;
      vec3 gc = vec3(0.), gn = vec3(0.);
      layer(0., rest, .36, gc, gn); layer(1., w.x, .42, gc, gn); layer(2., w.y, .30, gc, gn); layer(3., w.z, .28, gc, gn); layer(4., w.w, .30, gc, gn);
      vec3 big = vec3(0.), bn = vec3(0.); layer(0., rest, .043, big, bn); layer(1., w.x, .051, big, bn); layer(2., w.y, .037, big, bn); layer(3., w.z, .045, big, bn); layer(4., w.w, .041, big, bn);
      gc = mix(gc, mix(gc, big, .5) * 1.0, smoothstep(6., 60., dist)); gc *= .74 + .52 * vn(vWp.xz * .035 + 3.) ;
      ${far ? 'float cn = vn(vWp.xz * .09) * .6 + vn(vWp.xz * .21) * .4; gc *= mix(1., .45 + cn * 1.0, rest); gn.xy += (vec2(cn - vn(vWp.xz * .09 + .12), cn - vn(vWp.xz * .09 - .12)) * 1.6) * rest;' : ''}
      gN = vec3(gn.xy * 2. - 1., 1.); gR = gn.z; diffuseColor.rgb *= gc;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(gR * 1.05, .3, 1.);')
      .replace('#include <normal_fragment_maps>', 'vec3 wn = normalize(vWn); normal = normalize((viewMatrix * vec4(normalize(vec3(wn.x + gN.x * 1.1, wn.y, wn.z - gN.y * 1.1)), 0.)).xyz);');
  };
  m.customProgramCacheKey = () => `ground${far}`;
  return m;
}

export function buildTerrain(grid: HeightGrid, o: TerrainOptions): THREE.Group {
  const { x0, z0, nx, nz, cell } = grid.layer, C = o.chunk ?? 48, group = new THREE.Group();
  const H = (i: number, j: number) => grid.h[Math.max(0, Math.min(j, nz - 1)) * nx + Math.max(0, Math.min(i, nx - 1))];
  const mix: GroundMix = { w: [0, 0, 0, 0], tint: new THREE.Color() };
  for (let cj = 0; cj < nz - 1; cj += C) for (let ci = 0; ci < nx - 1; ci += C) {
    const cols = Math.min(C, nx - 1 - ci) + 1, rows = Math.min(C, nz - 1 - cj) + 1, n = cols * rows;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3), w = new Float32Array(n * 4);
    for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
      const i = ci + q, j = cj + r, x = x0 + i * cell, z = z0 + j * cell, k = r * cols + q; let y = H(i, j);
      const dx = (H(i + 1, j) - H(i - 1, j)) / (2 * cell), dz = (H(i, j + 1) - H(i, j - 1)) / (2 * cell), L = Math.hypot(dx, 1, dz);
      mix.tint.setRGB(1, 1, 1); o.mix(x, y, z, Math.hypot(dx, dz), mix);
      if (o.hole && x > o.hole.x0 && x < o.hole.x1 && z > o.hole.z0 && z < o.hole.z1) y -= o.hole.drop;
      pos.set([x, y, z], k * 3); nor.set([-dx / L, 1 / L, -dz / L], k * 3); col.set([mix.tint.r, mix.tint.g, mix.tint.b], k * 3); w.set(mix.w, k * 4);
    }
    const idx = new Uint16Array((cols - 1) * (rows - 1) * 6); let m = 0;
    for (let r = 0; r < rows - 1; r++) for (let q = 0; q < cols - 1; q++) { const a = r * cols + q, b = a + 1, d = a + cols, e = d + 1; idx.set([a, d, b, b, d, e], m); m += 6; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aW', new THREE.BufferAttribute(w, 4));
    g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, o.material); mesh.name = 'terrain'; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; group.add(mesh);
  }
  return group;
}
