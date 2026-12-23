// The race road: scanned asphalt with worn paint, old repairs, wheel tracks, puddles and a dirty shoulder that breaks up into the verge.
import * as THREE from 'three';
import type { Route } from '../core/route';
import { art } from './art';
import { light, TIME } from './sky';
import { NOISE } from './terrain';

const SHOULDER = 2.4;

export function roadMaterial(half: number, townFrom: number): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, map: art.map.asphalt, normalMap: art.nor.asphalt });
  m.alphaToCoverage = true; m.alphaTest = 0.5; m.polygonOffset = true; m.polygonOffsetFactor = -3; m.polygonOffsetUnits = -3;
  m.onBeforeCompile = (s) => {
    s.uniforms.gMap = { value: art.ground }; s.uniforms.gNor = { value: art.groundN }; s.uniforms.uT = TIME;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aRoad; varying vec3 vR; varying vec3 vWn;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvR = aRoad; vWn = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      precision highp sampler2DArray; uniform sampler2DArray gMap, gNor; uniform float uT; varying vec3 vR; varying vec3 vWn; vec3 rN; float rR; ${NOISE}`)
      .replace('#include <map_fragment>', `
      float x = vR.x, s = vR.y, bend = vR.z, ax = abs(x), H = ${half.toFixed(2)}; float town = smoothstep(${(townFrom - 60).toFixed(1)}, ${townFrom.toFixed(1)}, s);
      float n1 = vn(vec2(x * .8, s * .35)), n2 = vn(vec2(x * 3.1, s * 2.7)), n3 = vn(vec2(x * .22 + 9., s * .045));
      // the same stones never line up twice: two turned copies of the scan, swapped over in blotches
      vec2 ua = vec2(x, s) / 2.3, ub = mat2(.8, .6, -.6, .8) * vec2(x, s) / 2.9 + .37; float sw = smoothstep(.42, .58, vn(vec2(x, s) * .9) * .7 + vn(vec2(x, s) * 3.) * .3);
      vec3 c = mix(texture2D(map, ua).rgb, texture2D(map, ub).rgb, sw), tn = mix(texture2D(normalMap, ua).rgb, texture2D(normalMap, ub).rgb, sw);
      float lumi = dot(c, vec3(.33)); c = mix(vec3(lumi), c, .55) * 2.15; rN = vec3((tn.xy * 2. - 1.) * 1.35, 1.); rR = tn.z * .92 + .06;
      c *= .80 + .40 * vn(vec2(x * .5, s * .13)); c *= mix(vec3(1.05, 1.02, .97), vec3(.84, .86, .90), n3); float grit = h21(floor(vec2(x, s) * 90.)); c *= .93 + .14 * grit;                    // sun bleached here, darker there
      // cracks: fine crazing where the road is tired, and a few long ones across it, some sealed with a shiny line of tar
      float tired = smoothstep(.60, .74, vn(vec2(x * .30 + 31., s * .085)) * .75 + n1 * .25), near = 1. - smoothstep(.02, .07, fwidth(x));
      if (tired > .01) { vec2 q = vec2(x, s) * 2.1 + vec2(n2, vn(vec2(s, x) * 2.3)) * .7, iq = floor(q), fq = fract(q); float f1 = 9., f2 = 9.; for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 o = vec2(float(i), float(j)), hq = vec2(h21(iq + o), h21(iq + o + 17.3)); float dq = length(o + hq - fq); if (dq < f1) { f2 = f1; f1 = dq; } else f2 = min(f2, dq); } float cr = smoothstep(.055, .012, f2 - f1) * tired; c *= 1. - cr * .62; rR = mix(rR, 1., cr * .5); }
      float row = floor(s / 13.), rk = h21(vec2(row, 7.)), at = (row + .2 + rk * .6) * 13. + (vn(vec2(x * .55, row)) - .5) * 1.3 + (vn(vec2(x * 2.6, row)) - .5) * .35 + (vn(vec2(x * 11., row)) - .5) * .09, dl = abs(s - at); float seal = step(.72, rk), has = step(.38, rk);
      c *= 1. - has * (1. - seal) * smoothstep(.022, .006, dl) * .6 * (.4 + .6 * near); float tar = has * seal * smoothstep(.034, .022, dl + n2 * .012); c = mix(c, vec3(.012), tar * .7); rR = mix(rR, .28, tar); rN.xy *= 1. - tar;
      // black rubber where tuk tuks brake for the bends
      float skid = smoothstep(.55, .75, vn(vec2(floor(s / 23.) * 3.7, 2.))) * bend; float ln = min(abs(ax - 1.25 - .25 * vn(vec2(s * .08, 3.))), abs(ax - 2.7 - .2 * vn(vec2(s * .09, 8.)))); c *= 1. - skid * smoothstep(.11, .05, ln) * .45 * smoothstep(.2, .6, vn(vec2(x * 14., s * .3)));
      // rectangles of newer tar where the road was dug up
      vec2 cell = vec2(floor(x / 2.7 + .5), floor(s / 11.)); float rq = h21(cell + 3.); vec2 pq = vec2(fract(x / 2.7 + .5), fract(s / 11.));
      float patchM = step(.80, rq) * smoothstep(.04, .06, pq.x) * smoothstep(.96, .94, pq.x) * smoothstep(.1 + rq * .2, .11 + rq * .2, pq.y + n2 * .01) * smoothstep(.9, .89, pq.y + n2 * .01);
      c = mix(c, c * .62 + .004, patchM * .8);
      float track = exp(-pow((ax - 1.05) / .42, 2.)) + exp(-pow((ax - 2.75) / .42, 2.)); c *= 1. - track * .13; rR -= track * .10;
      // paint, worn away by tyres and rain
      float wear = smoothstep(.22, .62, n1 * .55 + n2 * .55); float aa = max(fwidth(x), .012);
      float edge = smoothstep(.065 + aa, .065 - aa, abs(ax - (H - .34)));
      float dash = mix(smoothstep(.0, .02, fract(s / 9.) - .02) * smoothstep(.36, .34, fract(s / 9.)), 1., step(.45, bend));
      float mid = smoothstep(.06 + aa, .06 - aa, abs(x)) * dash;
      c = mix(c, vec3(.66, .66, .62), edge * wear * .85); c = mix(c, vec3(.78, .47, .06), mid * wear * .9); rR = mix(rR, .55, max(edge, mid) * wear * .7);
      // dirt and leaves creep in from the sides
      float e = H - ax + (n1 - .5) * 1.5 + (n2 - .5) * .5; float dirt = smoothstep(.75, -.25, e);
      vec2 gu = vec2(x, s); vec3 leaf = texture(gMap, vec3(gu * .36, 0.)).rgb, clay = texture(gMap, vec3(gu * .3, 2.)).rgb, slab = texture(gMap, vec3(gu * .3, 3.)).rgb, grass = texture(gMap, vec3(gu * .42, 1.)).rgb;
      vec3 side = mix(mix(clay, leaf, smoothstep(.3, .6, n3)), grass, smoothstep(.55, .8, n1) * .8 * smoothstep(-.6, -1.6, e)); side = mix(side, slab, town);
      vec3 sn = texture(gNor, vec3(gu * .3, town > .5 ? 3. : 2.)).rgb;
      c = mix(c, side, dirt); rN = mix(rN, vec3(sn.xy * 2. - 1., 1.), dirt); rR = mix(rR, .95, dirt);
      float dust = smoothstep(1.7, .2, e) * n2 * .55 * (1. - town * .7); c = mix(c, clay * .9, dust);
      // rain left in the low spots
      float wet = smoothstep(.60 - ${light.wet.toFixed(2)} * .16, .74, vn(vec2(x * .33 + 4., s * .11)) * .72 + n1 * .28) * ${light.wet.toFixed(2)} * (1. - dirt * .4);
      float pool = smoothstep(.45, .7, wet); c *= 1. - wet * .52; rR = mix(rR, .34, wet); rR = mix(rR, .045, pool); rN.xy *= 1. - pool * .97;
      float fade = 1. - smoothstep(-1.1, -2.1, H - ax + (n1 - .5) * 1.7 + (n2 - .5) * .9);
      diffuseColor = vec4(c, fade);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rR, .04, 1.);')
      .replace('#include <normal_fragment_maps>', 'vec3 wn = normalize(vWn); vec3 along = normalize(cross(wn, vec3(vTx.x, 0., vTx.y))), acr = cross(along, wn); normal = normalize((viewMatrix * vec4(normalize(wn + acr * rN.x * .8 + along * rN.y * .8), 0.)).xyz);')
      .replace('varying vec3 vWn;', 'varying vec3 vWn; varying vec2 vTx;');
    s.vertexShader = s.vertexShader.replace('attribute vec3 aRoad;', 'attribute vec3 aRoad; attribute vec2 aAcross; varying vec2 vTx;').replace('vR = aRoad;', 'vR = aRoad; vTx = aAcross;');
  };
  return m;
}

const STEP = 2, COLS = (half: number) => [-half - SHOULDER, -half - 1.1, -half, -half / 2, 0, half / 2, half, half + 1.1, half + SHOULDER];
let tops: Float32Array | null = null, topCols: number[] = [];
/** Height of the road you can see, `o` metres right of the middle at distance `s`. Null once past the shoulder. */
export function roadTop(s: number, o: number): number | null {
  const C = topCols, n = C.length; if (!tops || o < C[0] || o > C[n - 1]) return null;
  const f = Math.max(0, Math.min(tops.length / n - 1.001, s / STEP)), k = Math.floor(f), t = f - k; let i = 0; while (i < n - 2 && o > C[i + 1]) i++; const u = (o - C[i]) / (C[i + 1] - C[i]);
  const a = tops[k * n + i] * (1 - u) + tops[k * n + i + 1] * u, b = tops[(k + 1) * n + i] * (1 - u) + tops[(k + 1) * n + i + 1] * u; return a * (1 - t) + b * t;
}

/** Road plus shoulders; the outside edge drapes on to the real ground. Cut into lengths so hidden parts are skipped. */
export function buildRaceRoad(route: Route, ground: (x: number, z: number) => number, material: THREE.Material): THREE.Group {
  const out = new THREE.Group(), half = route.width / 2, step = STEP, per = 60;
  const cols = topCols = COLS(half);
  const n = Math.ceil(route.length / step) + 1, p = new THREE.Vector3(), r = new THREE.Vector3(); tops = new Float32Array(n * cols.length);
  for (let k0 = 0; k0 < n - 1; k0 += per) {
    const k1 = Math.min(n - 1, k0 + per), pos: number[] = [], road: number[] = [], acr: number[] = [], idx: number[] = [];
    for (let k = k0; k <= k1; k++) {
      const s = Math.min(k * step, route.length); route.pointAt(s, p); route.rightAt(s, r);
      const a = route.tangentAt(s - 12), b = route.tangentAt(s + 12), bend = Math.min(1, Math.abs(Math.atan2(a.x * b.z - a.z * b.x, a.x * b.x + a.z * b.z)) * 2.2);
      cols.forEach((o, i) => {
        const x = p.x + r.x * o, z = p.z + r.z * o, over = Math.abs(o) - half;
        const crown = 0.06 - 0.05 * (o / half) ** 2 * (over <= 0 ? 1 : 0); let y = p.y + 0.05 + crown;
        if (over > 0) { const g = ground(x, z) + 0.05, t = over / SHOULDER; y = Math.max(g, (p.y + 0.06) * (1 - t) + g * t); }
        tops![k * cols.length + i] = y; pos.push(x, y, z); road.push(o, s, bend); acr.push(r.x, r.z);
        if (k < k1 && i < cols.length - 1) { const q = (k - k0) * cols.length + i, d = q + cols.length; idx.push(q, q + 1, d, q + 1, d + 1, d); }
      });
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aRoad', new THREE.Float32BufferAttribute(road, 3)); g.setAttribute('aAcross', new THREE.Float32BufferAttribute(acr, 2));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, material); m.name = 'road'; m.receiveShadow = true; out.add(m);
  }
  return out;
}

export function buildRoadRibbon(route: Route, width: number, lift = 0.06, step = 2, material?: THREE.Material): THREE.Mesh {
  const n = Math.ceil(route.length / step) + 1;
  const pos = new Float32Array(n * 2 * 3);
  const uv = new Float32Array(n * 2 * 2);
  const p = new THREE.Vector3(), r = new THREE.Vector3();
  for (let k = 0; k < n; k++) {
    const s = Math.min(k * step, route.length);
    route.pointAt(s, p); route.rightAt(s, r);
    for (let side = 0; side < 2; side++) {
      const o = (side === 0 ? -0.5 : 0.5) * width;
      const v = (k * 2 + side) * 3;
      pos[v] = p.x + r.x * o; pos[v + 1] = p.y + lift; pos[v + 2] = p.z + r.z * o;
      uv[(k * 2 + side) * 2] = side * width / 4; uv[(k * 2 + side) * 2 + 1] = s / 4;
    }
  }
  const idx: number[] = [];
  for (let k = 0; k < n - 1; k++) {
    const a = k * 2, b = a + 1, c = a + 2, d = a + 3;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, material ?? new THREE.MeshLambertMaterial({ color: 0x555555 })); m.name = 'road';
  m.receiveShadow = true;
  return m;
}

/** Side roads draped over the terrain (one merged mesh per surface). */
export function buildSideRoads(roads: { kind: string; pts: [number, number][] }[], height: (x: number, z: number) => number,
  widthOf: (k: string) => number, paved: THREE.Material, dirt: THREE.Material): THREE.Group {
  const out = new THREE.Group();
  const bins: Record<'paved' | 'dirt', { pos: number[]; uv: number[]; idx: number[] }> = { paved: { pos: [], uv: [], idx: [] }, dirt: { pos: [], uv: [], idx: [] } };
  for (const r of roads) {
    const w = widthOf(r.kind);
    if (w < 2.5) continue;
    const bin = r.kind === 'track' ? bins.dirt : bins.paved;
    // densify
    const pts: [number, number][] = [];
    for (let i = 0; i < r.pts.length - 1; i++) {
      const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 3));
      for (let k = 0; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
    }
    pts.push(r.pts[r.pts.length - 1]);
    let along = 0;
    const base = bin.pos.length / 3;
    for (let i = 0; i < pts.length; i++) {
      const [x, z] = pts[i];
      const [px, pz] = pts[Math.max(0, i - 1)], [nx, nz] = pts[Math.min(pts.length - 1, i + 1)];
      let dx = nx - px, dz = nz - pz; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
      if (i) along += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
      for (const side of [-0.5, 0.5]) {
        const vx = x - dz * side * w, vz = z + dx * side * w;
        const y = height(vx, vz);
        bin.pos.push(vx, (Number.isNaN(y) ? 0 : y) + 0.04, vz);
        bin.uv.push((side + 0.5) * w / 4.6, along / 4.6);
      }
      if (i) { const a = base + (i - 1) * 2; bin.idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
  }
  for (const [k, b] of Object.entries(bins)) {
    if (!b.pos.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
    g.setIndex(b.idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, k === 'dirt' ? dirt : paved); m.name = 'sideroad';
    m.receiveShadow = true;
    out.add(m);
  }
  return out;
}
