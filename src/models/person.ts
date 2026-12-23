// The people of Phuket: sculpted figures with a proper walk (knees and elbows bend), painted per outfit.
import * as THREE from 'three';
import { coatMaterial, painted, type Paint } from './sculpt';

export interface Outfit { body: 'p_shorts' | 'p_hat' | 'p_pack' | 'p_trousers' | 'p_skirt' | 'p_long' | 'p_monk'; shirt: number; legs: number; skin: number; hair?: number; hat?: number; pack?: number; print?: number }
export function personGeometry(o: Outfit, lod: 0 | 1 = 0): THREE.BufferGeometry {
  const pal: Paint[] = [[o.shirt, 0.85], [o.legs, 0.85], [o.skin, 0.52], [o.hair ?? 0x15100c, 0.5], [0x2a2624, 0.7], [0x120d0b, o.hat !== undefined ? 0.1 : 0.35], [o.hat ?? 0xd8c69a, 0.9], [o.pack ?? 0x333333, 0.75]], alt = o.print === undefined ? null : new THREE.Color(o.print);
  return painted(`${o.body}.${lod}`, pal, alt ? (x, y, z, m, c) => { if (m === 0 && Math.sin(x * 46 + Math.sin(y * 31) * 2) + Math.sin(y * 43 + z * 29) > 0.75) c.copy(alt); } : undefined);
}
export const OUTFITS: Record<'tourist' | 'local' | 'monk', Outfit[]> = {
  tourist: [
    { body: 'p_hat', shirt: 0xe9e6df, legs: 0xb49b70, skin: 0xd9a583, hair: 0x7a5533, hat: 0xd9c490 }, { body: 'p_shorts', shirt: 0x4aa3c8, legs: 0x2c4468, skin: 0xdfb090, hair: 0xb08d4a },
    { body: 'p_skirt', shirt: 0xd9788a, legs: 0xeae4d8, skin: 0xd39c78, hair: 0x4a2f1c }, { body: 'p_long', shirt: 0xf0c23c, legs: 0x35583e, skin: 0xc98f69, hair: 0x20140e },
    { body: 'p_pack', shirt: 0xb64040, legs: 0x3a4250, skin: 0xe2b598, hair: 0x9a5a2a, hat: 0x26384f, pack: 0x2f8076 }, { body: 'p_pack', shirt: 0x6e7f5a, legs: 0x8a7a5c, skin: 0x8a5a3c, hair: 0x120c08, hat: 0xcfc3a4, pack: 0x8a3f2a },
    { body: 'p_shorts', shirt: 0x1f6f8b, legs: 0xd8cdb8, skin: 0xe0b092, hair: 0x5a3a20, print: 0xf2b441 }, { body: 'p_skirt', shirt: 0xf1ede4, legs: 0x2f7f86, skin: 0x7a4c32, hair: 0x100b08, print: 0xe07a5f },
  ],
  local: [
    { body: 'p_trousers', shirt: 0x2f7f76, legs: 0x26262a, skin: 0xa06c47 }, { body: 'p_trousers', shirt: 0xd98a4a, legs: 0x3a3a40, skin: 0x98623d }, { body: 'p_skirt', shirt: 0x6a4c86, legs: 0x23202a, skin: 0xad7751 },
    { body: 'p_shorts', shirt: 0xdedbd2, legs: 0x2c2f42, skin: 0x8f5d3a }, { body: 'p_hat', shirt: 0x7f9a72, legs: 0x54432f, skin: 0x9b6843, hat: 0xcbb27a }, { body: 'p_long', shirt: 0xc9485b, legs: 0x32406a, skin: 0xb27c55 }, { body: 'p_trousers', shirt: 0xe7e4da, legs: 0x1f2a44, skin: 0xa36f4a },
  ],
  monk: [{ body: 'p_monk', shirt: 0xd9761c, legs: 0xd9761c, skin: 0x9c6843 }],
};
/** aWalk: x = phase, y = stride (0 standing, over 1.5 running). */
export const PERSON_TIME = { value: 0 };
const WALK = `attribute vec2 aWalk; attribute vec4 aBi; attribute vec4 aBw; uniform float uTime;
  vec3 rx(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c); }
  vec3 joint(float b, vec3 p, float ph, float am, float w) {
    if (b < .5) return w > 0. ? p + vec3(0., 0., am > 1.6 ? (p.y - .9) * .16 : 0.) : p;
    bool leg = b < 4.5; float n = leg ? b - 1. : b - 5.; float sd = n < 1.5 ? 1. : -1.; bool low = mod(n, 2.) > .5;
    vec3 o1 = leg ? vec3(.088 * sd, .90, 0.) : vec3(.178 * sd, 1.375, -.01), o2 = leg ? vec3(.098 * sd, .49, .012) : vec3(.232 * sd, 1.105, -.025); float A, K, run = smoothstep(1.4, 2., am), a1 = min(am, 1.4);
    if (leg) { A = -(sin(ph) * sd * .46 * a1 + .06 * a1); K = a1 * (.10 + (.75 + .6 * run) * max(0., cos(ph) * sd)); } else { A = sin(ph) * sd * .42 * a1 + .05 * sin(uTime * .9 + aWalk.x) * (1. - min(1., am)); K = -(.16 + 1.25 * run + .16 * a1 * max(0., -sin(ph) * sd)); }
    if (low) p = rx(p - o2 * w, K) + o2 * w; p = rx(p - o1 * w, A) + o1 * w; return p; }
  vec3 body(vec3 p, float w) { float am = aWalk.y, ph = uTime * (4.6 + 2.4 * min(am, 2.4)) + aWalk.x; vec3 r = vec3(0.); for (int i = 0; i < 4; i++) { float k = aBw[i]; if (k > .004) r += k * joint(aBi[i], p, ph, am, w); } return r + w * vec3(sin(uTime * .7 + aWalk.x) * .006, abs(cos(ph)) * .032 * min(am, 1.6) - .02 * min(am, 1.), 0.); }`;
export const PERSON_MAT = coatMaterial({ key: 'person', head: WALK, uniforms: { uTime: PERSON_TIME }, normal: 'objectNormal = normalize(body(objectNormal, 0.));', vertex: 'transformed = body(transformed, 1.);', grime: 0.12 });
