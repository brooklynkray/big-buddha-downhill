// Light, air and sky. Each time of day has a photographed sky (CC0), a sun that matches it, and haze that glows towards the sun.
import * as THREE from 'three';
import { detail } from '../core/detail';
import { art, type TimeOfDay } from './art';

export interface Light { name: string; sun: THREE.Vector3; sunColour: number; sunPower: number; sunU: number; fog: [number, number, number]; glow: [number, number, number]; haze: number; ambSky: [number, number, number]; ambGround: [number, number, number]; env: number; wet: number; exposure: number; lift: [number, number, number]; gain: [number, number, number]; sat: number }
const dir = (az: number, el: number) => { const a = az * Math.PI / 180, e = el * Math.PI / 180; return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); }; // compass bearing, height
export const LIGHTS: Record<TimeOfDay, Light> = {
  golden: { name: 'Golden morning', sun: dir(118, 27), sunColour: 0xffc98a, sunPower: 5.4, sunU: 0.5999, fog: [0.50, 0.55, 0.56], glow: [1.05, 0.66, 0.30], haze: 0.00042, ambSky: [0.50, 0.62, 0.74], ambGround: [0.24, 0.22, 0.13], env: 1.25, wet: 0.55, exposure: 1.10, lift: [0.0, 0.004, 0.010], gain: [1.05, 1.0, 0.94], sat: 1.12 },
  day: { name: 'Blue sky midday', sun: dir(205, 56), sunColour: 0xfff0d8, sunPower: 5.2, sunU: 0.595, fog: [0.50, 0.60, 0.74], glow: [0.35, 0.30, 0.22], haze: 0.00022, ambSky: [0.56, 0.68, 0.90], ambGround: [0.26, 0.26, 0.16], env: 1.15, wet: 0.1, exposure: 0.95, lift: [0, 0.002, 0.006], gain: [1.02, 1.0, 0.98], sat: 1.14 },
  sunset: { name: 'Sunset', sun: dir(268, 15), sunColour: 0xff9a5c, sunPower: 4.8, sunU: 0.6055, fog: [0.44, 0.40, 0.50], glow: [1.0, 0.42, 0.24], haze: 0.00045, ambSky: [0.50, 0.50, 0.70], ambGround: [0.22, 0.17, 0.15], env: 1.25, wet: 0.45, exposure: 1.2, lift: [0.008, 0.002, 0.014], gain: [1.05, 0.97, 0.98], sat: 1.12 },
};
/** Phones and tablets: same picture, but careful with graphics memory. */
export const TOUCH = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0;
export let light: Light = LIGHTS.golden;
export const TIME = { value: 0 };   // seconds, shared by everything that sways or ripples

const v3 = (a: readonly number[]) => `vec3(${a.map((x) => x.toFixed(5)).join(',')})`;

/** Set the light before any material is compiled: the haze is written into three's own fog code, so every material gets it. */
export function chooseLight(t: TimeOfDay) {
  light = LIGHTS[t];
  THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogPos;\n#endif';
  THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFogPos = (vec4(mvPosition.xyz, 0.) * viewMatrix).xyz;\n#endif';
  THREE.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG
    uniform vec3 fogColor; varying vec3 vFogPos; uniform float fogNear; uniform float fogFar;
    vec3 airlight(vec3 c, vec3 rel) {
      float d = length(rel); vec3 fd = rel / max(d, 1e-3); float k = rel.y / 190.;
      float path = d * ${light.haze.toFixed(6)} * exp(-cameraPosition.y / 190.) * (abs(k) < 1e-3 ? 1. : (1. - exp(-k)) / k) + max(0., d - 20.) * ${(light.haze * 0.35).toFixed(6)};
      float s = max(dot(fd, ${v3(light.sun.toArray())}), 0.);
      vec3 air = fogColor + ${v3(light.glow)} * (pow(s, 10.) * .75 + s * s * .22);
      return mix(c, air, 1. - exp(-path));
    }
  #endif`;
  THREE.ShaderChunk.fog_fragment = '#ifdef USE_FOG\n gl_FragColor.rgb = airlight(gl_FragColor.rgb, vFogPos);\n#endif';
}

/** Turn the environment picture so that its sun stands where ours does. */
function rollEnv(t: THREE.DataTexture, turn: number) {
  const { width: w, height: h } = t.image, d = t.image.data as unknown as Uint16Array, o = d.slice(), n = 4, k = Math.round(((turn % 1) + 1) % 1 * w);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = (y * w + x) * n, b = (y * w + ((x - k + w) % w)) * n; for (let c = 0; c < n; c++) d[a + c] = o[b + c]; }
  t.needsUpdate = true;
}

export function buildSky(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  const uSun = Math.atan2(light.sun.z, light.sun.x) / (Math.PI * 2) + 0.5, turn = uSun - light.sunU;
  rollEnv(art.env as THREE.DataTexture, turn);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(art.env).texture; pm.dispose();
  scene.environmentIntensity = light.env;
  scene.fog = new THREE.Fog(new THREE.Color().setRGB(...light.fog), 1, 20000);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { map: { value: art.sky } },
    vertexShader: 'varying vec3 vd; void main(){ vd = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position.z = gl_Position.w * .99999; }',
    fragmentShader: `uniform sampler2D map; varying vec3 vd;
      void main(){ vec3 d = normalize(vd); float el = asin(clamp(d.y, -1., 1.)) / 3.14159265;
        float u = atan(d.z, d.x) / 6.2831853 + .5 - ${turn.toFixed(6)}, v = 1. - (.5 - max(el, .004)) / .54;
        vec3 e = pow(textureLod(map, vec2(fract(u), v), 0.).rgb, vec3(2.2)); vec3 c = e / max(1. - e, .06);
        float s = max(dot(d, ${v3(light.sun.toArray())}), 0.);
        vec3 air = ${v3(light.fog)} + ${v3(light.glow)} * (pow(s, 10.) * .75 + s * s * .22);
        c = mix(c, air, exp(-max(el, 0.) * 26.) * .92);                                   // the horizon melts into the haze
        c += ${v3(new THREE.Color(light.sunColour).toArray())} * (smoothstep(.99985, .99995, s) * 60. + pow(s, 700.) * 2.5 + pow(s, 60.) * .35);
        gl_FragColor = vec4(c, 1.); }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), mat); dome.frustumCulled = false; dome.renderOrder = -1;
  scene.add(dome);
}

export function buildLights(scene: THREE.Scene) {
  const sun = new THREE.DirectionalLight(light.sunColour, light.sunPower);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(detail.shadow);
  const sc = sun.shadow.camera as THREE.OrthographicCamera, R = detail.shadowR;
  sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 10; sc.far = 700;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.05; sun.shadow.radius = 2.2;
  scene.add(sun, sun.target);
  return { sun };
}

const q = new THREE.Quaternion(), local = new THREE.Vector3();
/** Keep the shadow box just ahead of the rider, moving in whole shadow pixels so the edges never crawl. */
export function aimSun(sun: THREE.DirectionalLight, focus: THREE.Vector3) {
  const px = (detail.shadowR * 2) / sun.shadow.mapSize.x; q.setFromRotationMatrix(new THREE.Matrix4().lookAt(light.sun, new THREE.Vector3(), THREE.Object3D.DEFAULT_UP));
  local.copy(focus).applyQuaternion(q.clone().invert()); local.x = Math.round(local.x / px) * px; local.y = Math.round(local.y / px) * px; local.applyQuaternion(q);
  sun.target.position.copy(local); sun.position.copy(local).addScaledVector(light.sun, 350); sun.target.updateMatrixWorld();
}
