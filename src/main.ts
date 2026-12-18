import * as THREE from 'three';
import { loadGameData, groundHeight } from './core/data';
import { Route } from './core/route';
import { buildTerrain } from './world/terrain';
import { buildRoadRibbon } from './world/road';
import { FlyCam } from './core/flycam';

const canvas = document.getElementById('game') as HTMLCanvasElement;
const hud = document.getElementById('hud')!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa9c4d8);
scene.fog = new THREE.Fog(0xa9c4d8, 300, 4500);
const camera = new THREE.PerspectiveCamera(65, 1, 0.5, 12000);
scene.add(new THREE.HemisphereLight(0xdfefff, 0x4a5a2a, 1.4));
const sun = new THREE.DirectionalLight(0xfff1d6, 2.2);
sun.position.set(-600, 900, 400);
scene.add(sun);

const data = await loadGameData();
const route = new Route(data.route);
const near = data.near.layer;
const green = new THREE.Color(0x3f6b2a), dark = new THREE.Color(0x2c4f1f), dirt = new THREE.Color(0x8a6a44), sand = new THREE.Color(0xd8c89a), sea = new THREE.Color(0x2f6f8a);
const colour = (_x: number, y: number, _z: number, slope: number, out: THREE.Color) => {
  if (y < 0.8) out.copy(sea);
  else if (y < 3) out.copy(sand);
  else out.copy(green).lerp(dark, Math.min(1, y / 300)).lerp(dirt, Math.min(1, Math.max(0, slope - 0.6)));
};
scene.add(buildTerrain(data.near, { color: colour }));
scene.add(buildTerrain(data.far, {
  color: colour,
  hole: { x0: near.x0 + 40, z0: near.z0 + 40, x1: near.x0 + (near.nx - 1) * near.cell - 40, z1: near.z0 + (near.nz - 1) * near.cell - 40, drop: 25 },
}));
scene.add(buildRoadRibbon(route, route.width));
const water = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), new THREE.MeshLambertMaterial({ color: 0x2f6f8a }));
water.rotation.x = -Math.PI / 2; water.position.y = 0.3;
scene.add(water);

const fly = new FlyCam(camera, canvas);
const params = new URLSearchParams(location.search);
const s0 = Number(params.get('s') ?? 0);
const p = route.pointAt(s0), t = route.tangentAt(s0);
camera.position.set(p.x - t.x * 40, p.y + 25, p.z - t.z * 40);
fly.lookAt(route.pointAt(Math.min(route.length, s0 + 80)));

let last = performance.now();
function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  fly.update(dt);
  const c = camera.position;
  const pr = route.project(c);
  hud.textContent = `x ${c.x.toFixed(0)}  z ${c.z.toFixed(0)}  y ${c.y.toFixed(0)}  ground ${groundHeight(data, c.x, c.z).toFixed(1)} m\nroute ${pr.s.toFixed(0)} / ${route.length.toFixed(0)} m  (${pr.dist.toFixed(0)} m off road)\nclick: mouse look · WASD move · Q/E down/up · Shift fast`;
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
(window as unknown as { __state: unknown }).__state = { ready: true, length: route.length };
