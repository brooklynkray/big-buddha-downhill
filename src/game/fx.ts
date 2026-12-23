// Dust, tyre smoke, flying dirt, skid marks, drifting leaves and the boost flare.
import * as THREE from 'three';
import { light, TIME } from '../world/sky';
import type { Bike } from './bike';
const N = 420, SK = 260;
interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; gs: number; life: number; max: number; a: number; r: number; g: number; b: number; rot: number; vr: number; grav: number; hard: number }

export class Fx {
  readonly group = new THREE.Group(); private ps: P[] = []; private geo: THREE.InstancedBufferGeometry; private A = new Float32Array(N * 4); private B = new Float32Array(N * 4); private C = new Float32Array(N * 2);
  private skidPos = new Float32Array(SK * 6 * 3); private skidA = new Float32Array(SK * 6); private skidGeo = new THREE.BufferGeometry(); private skidI = 0; private last: (THREE.Vector3 | null)[] = [null, null]; private emit = 0;
  constructor(private height: (x: number, z: number) => number, leaves: boolean) {
    const g = this.geo = new THREE.InstancedBufferGeometry(); const q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    for (const [n, a, k] of [['aP', this.A, 4], ['aC', this.B, 4], ['aR', this.C, 2]] as const) { const at = new THREE.InstancedBufferAttribute(a, k); at.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, at); }
    const tone = new THREE.Color(light.sunColour).multiplyScalar(light.sunPower * 0.16).add(new THREE.Color(0.35, 0.38, 0.42));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tone: { value: tone } }, vertexShader: `attribute vec4 aP, aC; attribute vec2 aR; varying vec4 vC; varying vec2 vU; varying float vH;
      void main(){ vC = aC; vU = uv; vH = aR.y; float c = cos(aR.x), s = sin(aR.x); vec2 p = mat2(c, s, -s, c) * position.xy * aP.w; vec4 v = viewMatrix * vec4(aP.xyz, 1.); v.xy += p; gl_Position = projectionMatrix * v; }`,
      fragmentShader: `uniform vec3 tone; varying vec4 vC; varying vec2 vU; varying float vH; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
      void main(){ vec2 q = vU * 2. - 1.; float r = dot(q, q); float a = vH > .5 ? step(r, .7 + .3 * h(floor(vU * 3.) + vC.rg)) : smoothstep(1., .1, r + (n(vU * 5. + vC.rg * 40.) - .5) * .9) * (.55 + .45 * n(vU * 9.)); if (a < .02) discard; vec3 c = vC.rgb * (vH > 1.5 ? vec3(1.) : tone * (.8 + .35 * (1. - vU.y * .3))); gl_FragColor = vec4(c, a * vC.a); }` });
    const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 5; this.group.add(mesh);
    this.skidGeo.setAttribute('position', new THREE.BufferAttribute(this.skidPos, 3)); this.skidGeo.setAttribute('aA', new THREE.BufferAttribute(this.skidA, 1));
    const sk = new THREE.Mesh(this.skidGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, vertexShader: 'attribute float aA; varying float a; void main(){ a = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying float a; void main(){ gl_FragColor = vec4(.012, .011, .010, a); }' })); sk.frustumCulled = false; sk.renderOrder = 2; this.group.add(sk);
    if (leaves) this.group.add(this.drifting());
  }
  /** Leaves and motes floating down all round the camera. */
  private drifting() {
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(0.11, 0.055); g.index = q.index; g.setAttribute('position', q.attributes.position); const n = 170, a = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) a[i] = Math.random(); g.setAttribute('aS', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, uniforms: { t: TIME, tone: { value: new THREE.Color(light.sunColour).multiplyScalar(light.sunPower * 0.2) } }, vertexShader: `attribute vec4 aS; uniform float t; varying vec3 vC; varying float vF;
      void main(){ vec3 box = vec3(34., 14., 34.); vec3 p = aS.xyz * box; p.y -= t * (.5 + aS.w * .6); p.x += sin(t * .8 + aS.w * 40.) * 1.1 + t * .5; p.z += cos(t * .6 + aS.w * 30.) * .9; vec3 o = cameraPosition - box * vec3(.5, .35, .5); p = o + mod(p - o, box);
      float A = t * (2. + aS.w * 4.) + aS.x * 30., B = t * 1.7 + aS.y * 30.; bool mote = aS.w > .55; vec3 v = position * (mote ? .13 : 1.); v = vec3(v.x * cos(A) - v.y * sin(A) * .3, v.x * sin(A) * .7 + v.y * cos(B), v.y * sin(B) + v.x * sin(A)); vC = mote ? vec3(1.4, 1.2, .8) : mix(vec3(.30, .27, .05), vec3(.36, .16, .04), aS.x); vec4 e = viewMatrix * vec4(p + v, 1.); vF = smoothstep(17., 9., -e.z) * smoothstep(.5, 2.5, -e.z) * (mote ? .6 : 1.); gl_Position = projectionMatrix * e; }`, fragmentShader: 'uniform vec3 tone; varying vec3 vC; varying float vF; void main(){ gl_FragColor = vec4(vC * tone, vF); }' });
    const x = new THREE.Mesh(g, m); x.frustumCulled = false; return x;
  }
  add(p: Partial<P> & { x: number; y: number; z: number }) { if (this.ps.length >= N) this.ps.shift(); const o: P = { vx: 0, vy: 0, vz: 0, s: 0.3, gs: 1, life: 0, max: 0.8, a: 0.4, r: 0.5, g: 0.4, b: 0.3, rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 2, grav: 0, hard: 0, ...p }; o.max = p.max ?? 0.8; this.ps.push(o); }
  burst(p: THREE.Vector3, n: number, dirt: boolean, force = 1) {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (0.8 + Math.random() * 2) * force; this.add({ x: p.x, y: p.y + 0.12, z: p.z, vx: Math.cos(a) * v, vy: 0.3 + Math.random() * 0.8 * force, vz: Math.sin(a) * v, s: 0.35, gs: 1.7, max: 0.7 + Math.random() * 0.5, a: 0.3, ...(dirt ? { r: 0.36, g: 0.2, b: 0.1 } : { r: 0.42, g: 0.4, b: 0.37 }) }); }
  }
  chips(p: THREE.Vector3, vel: THREE.Vector3, n: number, col: [number, number, number]) { for (let i = 0; i < n; i++) this.add({ x: p.x + (Math.random() - 0.5) * 0.3, y: p.y + 0.1, z: p.z + (Math.random() - 0.5) * 0.3, vx: vel.x * 0.5 + (Math.random() - 0.5) * 4, vy: 1.5 + Math.random() * 3, vz: vel.z * 0.5 + (Math.random() - 0.5) * 4, s: 0.04 + Math.random() * 0.05, gs: 0, max: 0.7, a: 1, grav: 9.8, hard: 1, r: col[0], g: col[1], b: col[2], vr: 14 }); }
  sparkle(p: THREE.Vector3, col: [number, number, number], n = 12) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, u = Math.random() * 2 - 1, v = 2 + Math.random() * 2.5; this.add({ x: p.x, y: p.y, z: p.z, vx: Math.cos(a) * v, vy: u * v + 1.5, vz: Math.sin(a) * v, s: 0.03 + Math.random() * 0.03, gs: -0.03, max: 0.45, a: 1, grav: 5, hard: 2, r: col[0], g: col[1], b: col[2] }); } }
  /** What each bike throws up behind it. */
  ride(b: Bike, dt: number, near: boolean) {
    if (!near) return; const sp = b.speed, rx = b.pos.x - b.fwd.x * 0.6, rz = b.pos.z - b.fwd.z * 0.6, y = b.pos.y;
    if (b.onGround && b.offRoad > 0.12 && sp > 4 && Math.random() < dt * 50) { this.add({ x: rx, y: y + 0.15, z: rz, vx: b.vel.x * 0.25 + (Math.random() - 0.5), vy: 0.7, vz: b.vel.z * 0.25 + (Math.random() - 0.5), s: 0.35, gs: 1.8, max: 1, a: 0.16, r: 0.36, g: 0.24, b: 0.16 }); if (Math.random() < 0.4) this.chips(new THREE.Vector3(rx, y, rz), b.vel, 1, [0.12, 0.06, 0.03]); }
    if (b.onGround && b.drift && Math.random() < dt * 70) this.add({ x: rx, y: y + 0.12, z: rz, vx: b.vel.x * 0.2 + (Math.random() - 0.5), vy: 0.6, vz: b.vel.z * 0.2 + (Math.random() - 0.5), s: 0.3, gs: 2.2, max: 0.9, a: 0.26, r: 0.55, g: 0.54, b: 0.52 });
    if (b.boosting > 0.3 && Math.random() < dt * 60) this.add({ x: rx + (Math.random() - 0.5) * 0.3, y: y + 0.35 + Math.random() * 0.5, z: rz + (Math.random() - 0.5) * 0.3, vx: b.vel.x * 0.55, vy: 0.2, vz: b.vel.z * 0.55, s: 0.09, gs: -0.12, max: 0.35, a: 0.9, r: 3.2, g: 1.3, b: 0.25, hard: 2 });
  }
  /** Rubber on the road while the player slides. */
  skid(b: Bike) {
    [0.62, -0.62].forEach((o, k) => {
      if (!(b.onGround && b.drift && b.offRoad < 0.2)) { this.last[k] = null; return; }
      const p = new THREE.Vector3(b.pos.x + b.fwd.x * o, 0, b.pos.z + b.fwd.z * o); p.y = this.height(p.x, p.z) + 0.035; const l = this.last[k]; if (!l) { this.last[k] = p; return; } const d = p.clone().sub(l); if (d.length() < 0.35) return;
      const sx = (-d.z / d.length()) * 0.035, sz = (d.x / d.length()) * 0.035, i = this.skidI++ % SK, v = [l.x - sx, l.y, l.z - sz, l.x + sx, l.y, l.z + sz, p.x + sx, p.y, p.z + sz, l.x - sx, l.y, l.z - sz, p.x + sx, p.y, p.z + sz, p.x - sx, p.y, p.z - sz]; this.skidPos.set(v, i * 18); this.skidA.fill(0.55, i * 6, i * 6 + 6); this.last[k] = p; this.skidGeo.attributes.position.needsUpdate = this.skidGeo.attributes.aA.needsUpdate = true;
    });
  }
  update(dt: number) {
    let n = 0; const drag = Math.exp(-dt * 1.8); this.emit += dt;
    this.ps = this.ps.filter((p) => { p.life += dt; if (p.life >= p.max) return false; p.vy -= p.grav * dt; if (!p.grav) { p.vx *= drag; p.vz *= drag; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.s = Math.max(0.005, p.s + p.gs * dt); p.rot += p.vr * dt; return true; });
    for (const p of this.ps) { const u = p.life / p.max; this.A.set([p.x, p.y, p.z, p.s], n * 4); this.B.set([p.r, p.g, p.b, p.a * (p.hard ? 1 - u * u : (1 - u) * Math.min(1, u * 8))], n * 4); this.C.set([p.rot, p.hard], n * 2); n++; }
    this.geo.instanceCount = n; for (const k of ['aP', 'aC', 'aR']) this.geo.attributes[k].needsUpdate = true;
  }
}
