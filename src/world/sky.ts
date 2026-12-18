// Tropical sky: deep blue zenith, milky humid horizon, sun glow, cumulus billboards.
import * as THREE from 'three';
import { cloud } from './textures';

export const HORIZON = new THREE.Color(0xdfe2dc); // hot, humid haze: the horizon goes pale and slightly warm
export const SUN_DIR = new THREE.Vector3(-0.45, 0.62, 0.64).normalize(); // late morning, sun from the south-west-ish

export function buildSky(scene: THREE.Scene): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(0x2b78cf) }, mid: { value: new THREE.Color(0x8fbbe4) }, bot: { value: HORIZON }, sun: { value: SUN_DIR } },
    vertexShader: `varying vec3 vd; void main(){ vd = normalize((modelMatrix*vec4(position,1.)).xyz - cameraPosition); gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); gl_Position.z = gl_Position.w; }`,
    fragmentShader: `uniform vec3 top, mid, bot, sun; varying vec3 vd;
      void main(){ float h = vd.y; vec3 c = h > 0.18 ? mix(mid, top, smoothstep(0.18, 0.75, h)) : mix(bot, mid, smoothstep(-0.02, 0.18, h));
        float s = max(dot(normalize(vd), sun), 0.); c += vec3(1.,.93,.75) * (pow(s, 900.) * 3. + pow(s, 12.) * .25);
        gl_FragColor = vec4(c, 1.); }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(10000, 32, 16), mat);
  dome.renderOrder = -1;
  g.add(dome);
  // cumulus ring
  const tex = cloud();
  let seed = 3;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 46; i++) {
    const a = rnd() * Math.PI * 2, d = 5000 + rnd() * 3500, h = 700 + rnd() * 900;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, fog: false, depthWrite: false, opacity: 0.85 + rnd() * 0.15 }));
    s.position.set(Math.cos(a) * d, h, Math.sin(a) * d);
    const w = 900 + rnd() * 1400; s.scale.set(w, w * 0.45, 1);
    g.add(s);
  }
  scene.add(g);
  return g;
}

export function buildLights(scene: THREE.Scene) {
  const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x5a6b34, 1.15);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe8c4, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera as THREE.OrthographicCamera;
  sc.left = -70; sc.right = 70; sc.top = 70; sc.bottom = -70; sc.near = 10; sc.far = 900;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6;
  scene.add(sun, sun.target);
  return { hemi, sun };
}
