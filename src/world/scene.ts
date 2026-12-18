// Builds the static world from the game data.
import * as THREE from 'three';
import { type GameData, groundHeight } from '../core/data';
import { Route } from '../core/route';
import { buildTerrain } from './terrain';
import { buildRoadRibbon, buildSideRoads } from './road';
import { buildSky, buildLights, HORIZON } from './sky';
import { LanduseMap, LU, roadWidth } from './landuse';
import { asphalt, groundDetail } from './textures';
import { fbm } from './noise';
import { buildVegetation } from './vegetation';
import { buildBuildings, type BuildingInfo } from './buildings';
import { buildPois, poiBuildingSigns } from './pois';
import { buildProps, type PropsResult } from './props';
import { prepareTerrain, buildLandmarks, landmarkSkip, billboard, type Placed } from './landmarks';
import { findShortcuts, carveShortcuts, placeKickers, kickerMeshes, kickerHeight, type Shortcut, type Kicker } from '../game/track';

export interface World {
  scene: THREE.Scene; route: Route; sun: THREE.DirectionalLight; landuse: LanduseMap; buildings: BuildingInfo[]; props: PropsResult; landmarks: Placed[]; shortcuts: Shortcut[]; kickers: Kicker[]; places: { cat: string; name: string; s: number; pos: THREE.Vector3 }[]; placeFootprints: [number, number][][]; height(x: number, z: number): number;
  update(dt: number, camera: THREE.Camera, focus: THREE.Vector3): void;
}

const C = (h: number) => new THREE.Color(h);
const PAL = {
  jungle: C(0x3b6a29), jungleDark: C(0x274d1c), farm: C(0x557d34), grass: C(0x7d9a45), resid: C(0x8d8661),
  bare: C(0xb0663b), verge: C(0x9c7c50), concrete: C(0x8e8b82), water: C(0x3a7d8f), sand: C(0xd8c79b), rock: C(0x8a6d4f),
};

export function buildWorld(data: GameData, opts: { density?: number } = {}): World {
  const scene = new THREE.Scene();
  scene.background = HORIZON.clone();
  scene.fog = new THREE.Fog(HORIZON.clone(), 180, 4200);
  buildSky(scene);
  const { sun } = buildLights(scene);

  prepareTerrain(data);
  const route = new Route(data.route);
  const lu = new LanduseMap(data, route);
  const shortcuts = findShortcuts(data, route, lu);
  carveShortcuts(data, lu, shortcuts);
  console.log('shortcuts', shortcuts.map((c) => `${Math.round(c.a)}-${Math.round(c.b)} (${Math.round(c.route.length)} m)`).join(', '));
  const near = data.near.layer;
  const tmp = new THREE.Color();

  // town mask on a 20 m grid: which ground near the road is in Chalong (concrete forecourts, not lawns)
  const TM = 20, tmW = Math.ceil((near.nx * near.cell) / TM) + 1, tmH = Math.ceil((near.nz * near.cell) / TM) + 1;
  const townMask = new Uint8Array(tmW * tmH);
  for (let j = 0; j < tmH; j++) for (let i = 0; i < tmW; i++) {
    const x = near.x0 + i * TM, z = near.z0 + j * TM;
    if (lu.distToRoad(x, z) > 45) continue;
    if (route.project(new THREE.Vector3(x, 0, z)).s > 4330) townMask[j * tmW + i] = 1;
  }
  const inTown = (x: number, z: number) => townMask[Math.round((z - near.z0) / TM) * tmW + Math.round((x - near.x0) / TM)] === 1;
  const FORECOURT = C(0xb7b1a5), FORECOURT2 = C(0x9d978b);
  const colourNear = (x: number, y: number, z: number, slope: number, out: THREE.Color) => {
    const n = fbm(x / 40, z / 40);
    const code = lu.at(x, z);
    if (code !== LU.mainRoad && inTown(x, z) && lu.distToRoad(x, z) < 24 && code !== LU.water) {
      // poured-concrete forecourts and pavement in front of the shops, patched and stained
      out.copy(FORECOURT).lerp(FORECOURT2, fbm(x / 6, z / 6) * 0.8);
      if (lu.distToRoad(x, z) > 18) out.lerp(PAL.grass, (lu.distToRoad(x, z) - 18) / 6 * 0.6);
      return;
    }
    switch (code) {
      case LU.residential: out.copy(PAL.resid).lerp(PAL.grass, n * 0.6); break;
      case LU.farm: out.copy(PAL.farm).lerp(PAL.grass, n * 0.4); break;
      case LU.grass: out.copy(PAL.grass).lerp(PAL.farm, n * 0.5); break;
      case LU.water: out.copy(PAL.water); break;
      case LU.bare: out.copy(PAL.bare).lerp(PAL.verge, n * 0.5); break;
      case LU.verge: out.copy(PAL.verge).lerp(PAL.bare, n * 0.6).lerp(PAL.grass, fbm(x / 7, z / 7) * 0.5); break;
      case LU.mainRoad: case LU.sideRoad: case LU.parking: case LU.building: out.copy(PAL.concrete).lerp(PAL.verge, 0.4); break;
      default: out.copy(PAL.jungle).lerp(PAL.jungleDark, n);
    }
    if (y < 0.8) out.copy(PAL.water); else if (y < 2.5 && code === LU.jungle) out.lerp(PAL.sand, 0.6);
    if (slope > 0.7) out.lerp(tmp.copy(PAL.rock), Math.min(0.7, (slope - 0.7) * 1.5));
  };
  const colourFar = (x: number, y: number, z: number, slope: number, out: THREE.Color) => {
    const n = fbm(x / 120, z / 120);
    if (y < 0.8) out.copy(PAL.water);
    else if (y < 3) out.copy(PAL.sand);
    else if (y < 25) out.copy(PAL.resid).lerp(PAL.farm, n); // lowland: towns and plantations
    else out.copy(PAL.jungle).lerp(PAL.jungleDark, n);
    if (slope > 0.8) out.lerp(PAL.rock, 0.3);
  };
  const terrainMat = new THREE.MeshLambertMaterial({ vertexColors: true, map: groundDetail() });
  scene.add(buildTerrain(data.near, { color: colourNear, material: terrainMat }));
  scene.add(buildTerrain(data.far, {
    color: colourFar, material: new THREE.MeshLambertMaterial({ vertexColors: true }),
    hole: { x0: near.x0 + 40, z0: near.z0 + 40, x1: near.x0 + (near.nx - 1) * near.cell - 40, z1: near.z0 + (near.nz - 1) * near.cell - 40, drop: 25 },
  }));

  const roadMat = new THREE.MeshLambertMaterial({ map: asphalt() });
  roadMat.polygonOffset = true; roadMat.polygonOffsetFactor = -2;
  scene.add(buildRoadRibbon(route, route.width, 0.06, 2, roadMat));
  const sideMat = new THREE.MeshLambertMaterial({ map: asphalt(), color: 0xe8e4dc });
  sideMat.polygonOffset = true; sideMat.polygonOffsetFactor = -1;
  const dirtMat = new THREE.MeshLambertMaterial({ color: 0xa07850, map: groundDetail() });
  dirtMat.polygonOffset = true; dirtMat.polygonOffsetFactor = -1;
  scene.add(buildSideRoads(data.world.roads, (x, z) => groundHeight(data, x, z), roadWidth, sideMat, dirtMat));

  for (const c of shortcuts) {
    scene.add(buildRoadRibbon(c.route, c.route.width, 0.08, 2, dirtMat));
    // wooden arrow board at the entrance, on the side the chute leaves from
    const t = route.tangentAt(c.a), dir = c.route.tangentAt(1);
    const side = Math.sign(route.rightAt(c.a).x * dir.x + route.rightAt(c.a).z * dir.z) || 1;
    const sp = route.pointAt(c.a - 22).addScaledVector(route.rightAt(c.a - 22), side * (route.width / 2 + 1.2));
    sp.y = groundHeight(data, sp.x, sp.z);
    const b = billboard(side > 0 ? 'ทางลัด  SHORTCUT  ➜' : '⬅  SHORTCUT  ทางลัด', { bg: '#7a4a1e', fg: '#ffe9b0' }, 3.2, 0.9, 1.4);
    b.position.copy(sp); b.rotation.y = Math.atan2(-t.x, -t.z); scene.add(b);
  }
  const kickers = placeKickers(route, shortcuts, (x, z) => groundHeight(data, x, z));
  scene.add(kickerMeshes(kickers, (x, z) => groundHeight(data, x, z)));
  const roadY = (x: number, z: number) => { const pr = route.project(new THREE.Vector3(x, 0, z)); return route.pointAt(pr.s).y; };
  const veg = buildVegetation(lu, (x, z) => groundHeight(data, x, z), roadY, { density: opts.density ?? 1 });
  scene.add(veg);
  console.log('vegetation instances', veg.userData.count);

  const pois = data.world.pois ?? [];
  const tagged = poiBuildingSigns(pois, data.world.buildings);
  const bld = buildBuildings(data.world.buildings, route, (x, z) => groundHeight(data, x, z), { townFrom: 4300, skipNear: landmarkSkip(data, route), signs: tagged.signs });
  scene.add(bld.group);
  const places = buildPois(pois, tagged.attached, route, (x, z) => groundHeight(data, x, z), data.world.buildings);
  scene.add(places.group);
  console.log('real places', places.placed.length, 'standalone,', tagged.attached.size, 'in buildings,', tagged.signs.size, 'signed buildings');
  const lms = buildLandmarks(data, route);
  scene.add(lms.group);
  shortcuts.forEach((c, i) => {
    const m = c.route.pointAt(c.route.length * 0.5), a = c.route.pointAt(0), t = c.route.tangentAt(c.route.length * 0.5);
    lms.placed.push({ kind: `shortcut${i}`, name: `Shortcut ${i + 1}`, s: c.a, pos: m,
      camera: { from: new THREE.Vector3(a.x - t.x * 12 + t.z * 14, a.y + 12, a.z - t.z * 12 - t.x * 14), to: m.clone() } });
  });
  const props = buildProps(route, lu, (x, z) => groundHeight(data, x, z), { townFrom: 4300 });
  scene.add(props.group);

  const water = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), new THREE.MeshPhongMaterial({ color: 0x2c7a93, shininess: 80, specular: 0x88aacc }));
  water.rotation.x = -Math.PI / 2; water.position.y = 0.4;
  scene.add(water);

  return {
    scene, route, sun, landuse: lu, buildings: bld.info, props, landmarks: lms.placed, shortcuts, kickers, places: places.placed, placeFootprints: places.footprints,
    height: (x, z) => groundHeight(data, x, z) + kickerHeight(kickers, x, z),
    update(_dt, _camera, focus) {
      sun.position.set(focus.x - 300 * -0.45 * -1, focus.y + 400, focus.z + 300);
      sun.position.copy(focus).add(new THREE.Vector3(-0.45, 0.62, 0.64).multiplyScalar(400));
      sun.target.position.copy(focus);
    },
  };
}
