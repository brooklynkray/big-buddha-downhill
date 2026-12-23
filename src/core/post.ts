// Finishing: the scene is drawn in high range, then given glow, sun shafts, speed blur, film tone and grain.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { light } from '../world/sky';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const mk = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false });
const LEVELS = 5;

export class Post {
  private rt: THREE.WebGLRenderTarget; private mips: THREE.WebGLRenderTarget[] = []; private shafts: THREE.WebGLRenderTarget;
  private quad = new FullScreenQuad(); private w = 0; private h = 0;
  speed = 0; hit = 0; focus = 0; fade = 0;

  private down = mk(`uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv;
    vec3 s(vec2 o){ vec3 c = min(texture2D(t, vUv + o * px).rgb, 12.); if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.85, 2.2, l) / (1. + l * .08); } return c; }
    void main(){ gl_FragColor = vec4(s(vec2(0.)) * .25 + (s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.,1.))) * .1875, 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
  private up = mk(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main(){ vec3 c = vec3(0.); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture2D(t, vUv + vec2(x, y) * px).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16., 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
  private ray = mk(`uniform sampler2D t; uniform vec2 sun; uniform float on; varying vec2 vUv;
    float n(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec2 d = (sun - vUv) / 26.; vec2 p = vUv + d * n(gl_FragCoord.xy); vec3 c = vec3(0.); float w = 1.; for (int i = 0; i < 24; i++) { c += min(texture2D(t, p).rgb, 3.) * w; w *= .94; p += d; } gl_FragColor = vec4(c / 14. * on, 1.); }`, { t: { value: null }, sun: { value: new THREE.Vector2() }, on: { value: 0 } });
  private final = mk(`uniform sampler2D t, bloom, shafts; uniform vec2 px; uniform float time, speed, hit, fade, asp, exposure, sat, focus; uniform vec3 lift, gain, shaftCol; varying vec2 vUv;
    float n(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time) * 43758.5453); }
    vec3 film(vec3 x){ // ACES as fitted by Stephen Hill
      const mat3 a = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777), b = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
      x = a * (x * .74); x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); return clamp(b * x, 0., 1.); }
    void main(){
      vec2 c = vUv - vec2(.5, .46), e = c * vec2(asp, 1.); float r2 = dot(e, e);
      float amt = speed * smoothstep(.05, .75, r2) * .10; vec3 col = vec3(0.);
      if (amt > .0006) { float j = n(gl_FragCoord.xy); for (int i = 0; i < 8; i++) col += min(texture2D(t, vUv - c * amt * (float(i) + j) / 8.).rgb, 20.); col /= 8.; }
      else { col = texture2D(t, vUv).rgb; }
      if (hit > .01) { vec2 o = c * hit * .03; col.r = texture2D(t, vUv - o).r; col.b = texture2D(t, vUv + o).b; }
      col += texture2D(bloom, vUv).rgb * .20 + texture2D(shafts, vUv).rgb * shaftCol;
      col = film(col * exposure * gain) ; col = pow(col, vec3(1. / 2.2));
      col += lift * (1. - col); float l = dot(col, vec3(.2126, .7152, .0722)); col = mix(vec3(l), col, sat); col = mix(col, col * col * (3. - 2. * col), .22);
      col *= 1. - smoothstep(.25, 1.15, r2) * (.34 + focus * .3); col += (n(gl_FragCoord.xy + 7.) - .5) * .022;
      gl_FragColor = vec4(col * (1. - fade), 1.); }`, {
    t: { value: null }, bloom: { value: null }, shafts: { value: null }, px: { value: new THREE.Vector2() }, time: { value: 0 }, speed: { value: 0 }, hit: { value: 0 }, fade: { value: 0 }, focus: { value: 0 }, asp: { value: 1 },
    exposure: { value: light.exposure }, sat: { value: light.sat }, lift: { value: new THREE.Vector3(...light.lift) }, gain: { value: new THREE.Vector3(...light.gain) }, shaftCol: { value: new THREE.Color(light.sunColour).multiplyScalar(0.28) },
  });

  constructor(private r: THREE.WebGLRenderer, samples: number) {
    const o = { type: THREE.HalfFloatType, depthBuffer: false };
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples });
    for (let i = 0; i < LEVELS; i++) this.mips.push(new THREE.WebGLRenderTarget(4, 4, o));
    this.shafts = new THREE.WebGLRenderTarget(4, 4, o);
  }
  private size(w: number, h: number) {
    if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.rt.setSize(w, h);
    this.mips.forEach((m, i) => m.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); this.shafts.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
  }
  private pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) { this.quad.material = m; this.r.setRenderTarget(to); this.quad.render(this.r); }

  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera, time: number) {
    const s = this.r.getDrawingBufferSize(new THREE.Vector2()); this.size(s.x, s.y);
    this.r.setRenderTarget(this.rt); this.r.render(scene, cam);
    const calls = this.r.info.render.calls, tris = this.r.info.render.triangles; this.info = { calls, tris };
    let src = this.rt;
    this.mips.forEach((m, i) => { const u = this.down.uniforms; u.t.value = src.texture; u.px.value.set(1 / src.width, 1 / src.height); u.first.value = i ? 0 : 1; this.pass(this.down, m); src = m; });
    // shafts first, from the sharp small glow picture, then blur the glow back up
    const sun = light.sun.clone().multiplyScalar(1000).add(cam.position).project(cam), fwd = new THREE.Vector3(); cam.getWorldDirection(fwd);
    const facing = fwd.dot(light.sun);
    const ru = this.ray.uniforms; ru.t.value = this.mips[1].texture; ru.sun.value.set(sun.x * 0.5 + 0.5, sun.y * 0.5 + 0.5); ru.on.value = THREE.MathUtils.smoothstep(facing, 0.25, 0.75);
    this.pass(this.ray, this.shafts);
    const auto = this.r.autoClear; this.r.autoClear = false; this.up.blending = THREE.AdditiveBlending; this.up.transparent = true;
    for (let i = LEVELS - 1; i > 0; i--) { this.up.uniforms.t.value = this.mips[i].texture; this.up.uniforms.px.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); this.pass(this.up, this.mips[i - 1]); }
    this.r.autoClear = auto;
    const f = this.final.uniforms; f.t.value = this.rt.texture; f.bloom.value = this.mips[0].texture; f.shafts.value = this.shafts.texture; f.time.value = time % 10; f.asp.value = s.x / s.y;
    f.speed.value = this.speed; f.hit.value = this.hit; f.fade.value = this.fade; f.focus.value = this.focus;
    this.pass(this.final, null);
  }
  info = { calls: 0, tris: 0 };
}
