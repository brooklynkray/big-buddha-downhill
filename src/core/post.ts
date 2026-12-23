// Finishing: the scene is drawn in high range, then given glow, sun shafts, speed blur, film tone and grain.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { light } from '../world/sky';
import { detail } from './detail';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const mk = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader, uniforms, depthTest: false, depthWrite: false });


export class Post {
  private levels = detail.glow;
  private rt: THREE.WebGLRenderTarget; private mips: THREE.WebGLRenderTarget[] = []; private shafts: THREE.WebGLRenderTarget;
  private quad = new FullScreenQuad(); private w = 0; private h = 0;
  private steps = Math.max(8, detail.shafts); private wide = detail.blur;
  speed = 0; hit = 0; focus = 0; fade = 0;

  private down = mk(`uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv;
    vec3 s(vec2 o){ vec3 c = min(texture2D(t, vUv + o * px).rgb, 12.); if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.85, 2.2, l) / (1. + l * .08); } return c; }
    void main(){ gl_FragColor = vec4(s(vec2(0.)) * .25 + (s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.,1.))) * .1875, 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
  private up = mk(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main(){ vec3 c = vec3(0.); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture2D(t, vUv + vec2(x, y) * px).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16., 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
  private ray = mk(`uniform sampler2D t; uniform vec2 sun; uniform float on; varying vec2 vUv;
    float n(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec2 d = (sun - vUv) / ${(this.steps * 1.08).toFixed(1)}; vec2 p = vUv + d * n(gl_FragCoord.xy); vec3 c = vec3(0.); float w = 1.; for (int i = 0; i < ${this.steps}; i++) { c += min(texture2D(t, p).rgb, 3.) * w; w *= ${Math.pow(0.94, 24 / this.steps).toFixed(4)}; p += d; } gl_FragColor = vec4(c / ${(14 * this.steps / 24).toFixed(2)} * on, 1.); }`, { t: { value: null }, sun: { value: new THREE.Vector2() }, on: { value: 0 } });
  private final = mk(`uniform sampler2D t, bloom, shafts, occ; uniform vec2 px; uniform float beams, time, speed, hit, fade, asp, exposure, sat, focus; uniform vec3 lift, gain, shaftCol; varying vec2 vUv;
    float n(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time) * 43758.5453); }
    vec3 film(vec3 x){ // ACES as fitted by Stephen Hill
      const mat3 a = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777), b = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
      x = a * (x * .74); x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); return clamp(b * x, 0., 1.); }
    void main(){
      vec2 c = vUv - vec2(.5, .46), e = c * vec2(asp, 1.); float r2 = dot(e, e);
      float amt = speed * smoothstep(.05, .75, r2) * .10; vec3 col = vec3(0.);
      if (amt > .0006) { float j = n(gl_FragCoord.xy); for (int i = 0; i < ${this.wide}; i++) col += min(texture2D(t, vUv - c * amt * (float(i) + j) / ${this.wide}.).rgb, 20.); col /= ${this.wide}.; }
      else { col = texture2D(t, vUv).rgb; ${detail.crisp ? `vec3 a = texture2D(t, vUv + vec2(px.x, 0.)).rgb, b = texture2D(t, vUv - vec2(px.x, 0.)).rgb, d = texture2D(t, vUv + vec2(0., px.y)).rgb, g = texture2D(t, vUv - vec2(0., px.y)).rgb; vec3 lo = min(col, min(min(a, b), min(d, g))), hi = max(col, max(max(a, b), max(d, g))); col = clamp(col + (col - (a + b + d + g) * .25) * ${detail.crisp.toFixed(2)}, lo, hi);` : ''} }
      ${detail.ao ? 'col *= mix(1., texture2D(occ, vUv).r, 1. - smoothstep(1.2, 4., max(col.r, max(col.g, col.b))));' : ''}
      if (hit > .01) { vec2 o = c * hit * .03; col.r = texture2D(t, vUv - o).r; col.b = texture2D(t, vUv + o).b; }
      col += texture2D(bloom, vUv).rgb * .20 + (beams > .5 ? texture2D(shafts, vUv).rgb * shaftCol : vec3(0.));
      col = film(col * exposure * gain) ; col = pow(col, vec3(1. / 2.2));
      col += lift * (1. - col); float l = dot(col, vec3(.2126, .7152, .0722)); col = mix(vec3(l), col, sat); col = mix(col, col * col * (3. - 2. * col), .22);
      col *= 1. - smoothstep(.25, 1.15, r2) * (.34 + focus * .3); col += (n(gl_FragCoord.xy + 7.) - .5) * .022;
      gl_FragColor = vec4(col * (1. - fade), 1.); }`, {
    beams: { value: 0 }, t: { value: null }, bloom: { value: null }, occ: { value: null }, shafts: { value: null }, px: { value: new THREE.Vector2() }, time: { value: 0 }, speed: { value: 0 }, hit: { value: 0 }, fade: { value: 0 }, focus: { value: 0 }, asp: { value: 1 },
    exposure: { value: light.exposure }, sat: { value: light.sat }, lift: { value: new THREE.Vector3(...light.lift) }, gain: { value: new THREE.Vector3(...light.gain) }, shaftCol: { value: new THREE.Color(light.sunColour).multiplyScalar(0.28) },
  });

  // the soft darkening where things meet: under bikes, at the foot of walls, inside bushes (Ultra only)
  private occ = mk(`uniform sampler2D z; uniform vec2 px, lens; uniform vec2 clip; varying vec2 vUv;
    float n(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
    float dz(vec2 u){ float d = texture2D(z, u).r * 2. - 1.; return 2. * clip.x * clip.y / (clip.y + clip.x - d * (clip.y - clip.x)); }
    vec3 at(vec2 u){ float d = dz(u); return vec3((u * 2. - 1.) * lens * d, -d); }
    void main(){ vec3 p = at(vUv); if (-p.z > 160.) { gl_FragColor = vec4(1., 200., 0., 1.); return; }
      vec3 r = at(vUv + vec2(px.x, 0.)) - p, l = p - at(vUv - vec2(px.x, 0.)), t = at(vUv + vec2(0., px.y)) - p, b = p - at(vUv - vec2(0., px.y));
      vec3 nn = cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b); nn /= max(length(nn), 1e-9); float R = .75, sum = 0., turn = n(gl_FragCoord.xy) * 6.2832; vec2 rad = min(vec2(.12), R / (-p.z) / lens * .5);
      for (int i = 0; i < 9; i++) { float k = (float(i) + .5) / 9., a = turn + float(i) * 2.39996; vec3 v = at(vUv + vec2(cos(a), sin(a)) * rad * sqrt(k)) - p; float d2 = dot(v, v); sum += max(0., dot(v, nn) - .012 * -p.z * .12 - .01) / (d2 + .02) * smoothstep(R * R * 2., 0., d2); }
      float o = clamp(1. - sum * .153, .25, 1.); gl_FragColor = vec4(mix(o, 1., smoothstep(90., 160., -p.z)), -p.z, 0., 1.); }`, { z: { value: null }, px: { value: new THREE.Vector2() }, lens: { value: new THREE.Vector2() }, clip: { value: new THREE.Vector2() } });
  private soft = mk(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main(){ vec2 c = texture2D(t, vUv).rg; float s = c.r * .01, w = .01; for (int x = -1; x <= 2; x++) for (int y = -1; y <= 2; y++) { vec2 v = texture2D(t, vUv + (vec2(x, y) - .5) * px).rg; float k = exp(-abs(v.g - c.g) * 8. / (1. + c.g * .15)); s += v.r * k; w += k; } gl_FragColor = vec4(s / w, c.g, 0., 1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
  private ao: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget] | null = null;
  constructor(private r: THREE.WebGLRenderer) {
    const samples = detail.samples;
    const o = { type: THREE.HalfFloatType, depthBuffer: false };
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples });
    if (detail.ao) { const d = this.rt.depthTexture = new THREE.DepthTexture(4, 4); d.type = THREE.UnsignedIntType; this.ao = [new THREE.WebGLRenderTarget(4, 4, o), new THREE.WebGLRenderTarget(4, 4, o)]; }
    for (let i = 0; i < this.levels; i++) this.mips.push(new THREE.WebGLRenderTarget(4, 4, o));
    this.shafts = new THREE.WebGLRenderTarget(4, 4, o);
  }
  private size(w: number, h: number) {
    if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.rt.setSize(w, h);
    this.mips.forEach((m, i) => m.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); this.shafts.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2)); this.ao?.forEach((a) => a.setSize(w >> 1, h >> 1));
  }
  private pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) { this.quad.material = m; this.r.setRenderTarget(to); this.quad.render(this.r); }

  render(scene: THREE.Scene, cam: THREE.PerspectiveCamera, time: number) {
    const s = this.r.getDrawingBufferSize(new THREE.Vector2()); this.size(s.x, s.y);
    this.r.setRenderTarget(this.rt); this.r.render(scene, cam);
    const calls = this.r.info.render.calls, tris = this.r.info.render.triangles; this.info = { calls, tris };
    if (this.ao) {
      const u = this.occ.uniforms, [a, b] = this.ao, k = Math.tan((cam.fov * Math.PI) / 360); u.z.value = this.rt.depthTexture; u.px.value.set(1 / a.width, 1 / a.height); u.lens.value.set(k * cam.aspect, k); u.clip.value.set(cam.near, cam.far); this.pass(this.occ, a);
      this.soft.uniforms.t.value = a.texture; this.soft.uniforms.px.value.copy(u.px.value); this.pass(this.soft, b);
    }
    let src = this.rt;
    this.mips.forEach((m, i) => { const u = this.down.uniforms; u.t.value = src.texture; u.px.value.set(1 / src.width, 1 / src.height); u.first.value = i ? 0 : 1; this.pass(this.down, m); src = m; });
    // shafts first, from the sharp small glow picture, then blur the glow back up
    const sun = light.sun.clone().multiplyScalar(1000).add(cam.position).project(cam), fwd = new THREE.Vector3(); cam.getWorldDirection(fwd);
    const facing = fwd.dot(light.sun);
    const ru = this.ray.uniforms; ru.t.value = this.mips[1].texture; ru.sun.value.set(sun.x * 0.5 + 0.5, sun.y * 0.5 + 0.5); ru.on.value = THREE.MathUtils.smoothstep(facing, 0.25, 0.75);
    if (detail.shafts && ru.on.value > 0) this.pass(this.ray, this.shafts);
    const auto = this.r.autoClear; this.r.autoClear = false; this.up.blending = THREE.AdditiveBlending; this.up.transparent = true;
    for (let i = this.levels - 1; i > 0; i--) { this.up.uniforms.t.value = this.mips[i].texture; this.up.uniforms.px.value.set(1 / this.mips[i].width, 1 / this.mips[i].height); this.pass(this.up, this.mips[i - 1]); }
    this.r.autoClear = auto;
    const f = this.final.uniforms; f.t.value = this.rt.texture; f.bloom.value = this.mips[0].texture; f.shafts.value = this.shafts.texture; f.beams.value = detail.shafts && ru.on.value > 0 ? 1 : 0; if (this.ao) f.occ.value = this.ao[1].texture; f.px.value.set(1 / s.x, 1 / s.y); f.time.value = time % 10; f.asp.value = s.x / s.y;
    f.speed.value = this.speed; f.hit.value = this.hit; f.fade.value = this.fade; f.focus.value = this.focus;
    this.pass(this.final, null);
  }
  info = { calls: 0, tris: 0 };
}
