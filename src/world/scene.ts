// Builds the static world from the game data.
import * as THREE from 'three';
import { detail } from '../core/detail';
import { settle } from '../core/settle';
import { type GameData, groundHeight } from '../core/data';
import { Route } from '../core/route';
import { buildTerrain, groundMaterial, type GroundMix, updateTerrain } from './terrain';
import { buildRoadRibbon, buildSideRoads, buildRaceRoad, roadTop, roadMaterial } from './road';
import { buildSky, buildLights, aimSun, light, TIME } from './sky';
import { art } from './art';
import { upgradeMaterials } from './materials';
import { LodSet, updateLodSets } from './lodset';
import { bundle, updateFar } from './bundle';
import { dogGeometry } from '../models/animals';
import { coatMaterial } from '../models/sculpt';
import { LanduseMap, LU, roadWidth } from './landuse';
import { fbm } from './noise';
import { buildVegetation } from './vegetation';
import { buildBuildings, type BuildingInfo } from './buildings';
import { buildPois, poiBuildingSigns } from './pois';
import { buildProps, type PropsResult } from './props';
import { prepareTerrain, buildLandmarks, landmarkSkip, billboard, type Placed, slab } from './landmarks';
import { findShortcuts, carveShortcuts, placeKickers, kickerMeshes, kickerHeight, type Shortcut, type Kicker } from '../game/track';

export interface World {
  scene: THREE.Scene; route: Route; sun: THREE.DirectionalLight; landuse: LanduseMap; buildings: BuildingInfo[]; props: PropsResult; landmarks: Placed[]; shortcuts: Shortcut[]; kickers: Kicker[]; places: { cat: string; name: string; s: number; pos: THREE.Vector3 }[]; placeFootprints: [number, number][][]; height(x: number, z: number): number;
  /** Height of what you can see underfoot, which sits a little above the bare ground the physics rides on. */
  top(x: number, z: number, hint: number): number;
  update(dt: number, camera: THREE.PerspectiveCamera, focus: THREE.Vector3): void;
}

const inPoly = (p: [number, number][], x: number, z: number) => { let c = false; for (let a = 0, b = p.length - 1; a < p.length; b = a++) { const [xa, za] = p[a], [xb, zb] = p[b]; if ((za > z) !== (zb > z) && x < ((xb - xa) * (z - za)) / (zb - za) + xa) c = !c; } return c; };

export function buildWorld(data: GameData, renderer: THREE.WebGLRenderer): World {
  const scene = new THREE.Scene();
  buildSky(scene, renderer);
  const { sun } = buildLights(scene);

  prepareTerrain(data);
  const route = new Route(data.route);
  const lu = new LanduseMap(data, route);
  const shortcuts = findShortcuts(data, route, lu);
  carveShortcuts(data, lu, shortcuts);
  console.log('shortcuts', shortcuts.map((c) => `${Math.round(c.a)}-${Math.round(c.b)} (${Math.round(c.route.length)} m)`).join(', '));
  const near = data.near.layer;

  // town mask on a 20 m grid: which ground near the road is in Chalong (concrete forecourts, not lawns)
  const TM = 20, tmW = Math.ceil((near.nx * near.cell) / TM) + 1, tmH = Math.ceil((near.nz * near.cell) / TM) + 1;
  const townMask = new Uint8Array(tmW * tmH);
  for (let j = 0; j < tmH; j++) for (let i = 0; i < tmW; i++) {
    const x = near.x0 + i * TM, z = near.z0 + j * TM;
    if (lu.distToRoad(x, z) > 45) continue;
    if (route.project(new THREE.Vector3(x, 0, z)).s > 4330) townMask[j * tmW + i] = 1;
  }
  const inTown = (x: number, z: number) => townMask[Math.round((z - near.z0) / TM) * tmW + Math.round((x - near.x0) / TM)] === 1;
  // what the ground is made of: [grass, laterite, concrete, damp mud], the rest is leaf litter
  const set = (o: GroundMix, a: number, b: number, c: number, d: number) => { o.w[0] = a; o.w[1] = b; o.w[2] = c; o.w[3] = d; };
  const mixNear = (x: number, y: number, z: number, slope: number, o: GroundMix) => {
    const n = fbm(x / 40, z / 40), f = fbm(x / 9, z / 9), code = lu.at(x, z), dr = lu.distToRoad(x, z);
    if (code !== LU.mainRoad && code !== LU.water && dr < 24 && inTown(x, z)) { const g = dr > 15 ? Math.min(1, (dr - 15) / 7) * 0.7 : 0; set(o, g, 0.08 * f, 1 - g - 0.08, 0); o.tint.setRGB(0.62 + f * 0.2, 0.60 + f * 0.19, 0.57 + f * 0.17); return; }
    switch (code) {
      case LU.residential: set(o, 0.35 + n * 0.4, 0.2 * f, 0.2 * (1 - n), 0.2); break;
      case LU.farm: set(o, 0.45 + n * 0.3, 0.15, 0, 0.3); break;
      case LU.grass: set(o, 0.9, 0.05, 0, 0.05); break;
      case LU.bare: set(o, 0.1 * f, 0.85, 0, 0.05); break;
      case LU.verge: set(o, 0.25 + 0.5 * n, 0.55 * (1 - n), 0, 0.2); break;
      case LU.mainRoad: case LU.sideRoad: set(o, 0.1, 0.6, 0.2, 0.1); break;
      case LU.parking: case LU.building: set(o, 0, 0.1, 0.9, 0); break;
      default: { const v = Math.max(0, 1 - dr / 26); set(o, v * 0.45 * n + 0.1 * f, v * 0.25 * (1 - n), 0, 0.25 + 0.3 * f); o.tint.setScalar(0.92 - 0.25 * n * (1 - v)); if (dr > 70) o.tint.setRGB(0.62, 0.95, 0.42); }
    }
    if (y < 2.5) { set(o, 0, 0.35, 0.65, 0); o.tint.setRGB(1.1, 1.0, 0.8); }
    if (slope > 0.75) { const k = Math.min(0.75, (slope - 0.75) * 1.6); for (let i = 0; i < 4; i++) o.w[i] *= 1 - k; o.w[1] += k * 0.7; }
  };
  const mixFar = (x: number, y: number, z: number, _s: number, o: GroundMix) => {
    const n = fbm(x / 120, z / 120);
    if (y < 3) { set(o, 0, 0.3, 0.7, 0); o.tint.setRGB(1.1, 1.0, 0.8); } else if (y < 25) { set(o, 0.35 + n * 0.3, 0.05, 0.3 * (1 - n), 0.1); o.tint.setRGB(0.9, 0.95, 0.75); } else { set(o, 0.15 * n, 0, 0, 0); o.tint.setRGB(0.55, 0.92, 0.36); }
  };
  scene.add(buildTerrain(data.near, { mix: mixNear, material: groundMaterial() }));
  scene.add(buildTerrain(data.far, {
    mix: mixFar, material: groundMaterial(true),
    hole: { x0: near.x0 + 40, z0: near.z0 + 40, x1: near.x0 + (near.nx - 1) * near.cell - 40, z1: near.z0 + (near.nz - 1) * near.cell - 40, drop: 25 },
  }));

  const G = (x: number, z: number) => groundHeight(data, x, z);
  scene.add(buildRaceRoad(route, G, roadMaterial(route.width / 2, 4330)));
  const sideMat = new THREE.MeshStandardMaterial({ map: art.map.asphalt, normalMap: art.nor.asphalt, color: new THREE.Color(1.75, 1.68, 1.56), roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -1 });
  const dirtMat = new THREE.MeshStandardMaterial({ map: art.map.concrete, normalMap: art.nor.concrete, color: 0xb8794a, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 });
  scene.add(buildSideRoads(data.world.roads, G, roadWidth, sideMat, dirtMat));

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
  const bbl = data.world.landmarks.find((l) => l.kind === 'big_buddha');
  const veg = buildVegetation(lu, route, G, roadY, { density: detail.density, high: detail.fine, keepClear: (x, z) => !!bbl && Math.hypot(x - bbl.x, z - bbl.z) < 48 });
  scene.add(veg.group);
  console.log('vegetation instances', veg.count);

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

  const water = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), seaMaterial());
  water.rotation.x = -Math.PI / 2; water.position.y = 0.4;
  scene.add(water);
  for (const g of [bld.group, places.group, lms.group, props.group]) bundle(g);
  // soi dogs, minding their own business well clear of the road
  const coats: [number, number][] = [[0xb07a45, 0xe8d8bc], [0x2b2320, 0x8a6a4a], [0xd8c8a8, 0xf4eee2]]; coats.forEach((c, k) => {
    const at: THREE.Matrix4[] = []; for (let i = 0; i < 9; i++) { const s = [90, 1420, 2650, 3300, 4400, 4720, 5010, 5290, 5560][i] + k * 37, side = (i + k) % 2 ? 1 : -1, p = route.pointAt(s).addScaledVector(route.rightAt(s), side * (route.width / 2 + 2.6 + ((i * 7 + k) % 4) * 0.5)), y = groundHeight(data, p.x, p.z); if (Number.isNaN(y) || bld.info.some((b) => Math.hypot(b.poly[0][0] - p.x, b.poly[0][1] - p.z) < 4)) continue; at.push(new THREE.Matrix4().compose(new THREE.Vector3(p.x, y, p.z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * 2.1 + k), new THREE.Vector3(1, 1, 1))); }
    scene.add(new LodSet(dogGeometry(...c), null, coatMaterial({ key: 'dog', grime: 0.4 }), at, 40, 130).group);
  });
  const bNear = scene.getObjectByName('buddha-near'), bFar = scene.getObjectByName('buddha-far');
  upgradeMaterials(scene); settle(scene);

  return {
    scene, route, sun, landuse: lu, buildings: bld.info, props, landmarks: lms.placed, shortcuts, kickers, places: places.placed, placeFootprints: places.footprints,
    height: (x, z) => groundHeight(data, x, z) + kickerHeight(kickers, x, z),
    top: (() => { const v = new THREE.Vector3(); return (x: number, z: number, hint: number) => {
      const g = groundHeight(data, x, z), k = kickerHeight(kickers, x, z); let y = g + 0.02; if (hint < 200 && slab.poly.length && inPoly(slab.poly, x, z)) y = Math.max(y, slab.y); v.set(x, 0, z);
      for (const c of shortcuts) if (hint > c.a - 30 && hint < c.b + 30) { const q = c.route.project(v); if (q.dist < c.halfW) { const a = c.route.pointAt(q.s); y = Math.max(y, a.y + 0.08); } }
      const p = route.project(v, hint, 12), t = p.dist < route.width / 2 + 2.4 ? roadTop(p.s, p.lateral) : null; if (t !== null) y = Math.max(y, t); return y + k;
    }; })(),
    update(dt, camera, focus) { TIME.value += dt; aimSun(sun, focus); veg.update(camera); updateLodSets(camera); updateFar(camera.position); updateTerrain(camera.position); if (bNear && bFar && bbl) { const close = Math.hypot(camera.position.x - bbl.x, camera.position.z - bbl.z) < 330 * Math.min(1.5, detail.props); bNear.visible = close; bFar.visible = !close; } },
  };
}

/** The Andaman Sea: slow swell ripples and a long sun glitter. */
function seaMaterial() {
  const m = new THREE.MeshStandardMaterial({ color: 0x0f4a58, roughness: 0.16, metalness: 0.1 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = TIME; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS = position.xy;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uT; varying vec2 vS;').replace('#include <normal_fragment_maps>', `vec2 w = vec2(sin(vS.x * .11 + uT * .7 + sin(vS.y * .07)) + sin(vS.x * .31 - vS.y * .23 + uT), cos(vS.y * .13 + uT * .6 + sin(vS.x * .05)) + sin(vS.y * .37 + vS.x * .19 - uT * 1.2)); normal = normalize((viewMatrix * vec4(normalize(vec3(w.x * .05, 1., w.y * .05)), 0.)).xyz);`);
  };
  void light; return m;
}
