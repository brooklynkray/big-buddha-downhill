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
import { buildProps, type PropsResult } from './props';
import { prepareTerrain, buildLandmarks, landmarkSkip, type Placed } from './landmarks';

export interface World {
  scene: THREE.Scene; route: Route; sun: THREE.DirectionalLight; landuse: LanduseMap; buildings: BuildingInfo[]; props: PropsResult; landmarks: Placed[];
  update(dt: number, camera: THREE.Camera, focus: THREE.Vector3): void;
}

const C = (h: number) => new THREE.Color(h);
const PAL = {
  jungle: C(0x3b6a29), jungleDark: C(0x274d1c), farm: C(0x557d34), grass: C(0x7d9a45), resid: C(0x8d8661),
  bare: C(0xb0663b), verge: C(0x9c7c50), concrete: C(0x8e8b82), water: C(0x3a7d8f), sand: C(0xd8c79b), rock: C(0x8a6d4f),
};

export function buildWorld(data: GameData): World {
  const scene = new THREE.Scene();
  scene.background = HORIZON.clone();
  scene.fog = new THREE.Fog(HORIZON.clone(), 250, 5200);
  buildSky(scene);
  const { sun } = buildLights(scene);

  prepareTerrain(data);
  const route = new Route(data.route);
  const lu = new LanduseMap(data, route);
  const near = data.near.layer;
  const tmp = new THREE.Color();

  const colourNear = (x: number, y: number, z: number, slope: number, out: THREE.Color) => {
    const n = fbm(x / 40, z / 40);
    const code = lu.at(x, z);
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

  const roadY = (x: number, z: number) => { const pr = route.project(new THREE.Vector3(x, 0, z)); return route.pointAt(pr.s).y; };
  const veg = buildVegetation(lu, (x, z) => groundHeight(data, x, z), roadY);
  scene.add(veg);
  console.log('vegetation instances', veg.userData.count);

  const bld = buildBuildings(data.world.buildings, route, (x, z) => groundHeight(data, x, z), { townFrom: 4300, skipNear: landmarkSkip(data, route) });
  scene.add(bld.group);
  const lms = buildLandmarks(data, route);
  scene.add(lms.group);
  const props = buildProps(route, lu, (x, z) => groundHeight(data, x, z), { townFrom: 4300 });
  scene.add(props.group);

  const water = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), new THREE.MeshPhongMaterial({ color: 0x2c7a93, shininess: 80, specular: 0x88aacc }));
  water.rotation.x = -Math.PI / 2; water.position.y = 0.4;
  scene.add(water);

  return {
    scene, route, sun, landuse: lu, buildings: bld.info, props, landmarks: lms.placed,
    update(_dt, _camera, focus) {
      sun.position.set(focus.x - 300 * -0.45 * -1, focus.y + 400, focus.z + 300);
      sun.position.copy(focus).add(new THREE.Vector3(-0.45, 0.62, 0.64).multiplyScalar(400));
      sun.target.position.copy(focus);
    },
  };
}
