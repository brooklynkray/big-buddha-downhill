// Turntable for checking models in the game's own light: ?m=rider&t=golden
import * as THREE from 'three';
import { loadArt, type TimeOfDay } from '../../src/world/art';
import { chooseLight, buildSky, buildLights, aimSun, light } from '../../src/world/sky';
import { Post } from '../../src/core/post';
import { loadSculpt, model, paintMaterial } from '../../src/models/sculpt';
import { buildRider } from '../../src/models/rider';
const q = new URLSearchParams(location.search), t = (q.get('t') ?? 'golden') as TimeOfDay, name = q.get('m') ?? 'rider'; const cv = document.getElementById('c') as HTMLCanvasElement;
const r = new THREE.WebGLRenderer({ canvas: cv, preserveDrawingBuffer: true }); r.setSize(1800, 1200); r.shadowMap.enabled = true; chooseLight(t); await Promise.all([loadArt(t, () => {}), loadSculpt('/art/')]);
const sc = new THREE.Scene(); buildSky(sc, r); const { sun } = buildLights(sc, true); aimSun(sun, new THREE.Vector3()); sun.shadow.camera.left = sun.shadow.camera.bottom = -4; sun.shadow.camera.right = sun.shadow.camera.top = 4; sun.shadow.camera.updateProjectionMatrix();
const fl = new THREE.Mesh(new THREE.CircleGeometry(30, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x55534e, roughness: 0.9 })); fl.receiveShadow = true; sc.add(fl);
const y0 = Math.atan2(light.sun.x, light.sun.z) - 0.7, views: [number, number, number, Partial<Record<string, number>>][] = [[0.55, 2.6, 1.2, {}], [Math.PI / 2, 2.6, 0.9, {}], [Math.PI + 0.25, 2.8, 1.7, {}], [0.15, 1.9, 1.5, { crouch: 0.8, steer: 0.25, lean: -0.3 }], [Math.PI / 2, 2.8, 1.0, { tuck: 1, pedal: 1.2 }], [Math.PI / 2 + 0.6, 3.2, 1.2, { trick: 1, trickKind: 3, air: 1 }]];
const post = new Post(r, 4), cam = new THREE.PerspectiveCamera(42, 1, 0.05, 1000); cam.aspect = 1; const out = document.createElement('canvas'); out.width = 1800; out.height = 1200; const cx = out.getContext('2d')!;
let o: THREE.Object3D, rm: ReturnType<typeof buildRider> | null = null; const size = Number(q.get('size') ?? 1);
if (name === 'rider') { rm = buildRider({ jersey: 0xffc400, pants: 0x1c1f26, helmet: 0xf4f4f2, frame: 0x1677ff, accent: 0xff3d2e, name: 'Brooklyn', number: 22 }, { near: q.get('lod') !== '1', ponytail: q.has('pony') }); if (q.get('lod') === '1') rm.setLod(false); o = rm.root; }
else { const pal = (window as unknown as { PAL: never }).PAL ?? [[0xb8b0a4, 0.6], [0x9a3b2f, 0.4], [0x222222, 0.6], [0xe8e2d4, 0.6], [0x3a6ea5, 0.3], [0xcc9966, 0.6], [0x555555, 0.5], [0xffffff, 0.4], [0xff8800, 0.4], [0x88aa44, 0.6], [0xaa66aa, 0.6], [0x66aaaa, 0.6]]; o = new THREE.Mesh(model(name), paintMaterial(pal as never)); (o as THREE.Mesh).castShadow = o.receiveShadow = true; }
o.rotation.y = 0; const holder = new THREE.Group(); holder.rotation.y = y0; holder.add(o); sc.add(holder); r.setSize(600, 600); r.setPixelRatio(1);
views.forEach(([a, d, h, p], i) => { if (rm) { Object.assign(rm.pose, { crouch: 0, steer: 0, lean: 0, tuck: 0, pedal: 0, trick: 0, trickKind: 0, air: 0 }, p); rm.apply(); } const g = y0 + a; cam.position.set(Math.sin(g) * d * size, h * size, Math.cos(g) * d * size); cam.lookAt(0, 0.92 * size, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); post.render(sc, cam, 1); cx.drawImage(cv, (i % 3) * 600, Math.floor(i / 3) * 600); });
Object.assign(window, { __files: { [`${name}.png`]: out.toDataURL() }, __done: post.info });
