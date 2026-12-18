// Builds the static world from the game data. Grows with each milestone.
import * as THREE from 'three';
import { type GameData } from '../core/data';
import { Route } from '../core/route';
import { buildTerrain } from './terrain';
import { buildRoadRibbon } from './road';

export interface World { scene: THREE.Scene; route: Route; sun: THREE.DirectionalLight; update(dt: number, camera: THREE.Camera): void }

export function buildWorld(data: GameData): World {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xa9c4d8);
  scene.fog = new THREE.Fog(0xa9c4d8, 300, 4500);
  scene.add(new THREE.HemisphereLight(0xdfefff, 0x4a5a2a, 1.4));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.2);
  sun.position.set(-600, 900, 400);
  scene.add(sun);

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
  return { scene, route, sun, update() {} };
}
