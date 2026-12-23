// Bakes the foliage atlas: scanned CC0 plants (Poly Haven) plus our own palm frond and banana leaf, photographed
// straight on into one sheet of colour + cut-out and one of surface direction. The game builds its trees from these.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const SIZE = 4096, G = SIZE / 4;
const r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: false });
r.setPixelRatio(1); r.setSize(SIZE, SIZE); r.setClearColor(0, 0); r.autoClear = false; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(r.domElement);
const tl = new THREE.TextureLoader();
const loader = new GLTFLoader();

const vs = `varying vec2 vUv; varying vec3 vN; varying float vD; varying vec3 vC; attribute vec3 color;
  void main(){ vUv = uv; vC = color; vN = normalize(normalMatrix * normal); vec4 p = modelViewMatrix * vec4(position,1.); vD = p.z; gl_Position = projectionMatrix * p; }`;
const fs = `uniform sampler2D map, amap; uniform bool hasMap, hasA; uniform int mode; uniform vec2 dr; uniform vec3 tint; varying vec2 vUv; varying vec3 vN; varying float vD; varying vec3 vC;
  void main(){ vec3 c = hasMap ? texture2D(map, vUv).rgb : vC; if (hasA && texture2D(amap, vUv).r < .45) discard;
    vec3 n = normalize(vN) * (gl_FrontFacing ? 1. : -1.);
    if (mode == 1) { gl_FragColor = vec4(n * .5 + .5, 1.); return; }
    float d = clamp((vD - dr.x) / (dr.y - dr.x), 0., 1.);                 // leaves deep inside the plant sit in shade
    c *= tint * mix(.42, 1.08, d) * (.82 + .18 * n.z + .10 * n.y);
    gl_FragColor = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.); }`;
function mat(map: THREE.Texture | null, a: THREE.Texture | null, tint = new THREE.Color(1, 1, 1)) {
  return new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, side: 2, uniforms: { map: { value: map }, amap: { value: a }, hasMap: { value: !!map }, hasA: { value: !!a }, mode: { value: 0 }, dr: { value: new THREE.Vector2(-1, 1) }, tint: { value: tint } } });
}
type Pick = { m: string; parts: number[]; alpha?: string; alphaOn?: RegExp; rot?: [number, number, number]; crop?: [number, number, number]; tint?: number };
const models = new Map<string, THREE.Object3D[]>();
async function load(p: Pick): Promise<THREE.Group> {
  if (!models.has(p.m)) {
    const g = await loader.loadAsync(`/src-models/${p.m}/${p.m}.gltf`);
    const c = g.scene.children;
    models.set(p.m, [...(c.length === 1 && !(c[0] as THREE.Mesh).isMesh ? c[0].children : c)]);
  }
  const a = p.alpha ? await tl.loadAsync(`/src-models/${p.m}/${p.alpha}.png`) : null;
  if (a) a.flipY = false;
  const out = new THREE.Group();
  for (const i of p.parts) {
    const o = models.get(p.m)![i].clone(true); o.position.set(0, 0, 0);
    o.traverse((x) => { const m = x as THREE.Mesh; if (!m.isMesh) return; const s = m.material as THREE.MeshStandardMaterial; m.material = mat(s.map, a && (!p.alphaOn || p.alphaOn.test(s.name)) ? a : null, new THREE.Color(p.tint ?? 0xffffff)); });
    out.add(o);
  }
  return out;
}
function shoot(o: THREE.Object3D, cell: [number, number, number, number], opt: { rot?: [number, number, number]; crop?: [number, number, number]; pad?: number } = {}) {
  const sc = new THREE.Scene(); const piv = new THREE.Group(); piv.add(o); if (opt.rot) piv.rotation.set(...opt.rot); sc.add(piv); sc.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(piv, true), c = b.getCenter(new THREE.Vector3()), z = b.getSize(new THREE.Vector3());
  const [cx, cy, cw, ch] = cell; const asp = cw / ch;
  let hh = Math.max(z.y, z.x / asp) / 2 * (opt.pad ?? 1.02), px = c.x, py = b.min.y + hh * 0.985;   // stand on the bottom edge
  if (opt.crop) { px = c.x + opt.crop[0]; py = c.y + opt.crop[1]; hh = opt.crop[2]; }
  const cam = new THREE.OrthographicCamera(-hh * asp, hh * asp, hh, -hh, 0.01, 200); cam.position.set(px, py, b.max.z + 1);
  cam.updateMatrixWorld();
  const near = -1, far = -(b.max.z - b.min.z) - 1;
  piv.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) (m.material as THREE.ShaderMaterial).uniforms.dr.value.set(far, near); });
  return { sc, cam, vp: [cx * G, SIZE - (cy + ch) * G, cw * G, ch * G] as const, wh: [+(hh * asp * 2).toFixed(3), +(hh * 2).toFixed(3)] };
}

// ------------------------------------------------------------------ our own coconut palm frond and banana leaf
function build(tris: { p: number[]; c: THREE.Color }[][]) {
  const pos: number[] = [], col: number[] = [];
  for (const t of tris) for (const v of t) { pos.push(...v.p); col.push(v.c.r, v.c.g, v.c.b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.computeVertexNormals();
  return new THREE.Mesh(g, mat(null, null));
}
let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const lin = (h: number) => new THREE.Color(h);
function frond(dry = false) {
  const T: { p: number[]; c: THREE.Color }[][] = [];
  const base = lin(dry ? 0x8a6a35 : 0x4f7a26), tip = lin(dry ? 0xb09255 : 0x8fae3e), rib = lin(dry ? 0x9a7a45 : 0xa3a552), dark = lin(dry ? 0x5c4522 : 0x2f5a1c);
  const H = 2, N = 74, sway = (t: number) => Math.sin(t * 2.2) * 0.03;
  // midrib
  for (let i = 0; i < 40; i++) { const a = i / 40, b = (i + 1) / 40, wa = 0.02 * (1 - a) + 0.003, wb = 0.02 * (1 - b) + 0.003;
    const q = (t: number, w: number, s: number) => ({ p: [sway(t) + s * w, t * H, 0.03], c: rib });
    T.push([q(a, wa, -1), q(a, wa, 1), q(b, wb, 1)], [q(a, wa, -1), q(b, wb, 1), q(b, wb, -1)]); }
  for (let i = 0; i < N; i++) for (const sx of [-1, 1]) {
    const t = 0.1 + 0.9 * ((i + rnd() * 0.5) / N); if (dry && rnd() < 0.25) continue;
    const len = (0.46 * Math.pow(Math.sin(Math.min(1, t * 1.02 + 0.06) * Math.PI * 0.93), 0.55) + 0.05) * (0.88 + rnd() * 0.2);
    const up = 0.75 + t * 0.55 + (rnd() - 0.5) * 0.12, w = 0.016 + rnd() * 0.005, z0 = (rnd() - 0.5) * 0.03;
    const c0 = base.clone().lerp(dark, rnd() * 0.6), c1 = tip.clone().lerp(base, rnd() * 0.7);
    let px = sway(t), py = t * H, a = Math.PI / 2 - up; const S = 6; let prev: { p: number[]; c: THREE.Color }[] | null = null;
    for (let k = 0; k <= S; k++) {
      const f = k / S, ww = w * (k === 0 ? 0.6 : 1 - Math.pow(f, 2.2)), c = c0.clone().lerp(c1, f);
      const dx = Math.cos(a), dy = Math.sin(a);
      const L = { p: [px - dy * ww * sx, py + dx * ww, z0 - f * f * 0.12 + 0.012], c }, M = { p: [px, py, z0 - f * f * 0.12], c: c.clone().lerp(rib, 0.3) }, R = { p: [px + dy * ww * sx, py - dx * ww, z0 - f * f * 0.12 + 0.012], c: c.clone().multiplyScalar(0.8) };
      if (prev) { T.push([prev[0], prev[1], M], [prev[0], M, L], [prev[1], prev[2], R], [prev[1], R, M]); }
      prev = [L, M, R]; px += (dx * len / S) * sx; py += dy * len / S; a -= 0.10 + (dry ? 0.12 : 0);
    }
  }
  return build(T);
}
function banana() {
  const T: { p: number[]; c: THREE.Color }[][] = []; const H = 2, S = 90;
  const lo = lin(0x4d7d1f), hi = lin(0x8fb53a), rib = lin(0xc3cf7a), br = lin(0x8a6a30);
  for (const sx of [-1, 1]) { let gap = 0;
    for (let i = 0; i < S; i++) {
      const a = i / S, b = (i + 1) / S; const W = (t: number) => 0.27 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + t * 0.92)), 0.5) * (t > 0.93 ? (1 - t) / 0.07 : 1);
      if (rnd() < 0.09) gap = 0.25 + rnd() * 0.7; const torn = gap; gap *= 0.3;                 // wind tears between the veins
      const j = (rnd() - 0.5) * 0.12, col = lo.clone().lerp(hi, 0.25 + rnd() * 0.45), edge = col.clone().lerp(br, rnd() < 0.15 ? 0.7 : 0.08);
      const wa = W(a), wb = W(b), lift = 0.10;
      const p = (t: number, w: number, z: number, c: THREE.Color, drop = 0) => ({ p: [sx * w, t * H + w * 0.35 - drop, z], c });
      const m0 = p(a, 0.006, 0, col), m1 = p(b, 0.006, 0, col.clone().multiplyScalar(0.94)), e0 = p(a, wa, -wa * wa * 1.2 + j * wa * lift, edge), e1 = p(b, wb * (1 - 0.02), -wb * wb * 1.2 + j * wb * lift, edge, torn * 0.05);
      const h0 = p(a, wa * 0.5, 0.01, col), h1 = p(b, wb * 0.5, 0.01, col, 0);
      T.push([m0, h0, h1], [m0, h1, m1], [h0, e0, e1], [h0, e1, h1]);
    } }
  for (let i = 0; i < 30; i++) { const a = i / 30, b = (i + 1) / 30, wa = 0.018 * (1 - a) + 0.003, wb = 0.018 * (1 - b) + 0.003; const q = (t: number, w: number, s: number) => ({ p: [s * w, t * H, 0.02], c: rib }); T.push([q(a, wa, -1), q(a, wa, 1), q(b, wb, 1)], [q(a, wa, -1), q(b, wb, 1), q(b, wb, -1)]); }
  return build(T);
}

const A = 'Alpha';
const isl = async () => load({ m: 'island_tree_01', parts: [1, 2], alpha: 'leaves_alpha', alphaOn: /leaves/, tint: 0xd8f0d0 });
const jobs = [
  shoot(await load({ m: 'pachira_aquatica_01', parts: [2, 6], alpha: 'leaves_alpha', alphaOn: /leaves/ }), [0, 0, 1, 1]),
  shoot(await load({ m: 'pachira_aquatica_01', parts: [3, 7], alpha: 'leaves_alpha', alphaOn: /leaves/ }), [1, 0, 1, 1]),
  shoot(await isl(), [2, 0, 1, 1], { crop: [0.2, 0.35, 0.95] }),
  shoot(await isl(), [3, 0, 1, 1], { rot: [0, 2.1, 0] }),
  shoot(await load({ m: 'anthurium_botany_01', parts: [1], alpha: A }), [0, 1, 1, 1]),
  shoot(await load({ m: 'fern_02', parts: [0], alpha: A }), [1, 1, 1, 1], { rot: [0.35, 0, 0] }),
  shoot(await load({ m: 'calathea_orbifolia_01', parts: [0], alpha: A }), [2, 1, 1, 1]),
  shoot(await load({ m: 'periwinkle_plant', parts: [5] }), [3, 1, 1, 1]),
  shoot(frond(), [0, 2, 1, 2]), shoot(banana(), [1, 2, 0.5, 2]), shoot(frond(true), [1.5, 2, 0.5, 2]),
  shoot(await load({ m: 'grass_medium_01', parts: [8], alpha: A }), [2, 2, 1, 1]),
  shoot(await load({ m: 'grass_medium_01', parts: [9], alpha: A }), [3, 2, 1, 1]),
  shoot(await load({ m: 'nettle_plant', parts: [0], alpha: A }), [2, 3, 1, 1]),
  shoot(await load({ m: 'weed_plant_02', parts: [0], alpha: A }), [3, 3, 1, 1]),
];
const files: Record<string, string> = {};
for (const [mode, name] of [[0, 'foliage-raw.png'], [1, 'foliage-n-raw.png']] as const) {
  r.setScissorTest(false); r.clear();
  r.setScissorTest(true);
  for (const j of jobs) { j.sc.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) (m.material as THREE.ShaderMaterial).uniforms.mode.value = mode; }); r.setViewport(...j.vp); r.setScissor(...j.vp); r.render(j.sc, j.cam); }
  files[name] = r.domElement.toDataURL('image/png');
}
Object.assign(window, { __files: files, __done: jobs.map((j) => j.wh) });
