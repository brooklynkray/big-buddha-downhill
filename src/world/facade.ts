// Building fronts worked out in the shader: scanned plaster, recessed windows with grilles and curtains, and shops you can
// see into (a ray is traced into a little room behind the glass, so the shelves move properly as you ride past).
import * as THREE from 'three';
import { art } from './art';
import { NOISE } from './terrain';

/** uv.x: metres / 4 along the wall, growing to the right as you look at it. uv.y: storeys. Colour: wall paint. aId: a number per building. */
export function facadeMaterial(shop: boolean): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tP: { value: art.map.plaster }, tN: { value: art.nor.plaster }, tM: { value: art.map.metal } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aId; attribute vec2 uv2f; varying vec2 vF; flat varying float vId; varying vec3 vWp; varying vec3 vWn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvF = uv2f; vId = aId; vWp = (modelMatrix * vec4(position, 1.)).xyz; vWn = normalize(mat3(modelMatrix) * normal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D tP, tN, tM; varying vec2 vF; flat varying float vId; varying vec3 vWp; varying vec3 vWn; float gR; float gM; vec3 gE; vec2 gN; ${NOISE}
      float bx(vec2 p, vec2 c, vec2 h, float a){ vec2 d = abs(p - c) - h; return 1. - smoothstep(-a, a, max(d.x, d.y)); }
      vec3 goods(vec2 p, float id){ // shelves of mixed stock: boxes, tins and bottles in blocks of the same thing, with gaps
        float row = floor(p.y / .44), fy = fract(p.y / .44) * .44; if (fy < .035) return vec3(.60, .59, .56) * .8; float blk = floor(p.x / .52 + h21(vec2(row, id)) * 3.), r = h21(vec2(blk, row * 3.1) + id), r2 = h21(vec2(blk * 2.7, row + 5.) + id);
        float w = mix(.075, .24, r * r), cx = fract(p.x / w) - .5, bottle = step(.55, r2), hh = mix(.16, .36, r2); float top = (fy - .035) / hh; if (top > 1. || r > .93) return vec3(.10, .09, .08);
        float half_ = bottle > .5 ? mix(.42, .16, smoothstep(.55, .8, top)) : .46; if (abs(cx) > half_) return vec3(.09, .08, .07); vec3 c = .5 + .5 * cos(6.2831 * (r * 3.7 + id + vec3(0., .33, .62))); c = mix(c, vec3(.80, .74, .62), .45); float lab = step(.22, top) * step(top, .5); c = mix(c, vec3(.88, .85, .78), lab * .7); return c * c * (1. - .9 * cx * cx * (1. + bottle)); }
      vec3 room(vec2 p, vec3 d, float id, float deep, float lit){ // p: metres from the bay's bottom left corner, d: view ray in wall space
        vec3 o = vec3(p, 0.), i = 1. / d, sz = vec3(4., 3.1, deep), t = max((-o) * i, (sz - o) * i); t.z = (sz.z - o.z) * i.z; float q = min(t.x, min(t.y, t.z)); vec3 h = o + d * q; vec3 c;
        float kind = fract(id * 7.31); if (q == t.z) c = kind < .7 ? goods(h.xy + id, id) : mix(vec3(.62, .55, .44), vec3(.35, .2, .12), bx(h.xy, vec2(2., 1.5), vec2(.9, .55), .02)); else if (q == t.x) c = kind < .55 ? goods(h.zy + id, id + 2.) : vec3(.66, .62, .54) * (.8 + .2 * h.y / 3.);
        else if (d.y < 0.) { vec2 k = floor(h.xz * 2.5); c = mix(vec3(.62, .60, .55), vec3(.44, .40, .36), mod(k.x + k.y, 2.)); } else c = vec3(.72) + vec3(3.2, 3.3, 3.0) * bx(h.xz, vec2(2., deep * .45), vec2(.06, 1.), .02) * lit;
        float ao = smoothstep(0., .8, h.y) * .4 + .6; if (h.z > 1. && h.z < 1.7 && h.x > .5 && h.x < 2.6 && false) c *= .5; return c * ao * (.20 + .55 * lit) * mix(1., .55, h.z / deep); }`)
      .replace('#include <color_fragment>', `vec3 N = normalize(vWn), T = normalize(cross(vec3(0., 1., 0.), N)); vec3 V = normalize(vWp - cameraPosition); vec3 d = vec3(dot(V, T), V.y, max(.04, -dot(V, N)));
        float aa = max(fwidth(vF.x) * 4., .004), lod = smoothstep(.05, .35, aa); vec2 wuv = vec2(vF.x * 4., vWp.y) / 3.; vec3 pl = texture2D(tP, wuv).rgb; pl /= .72; gN = texture2D(tN, wuv).xy * 2. - 1.; gR = .9; gM = 0.; gE = vec3(0.);
        vec3 col = vColor.rgb * mix(vec3(1.), pl, .85); vec2 cell = vec2(floor(vF.x), floor(vF.y)); vec2 p = vec2(fract(vF.x) * 4., fract(vF.y) * 3.2); float id = h21(cell + vId * 17.3), idb = fract(vId * 3.7);
        // rain streaks under ledges, grime rising from the ground, faded sun patches
        float st = vn(vec2(vF.x * 9., vF.y * .45 + vId)) * vn(vec2(vF.x * 31., vF.y * .8)); col *= 1. - .55 * smoothstep(.28, .75, st) * (.35 + .65 * smoothstep(1.2, 3.2, p.y)); col = mix(col, col * vec3(.55, .5, .42), smoothstep(.7, 0., vF.y * 3.2) * .6); col *= .92 + .16 * vn(vWp.xz * .4 + vWp.y * .5);
        ${shop ? `
        float pil = 1. - bx(p, vec2(2., 1.45), vec2(1.80, 1.46), aa); float type = fract(id * 5.7); float open = step(.30, type), frame;
        if (type > .30) { float dp = 3.5; vec3 rm = room(p, d, id, dp, .75 + .25 * step(.5, fract(id * 11.))); frame = type > .55 ? 1. - min(1., max(max(bx(p, vec2(1.12, 1.35), vec2(.83, 1.28), aa), bx(p, vec2(2.90, 1.35), vec2(.83, 1.28), aa)), 0.)) : 0.; float gl = type > .55 ? 1. : 0.;
          vec3 inside = rm; vec3 metal = vec3(.52, .53, .54); vec3 c2 = mix(mix(vec3(0.), vec3(.012), gl), metal, frame); col = mix(c2, col, pil); gE = inside * (1. - pil) * (1. - frame) * mix(1., .72, gl); gR = mix(mix(1., .06, gl * (1. - frame)), .9, pil); gN *= pil; if (frame > .5 && pil < .5) { gR = .35; gM = .8; } }
        else { float r = p.y * 9.; float w = sin(r * 6.2831); vec3 sh = mix(vec3(.62, .63, .62), vec3(.42, .50, .56), step(.5, fract(id * 23.))) * (.82 + .18 * w * (1. - lod)); vec3 rust = texture2D(tM, wuv * .8).rgb; sh = mix(sh, rust * vec3(.9, .6, .45), smoothstep(.45, .8, vn(p * vec2(1.3, .7) + id * 30.)) * .55); col = mix(sh, col, pil); gR = mix(.45, .9, pil); gM = mix(.5, 0., pil); gN = mix(vec2(0., cos(r * 6.2831) * .5 * (1. - lod)), gN, pil); }
        ` : `
        // two windows to a bay, or one wide one; some with grilles, shutters or curtains, all set back into the wall
        float up = step(0., vF.y), wide = step(.5, idb); vec2 c0 = wide > .5 ? vec2(2., 1.75) : vec2(p.x < 2. ? 1.05 : 2.95, 1.75), hs = wide > .5 ? vec2(1.15, .72) : vec2(.52, .74); float blank = step(.86, id) + (1. - up);
        vec2 q = p + d.xy / d.z * .14; float hole = bx(p, c0, hs, aa) * (1. - min(1., blank)); float sur = bx(p, c0, hs + .11, aa) * (1. - min(1., blank)) * (1. - hole); col = mix(col, vec3(.86, .84, .80) * (.9 + .1 * pl), sur * .85);
        float led = bx(p, c0 - vec2(0., hs.y + .12), vec2(hs.x + .16, .05), aa) * (1. - min(1., blank)); col = mix(col, vec3(.72, .70, .66), led); col *= 1. - .45 * bx(p, c0 - vec2(0., hs.y + .30), vec2(hs.x + .1, .13), .1) * (1. - min(1., blank)); col = mix(col, vec3(.74, .72, .68) * pl, bx(p, vec2(2., 3.13), vec2(3., .07), aa) * up); col *= 1. - .35 * bx(p, vec2(2., 2.97), vec2(3., .09), .06) * up;
        if (hole > .01) { float gl = bx(q, c0, hs - .02, aa), rev = 1. - gl; vec2 e = (q - c0) / hs; float n = wide > .5 ? 3. : 2.; float mul = 1. - smoothstep(.035, .035 + aa, abs(fract(e.x * .5 * n + .5 * n + .5) - .5) / n * hs.x * 2.) ; float edge = 1. - bx(q, c0, hs - .07, aa); float fr = max(mul, edge) * (1. - lod * .5); vec3 frc = mix(vec3(.34, .24, .16), vec3(.78), step(.4, fract(idb * 9.)));
          float k = fract(id * 13.7); vec3 cur = mix(vec3(.62, .55, .42), .5 + .4 * cos(6.28 * (id * 5. + vec3(0., .3, .6))), .5) * (.75 + .25 * sin(q.x * 42.)); vec3 in_ = k < .45 ? cur * .16 * (step(.35, abs(e.x)) + .25) : vec3(.02, .024, .028); vec3 g = mix(vec3(.008), vec3(.75, .73, .7) * .6, rev); g = mix(g, frc * .8, fr * gl); float bars = k > .6 ? (1. - smoothstep(.010, .010 + aa, abs(fract(p.x * 7.) - .5) / 7.)) * (1. - lod) : 0.; g = mix(g, vec3(.72), bars * hole * .8);
          col = mix(col, g, hole); gE = in_ * gl * (1. - fr) * hole; gR = mix(gR, mix(.06, .6, max(max(fr, rev), bars)), hole); gM = 0.; gN *= 1. - hole; }
        `}
        diffuseColor.rgb = col;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gR;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gM;')
      .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(normalize(N + T * gN.x * .7 + vec3(0., 1., 0.) * gN.y * .7), 0.)).xyz);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += gE;');
  };
  m.customProgramCacheKey = () => `facade${shop}`; return m;
}
