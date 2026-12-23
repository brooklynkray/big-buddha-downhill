// Places every landmark along the route at its OSM position: the start area under the Big Buddha,
// cafes, elephant camps, tiger park, ATV yards, the 7-Eleven and Big C lookalikes, and the finish.
// Shop signage is ORIGINAL lookalike design (colours and shapes), never real logos.
import * as THREE from 'three';
import type { GameData, Landmark } from '../core/data';
import { flattenDisc, flattenPoly, groundHeight } from '../core/data';
import type { Route } from '../core/route';
import { LodSet } from './lodset';
import { buildBigBuddha, buildGoldenBuddha } from '../models/buddha';
import { tukTukGeometry, carGeometry, atvGeometry, pickupGeometry, VEHICLE_MAT } from '../models/vehicles';
import { elephantGeometry, tigerGeometry, rabbitGeometry, ANIMAL_MAT } from '../models/animals';
import { marketStall, type Wares } from './market';
import { sign, metalRoof, thatch, concrete, chequer, wall } from './textures';

export const BUDDHA_PLATFORM = 375; // m; estimate: a flight of steps above the 369 m car park (DSM includes the statue itself)
export const BUDDHA_YAW = Math.atan2(0.985, 0.174); // faces bearing ~100 deg (ESE, over Chalong Bay), from the aerial reference photo

/** Flatten the ground for the big set pieces. Must run before the terrain mesh is built. */
export function prepareTerrain(d: GameData) {
  const bb = d.world.landmarks.find((l) => l.kind === 'big_buddha');
  if (bb) flattenDisc(d.near, bb.x, bb.z, 34, BUDDHA_PLATFORM, 14);
  const park = d.world.landmarks.find((l) => l.kind === 'parking');
  if (park?.poly) {
    const hs = park.poly.map(([x, z]) => groundHeight(d, x, z)).sort((a, b) => a - b);
    flattenPoly(d.near, park.poly, hs[Math.floor(hs.length / 2)], 6);
  }
  for (const l of d.world.landmarks) if (l.kind === 'atv' || l.kind === 'tiger') {
    flattenDisc(d.near, l.x, l.z, 12, groundHeight(d, l.x, l.z), 10);
  }
}

const lam = (p: THREE.MeshLambertMaterialParameters) => new THREE.MeshLambertMaterial(p);
const STEEL = lam({ color: 0x9a9a9a });

/** A sign board on two posts, facing direction `yaw` (its front points along +z after rotation). */
export function billboard(text: string, o: { bg: string; fg: string; sub?: string; stripes?: string[]; border?: string }, w: number, h: number, postH = 2.2): THREE.Group {
  const g = new THREE.Group();
  const face = lam({ map: sign(text, { ...o, w: 512, h: Math.round(512 * h / w) }) });
  const board = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.15), [STEEL, STEEL, STEEL, STEEL, face, STEEL]);
  board.position.y = postH + h / 2; board.castShadow = true; g.add(board);
  for (const sx of [-0.4, 0.4]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, postH + h * 0.6, 6), STEEL); p.position.set(sx * w, (postH + h * 0.6) / 2, -0.1); g.add(p); }
  return g;
}

export function sala(w: number, d: number, h: number, roofMat: THREE.Material): THREE.Group {
  // open Thai pavilion: posts + steep hipped roof
  const g = new THREE.Group();
  const wood = lam({ color: 0x6b4a2e });
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.25, h, 0.25), wood); p.position.set((x * w) / 2, h / 2, (z * d) / 2); p.castShadow = true; g.add(p); }
  const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, d), wood); floor.position.y = 0.15; g.add(floor);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) * 0.62, h * 0.8, 4, 1).rotateY(Math.PI / 4).scale(w / Math.max(w, d), 1, d / Math.max(w, d)), roofMat);
  roof.position.y = h + h * 0.4; roof.castShadow = true; g.add(roof);
  return g;
}

function instanced(geo: THREE.BufferGeometry | [THREE.BufferGeometry, THREE.BufferGeometry], mat: THREE.Material, list: { p: THREE.Vector3; yaw: number; s?: number }[]) {
  const up = new THREE.Vector3(0, 1, 0), [near, far] = Array.isArray(geo) ? geo : [geo, null];
  return new LodSet(near, far, mat, list.map((it) => new THREE.Matrix4().compose(it.p, new THREE.Quaternion().setFromAxisAngle(up, it.yaw), new THREE.Vector3().setScalar(it.s ?? 1))), far ? 38 : 90).group;
}
const both = (f: (l: 0 | 1) => THREE.BufferGeometry): [THREE.BufferGeometry, THREE.BufferGeometry] => [f(0), f(1)];

export interface Placed { kind: string; name: string; s: number; pos: THREE.Vector3; camera: { from: THREE.Vector3; to: THREE.Vector3 } }

/** Things beside the road that a bike should bounce off, and the raised concrete of the car park. */
export const solids: [number, number][][] = [];
export const slab: { poly: [number, number][]; y: number } = { poly: [], y: 0 };
const solid = (x: number, z: number, yaw: number, w: number, d: number) => { const c = Math.cos(yaw), n = Math.sin(yaw); solids.push(([[-w, -d], [w, -d], [w, d], [-w, d]] as const).map(([a, b]) => [x + (a * c + b * n) / 2, z + (-a * n + b * c) / 2])); };

export function buildLandmarks(d: GameData, route: Route) {
  const group = new THREE.Group();
  const placed: Placed[] = [];
  const H = (x: number, z: number) => groundHeight(d, x, z);
  const half = route.width / 2;
  const roadside = (s: number, side: number, off: number) => {
    const p = route.pointAt(s), r = route.rightAt(s);
    p.addScaledVector(r, side * (half + off)); p.y = H(p.x, p.z);
    return p;
  };
  /** yaw so that an object's +z faces the road at s from the given side */
  const faceRoad = (s: number, side: number) => { const r = route.rightAt(s); return Math.atan2(-r.x * side, -r.z * side); };
  const cam = (s: number, side: number, back = 22, up = 6) => {
    const t = route.tangentAt(s), p = route.pointAt(s - back), r = route.rightAt(s);
    const from = p.clone().addScaledVector(r, -side * 1.5).setY(p.y + up);
    const to = route.pointAt(s + 6).addScaledVector(r, side * (half + 6));
    to.y += 3; void t;
    return { from, to };
  };
  const L = (k: string) => d.world.landmarks.filter((l) => l.kind === k);

  // ------------------------------------------------------------------ start: car park + Big Buddha
  const bb = L('big_buddha')[0];
  if (bb) {
    const statue = buildBigBuddha();
    statue.position.set(bb.x, BUDDHA_PLATFORM - 0.5, bb.z);
    statue.rotation.y = BUDDHA_YAW;
    group.add(statue);
    // golden Buddha to the statue's south side (seen to the right of it from the car park)
    const gold = buildGoldenBuddha();
    gold.position.set(bb.x + 4, BUDDHA_PLATFORM, bb.z + 32); gold.rotation.y = BUDDHA_YAW;
    group.add(gold);
    // broad white steps with naga balustrades from the car park side (west) up to the platform
    const stairs = new THREE.Group();
    const white = lam({ color: 0xeeeeea, map: concrete() });
    for (let i = 0; i < 12; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(10, 0.5, 1.2), white); st.position.set(0, BUDDHA_PLATFORM - 6 + i * 0.5, -i * 1.1); st.receiveShadow = true; stairs.add(st); }
    for (const sx of [-1, 1]) {
      const naga = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 14, 8), white);
      naga.position.set(sx * 5.4, BUDDHA_PLATFORM - 2.8, -6); naga.rotation.x = Math.atan2(13.2, 6) - Math.PI / 2 + 0.1; stairs.add(naga);
      const headN = new THREE.Mesh(new THREE.ConeGeometry(1.0, 2.6, 6), white); headN.position.set(sx * 5.4, BUDDHA_PLATFORM - 4.6, 1.2); headN.rotation.x = 0.4; stairs.add(headN);
    }
    const toward = Math.atan2(-(bb.x - 30 - bb.x), 0);
    stairs.position.set(bb.x - 34, 0, bb.z + 2); stairs.rotation.y = -Math.PI / 2 + 0 * toward;
    group.add(stairs);
    placed.push({ kind: 'big_buddha', name: 'Big Buddha', s: 0, pos: statue.position.clone(), camera: { from: new THREE.Vector3(bb.x - 120, BUDDHA_PLATFORM + 8, bb.z + 50), to: new THREE.Vector3(bb.x, BUDDHA_PLATFORM + 25, bb.z) } });
    const fx = Math.sin(BUDDHA_YAW), fz = Math.cos(BUDDHA_YAW);
    placed.push({ kind: 'buddha_front', name: 'Big Buddha (front)', s: 0, pos: statue.position.clone(), camera: { from: new THREE.Vector3(bb.x + fx * 75 - fz * 20, BUDDHA_PLATFORM + 4, bb.z + fz * 75 + fx * 20), to: new THREE.Vector3(bb.x, BUDDHA_PLATFORM + 26, bb.z) } });
  }
  const park = L('parking')[0];
  if (park?.poly) {
    const hs = park.poly.map(([x, z]) => H(x, z));
    const y = hs.reduce((a, b) => a + b, 0) / hs.length;
    const shape = new THREE.Shape(park.poly.map(([x, z]) => new THREE.Vector2(x, -z)));
    const sg = new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
    const pt = concrete().clone(); pt.needsUpdate = true; pt.repeat.set(0.25, 0.25); pt.wrapS = pt.wrapT = THREE.RepeatWrapping;
    const pm = lam({ map: pt, color: 0xb8b4aa }); pm.polygonOffset = true; pm.polygonOffsetFactor = -3;
    const surf = new THREE.Mesh(sg, pm); surf.position.y = y + 0.08; surf.name = 'terrain'; slab.poly = park.poly; slab.y = y + 0.08; surf.receiveShadow = true; group.add(surf);
    // parked tuk tuks and cars in rows inside the car park polygon
    const inside = (px: number, pz: number) => { let c = false; const p = park.poly!; for (let a = 0, b = p.length - 1; a < p.length; b = a++) { const [xa, za] = p[a], [xb, zb] = p[b]; if ((za > pz) !== (zb > pz) && px < ((xb - xa) * (pz - za)) / (zb - za) + xa) c = !c; } return c; };
    const xs = park.poly.map((p) => p[0]), zs = park.poly.map((p) => p[1]);
    const tuks: { p: THREE.Vector3; yaw: number }[][] = [[], [], [], []], cars: { p: THREE.Vector3; yaw: number }[][] = [[], [], []];
    let k = 0;
    for (let x = Math.min(...xs) + 4; x < Math.max(...xs) - 3; x += 3.2) for (let z = Math.min(...zs) + 5; z < Math.max(...zs) - 4; z += 9) {
      if (!inside(x, z) || route.project(new THREE.Vector3(x, 0, z)).dist < half + 3) continue;
      k++;
      if (k % 3 === 0) continue;
      const item = { p: new THREE.Vector3(x, y + 0.05, z), yaw: (k % 2 ? 0 : Math.PI) + (k % 5) * 0.03 };
      solid(x, z, item.yaw, 1.8, 4);
      if (k % 4 < 2) tuks[k % 4].push(item); else cars[k % 3].push(item);
    }
    const tukCols: [number, number][] = [[0xd7261e, 0xffd400], [0x1e5bd7, 0xffffff], [0x7ed321, 0x1e5bd7], [0xffc400, 0xd7261e]]; // red, blue, lime, yellow as in the reference photos
    tukCols.forEach(([a, b], i) => tuks[i].length && group.add(instanced(both((l) => tukTukGeometry(a, b, l)), VEHICLE_MAT, tuks[i])));
    [0xf2f2f2, 0x222222, 0xb5b9bd].forEach((c, i) => cars[i].length && group.add(instanced(both((l) => carGeometry(c, l)), VEHICLE_MAT, cars[i])));
    // tuk tuk rank right by the start line
    const rank: { p: THREE.Vector3; yaw: number }[] = [];
    for (let i = 0; i < 4; i++) { const p = roadside(14 + i * 4.5, -1, 2.2); const yaw = Math.atan2(route.tangentAt(14).x, route.tangentAt(14).z); rank.push({ p, yaw }); solid(p.x, p.z, yaw, 1.8, 4); }
    group.add(instanced(both((l) => tukTukGeometry(0xd7261e, 0xffd400, l)), VEHICLE_MAT, rank.slice(0, 2)));
    group.add(instanced(both((l) => tukTukGeometry(0xffc400, 0xd7261e, l)), VEHICLE_MAT, rank.slice(2)));
  }
  // cafe next to the car park (in the brief; not tagged in OSM, so its exact spot is an estimate by the car park edge)
  {
    const s = 26, side = 1;
    const p = roadside(s, side, 6);
    const cafe = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(9, 3.4, 6), lam({ map: wall('#f1e3c2', 8) }));
    body.position.y = 1.7; body.castShadow = true; cafe.add(body);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(11, 0.3, 8), lam({ map: metalRoof('#2f7d4f') })); roof.position.y = 3.6; roof.rotation.x = 0.08; cafe.add(roof);
    const sg = billboard('CAFE · กาแฟ', { bg: '#3b2314', fg: '#ffe2a8', sub: 'COFFEE · COCONUT · ICE CREAM' }, 6, 1.4, 2.4);
    sg.position.set(0, 0, 3.4); cafe.add(sg);
    for (let i = 0; i < 3; i++) {
      const um = new THREE.Mesh(new THREE.ConeGeometry(1.4, 0.6, 8), lam({ color: [0xd32f2f, 0xffffff, 0x1976d2][i] })); um.position.set(-3 + i * 3, 2.5, 5.2); cafe.add(um);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.4, 4), STEEL); pole.position.set(-3 + i * 3, 1.2, 5.2); cafe.add(pole);
      const table = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.75, 8), lam({ color: 0xeeeeee })); table.position.set(-3 + i * 3, 0.38, 5.2); cafe.add(table);
    }
    cafe.position.copy(p).addScaledVector(route.rightAt(s), side * 5); cafe.position.y = H(cafe.position.x, cafe.position.z);
    cafe.rotation.y = faceRoad(s, side); solid(cafe.position.x, cafe.position.z, cafe.rotation.y, 9, 6);
    group.add(cafe);
    placed.push({ kind: 'cafe', name: 'Cafe by the car park', s, pos: cafe.position.clone(), camera: cam(s, side, 26, 4) });
  }
  // rows of green-roofed souvenir stalls lining the access road (aerial photo)
  {
    const kinds: Wares[] = ['clothes', 'fruit', 'gifts', 'food', 'clothes', 'gifts', 'fruit'];
    for (let s = 34; s < 120; s += 5.5) {
      const p = roadside(s, -1, 4.5);
      const k = Math.round((s - 34) / 5.5), st = marketStall(s, kinds[k % kinds.length], [0x4f9a68, 0x3f8a5c, 0x5aa574][k % 3]);
      st.position.copy(p); st.rotation.y = faceRoad(s, -1); solid(p.x, p.z, st.rotation.y, 5, 3.3);
      group.add(st);
    }
  }
  // start line: boom barrier (raised) + inflatable arch with chequered banner
  {
    const s0 = 7;
    const p = route.pointAt(s0), r = route.rightAt(s0), t = route.tangentAt(s0);
    const yaw = Math.atan2(t.x, t.z);
    const arch = new THREE.Group();
    const red = lam({ color: 0xd62020 });
    for (const sx of [-1, 1]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 6.5, 10), red); leg.position.set(sx * (half + 1.2), 3.25, 0); arch.add(leg); }
    const top = new THREE.Mesh(new THREE.BoxGeometry(route.width + 3.6, 1.6, 1.0), [red, red, red, red, lam({ map: sign('BIG BUDDHA DOWNHILL', { bg: '#d62020', fg: '#ffffff', w: 1024, h: 160 }) }), lam({ map: sign('START · เริ่ม', { bg: '#d62020', fg: '#ffd400', w: 1024, h: 160 }) })]);
    top.position.y = 6.6; arch.add(top);
    const chk = new THREE.Mesh(new THREE.PlaneGeometry(route.width + 3.6, 0.5), lam({ map: chequer(), side: THREE.DoubleSide })); chk.position.set(0, 5.6, 0.51); arch.add(chk);
    arch.position.set(p.x, p.y, p.z); arch.rotation.y = yaw + Math.PI;
    for (const sx of [-1, 1]) solid(p.x + r.x * sx * (half + 1.2), p.z + r.z * sx * (half + 1.2), yaw, 1.2, 1.2);
    arch.traverse((o) => { o.castShadow = true; });
    group.add(arch);
    const line = new THREE.Mesh(new THREE.PlaneGeometry(route.width, 0.8), lam({ map: chequer() }));
    line.rotation.x = -Math.PI / 2; line.rotation.z = -yaw; line.position.set(p.x, p.y + 0.09, p.z); group.add(line);
    // boom gate at the car park exit, arm raised
    const gp = p.clone().addScaledVector(r, half + 0.8).addScaledVector(t, 9); gp.y = H(gp.x, gp.z);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.1, 0.5), lam({ color: 0xf2c200 })); post.position.copy(gp).setY(gp.y + 0.55); group.add(post);
    const armTex = document.createElement('canvas'); armTex.width = 128; armTex.height = 8; const ax = armTex.getContext('2d')!;
    for (let i = 0; i < 8; i++) { ax.fillStyle = i % 2 ? '#fff' : '#d62020'; ax.fillRect(i * 16, 0, 16, 8); }
    const at = new THREE.CanvasTexture(armTex); at.colorSpace = THREE.SRGBColorSpace;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 6), lam({ map: at }));
    arm.position.copy(gp).setY(gp.y + 1.1); arm.rotation.y = yaw + Math.PI / 2; arm.rotateX(-1.2); arm.translateZ(-2.8); group.add(arm);
    placed.push({ kind: 'start', name: 'Start line', s: 0, pos: p.clone(), camera: { from: route.pointAt(0).addScaledVector(t, -18).setY(p.y + 4), to: p.clone().setY(p.y + 3) } });
  }

  // ------------------------------------------------------------------ landmarks down the hill
  const thatchM = lam({ map: thatch() });
  for (const lm of d.world.landmarks) {
    const side = lm.side || 1;
    const s = Math.min(route.length - 5, Math.max(5, lm.s));
    const near = lm.offset < 60;
    const site = near ? new THREE.Vector3(lm.x, H(lm.x, lm.z), lm.z) : roadside(s, side, 14);
    const yawRoad = faceRoad(s, side);
    switch (lm.kind) {
      case 'rabbit_cafe': {
        const g = new THREE.Group();
        const deck = new THREE.Mesh(new THREE.BoxGeometry(10, 0.4, 7), lam({ color: 0x8a6a46 })); deck.position.y = 0.6; g.add(deck);
        const hut = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 4), lam({ map: wall('#f6efe1', 5) })); hut.position.set(0, 2.1, -1.4); g.add(hut);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(5, 1.8, 4).rotateY(Math.PI / 4).scale(1.2, 1, 0.9), lam({ map: metalRoof('#b8452f') })); roof.position.set(0, 4.5, -1.4); g.add(roof);
        const bunnies: { p: THREE.Vector3; yaw: number; s: number }[] = [];
        for (let i = 0; i < 9; i++) bunnies.push({ p: new THREE.Vector3(-4 + (i % 5) * 2, 0.8, 1 + Math.floor(i / 5) * 1.3), yaw: i * 0.7, s: 1 + (i % 3) * 0.15 });
        g.add(instanced(rabbitGeometry(), ANIMAL_MAT, bunnies));
        g.add(instanced(rabbitGeometry(0x7a5a40), ANIMAL_MAT, [{ p: new THREE.Vector3(3, 0.8, 2.4), yaw: 2 }]));
        g.position.copy(roadside(s, side, 9)); g.rotation.y = yawRoad;
        g.traverse((o) => { o.castShadow = true; });
        group.add(g);
        const bbd = billboard('RABBIT CAFE', { bg: '#ffffff', fg: '#e75480', sub: 'กาแฟ · ชมวิว · กระต่าย' }, 4.2, 1.6, 1.6);
        bbd.position.copy(roadside(s - 12, side, 1.8)); bbd.rotation.y = yawRoad; group.add(bbd);
        placed.push({ kind: lm.kind, name: lm.name, s, pos: g.position.clone(), camera: cam(s, side) });
        break;
      }
      case 'cafe': {
        const g = new THREE.Group();
        const deck = new THREE.Mesh(new THREE.BoxGeometry(12, 0.4, 8), lam({ color: 0x7d5a3a })); deck.position.y = 0.4; g.add(deck);
        const body = new THREE.Mesh(new THREE.BoxGeometry(7, 3.2, 4.5), lam({ map: wall('#efe6d2', 6) })); body.position.set(0, 2.0, -1.5); g.add(body);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(13, 0.25, 9), thatchM); roof.position.set(0, 3.9, 0); roof.rotation.x = 0.1; g.add(roof);
        for (const [x, z] of [[-5.5, 3.6], [5.5, 3.6], [-5.5, -3.6], [5.5, -3.6]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.6, 0.2), lam({ color: 0x5b3f26 })); p.position.set(x, 2, z); g.add(p); }
        g.position.copy(near && lm.offset < 30 ? site : roadside(s, side, 10)); g.rotation.y = yawRoad;
        g.traverse((o) => { o.castShadow = true; });
        group.add(g);
        const label = lm.name.toLowerCase().includes('chili') ? 'CHILI CAFE' : lm.name.toLowerCase().includes('baan') ? 'BAAN CAFE · SEA VIEW' : 'SEAVIEW CAFE';
        const b = billboard(label, { bg: '#2e7d32', fg: '#ffffff', sub: 'กาแฟสด · อาหารไทย' }, 4.4, 1.5, 1.6);
        b.position.copy(roadside(s - 10, side, 1.8)); b.rotation.y = yawRoad; group.add(b);
        placed.push({ kind: lm.kind, name: lm.name, s, pos: g.position.clone(), camera: cam(s, side) });
        break;
      }
      case 'elephant': {
        const g = new THREE.Group();
        let pos = lm.offset < 40 ? site.clone() : roadside(s, side, 18);
        // nobody stands in the road, least of all an elephant: move the camp back until its front fence is clear of the tarmac
        const clear = (p: THREE.Vector3) => { let m = 1e9; for (const x of [-10, -5, 0, 5, 10]) for (const z of [-5, 1, 7]) { const c = Math.cos(yawRoad), n = Math.sin(yawRoad); m = Math.min(m, route.project(new THREE.Vector3(p.x + x * c + z * n, 0, p.z - x * n + z * c)).dist); } return m; };
        for (let o = 12; clear(pos) < route.width / 2 + 2 && o < 40; o += 2) pos = roadside(s, side, o);
        const s1 = sala(6, 5, 3, thatchM); s1.position.set(-6, 0, -3); g.add(s1);
        const s2 = sala(4, 4, 2.6, thatchM); s2.position.set(5, 0, -5); g.add(s2);
        // tall mounting platform
        const plat = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.6, 2.5), lam({ color: 0x6b4a2e })); plat.position.set(2, 1.3, 2); g.add(plat);
        const herd = [{ p: new THREE.Vector3(-1, 0, 4), yaw: 0.6 }, { p: new THREE.Vector3(6, 0, 1), yaw: -0.9 }];
        if (lm.name === 'Elephant farm' || lm.name === 'Elephant bathing') herd.push({ p: new THREE.Vector3(-8, 0, 3), yaw: 2.2 });
        g.add(instanced(both((l) => elephantGeometry(l)), ANIMAL_MAT, herd));
        // bamboo fence along the front
        const fence = new THREE.Mesh(new THREE.BoxGeometry(20, 1.2, 0.15), lam({ color: 0xa88a52 })); fence.position.set(0, 0.6, 7); g.add(fence);
        g.position.copy(pos); g.position.y = H(pos.x, pos.z); g.rotation.y = yawRoad;
        g.traverse((o) => { o.castShadow = true; });
        group.add(g);
        const b = billboard(lm.name === 'Elephant bathing' ? 'ELEPHANT BATHING' : lm.name === 'Elephant Feeding' ? 'FEED THE ELEPHANTS' : 'ELEPHANT CAMP', { bg: '#5d4037', fg: '#ffe082', sub: 'ปางช้าง · ELEPHANT CARE' }, 4.6, 1.7, 1.8);
        b.position.copy(roadside(s - 14, side, 1.8)); b.rotation.y = yawRoad; group.add(b);
        placed.push({ kind: lm.kind, name: lm.name, s, pos: g.position.clone(), camera: cam(s, side, 26, 5) });
        break;
      }
      case 'tiger': {
        const g = new THREE.Group();
        const stripe = document.createElement('canvas'); stripe.width = 64; stripe.height = 64; const sx = stripe.getContext('2d')!;
        sx.fillStyle = '#e57a1c'; sx.fillRect(0, 0, 64, 64); sx.fillStyle = '#141414'; for (let i = 0; i < 64; i += 16) { sx.beginPath(); sx.moveTo(0, i); sx.lineTo(64, i + 8); sx.lineTo(64, i + 14); sx.lineTo(0, i + 5); sx.fill(); }
        const st = new THREE.CanvasTexture(stripe); st.colorSpace = THREE.SRGBColorSpace; st.wrapS = st.wrapT = THREE.RepeatWrapping; st.repeat.set(1, 3);
        for (const x of [-5, 5]) { const pil = new THREE.Mesh(new THREE.BoxGeometry(1.4, 5, 1.4), lam({ map: st })); pil.position.set(x, 2.5, 0); g.add(pil); }
        const beam = new THREE.Mesh(new THREE.BoxGeometry(11.5, 1.6, 0.8), [STEEL, STEEL, STEEL, STEEL, lam({ map: sign('TIGER PARK', { bg: '#141414', fg: '#ff8c1a', sub: 'สวนเสือ · BIG BUDDHA', w: 1024, h: 150 }) }), STEEL]);
        beam.position.set(0, 5.6, 0); g.add(beam);
        g.add(instanced(both((l) => tigerGeometry(l)), ANIMAL_MAT, [{ p: new THREE.Vector3(-8.5, 0, 1.5), yaw: 0.4 }, { p: new THREE.Vector3(8.5, 0, 1.5), yaw: -0.4 }]));
        const vans: { p: THREE.Vector3; yaw: number }[] = [{ p: new THREE.Vector3(-6, 0, -9), yaw: 0.1 }, { p: new THREE.Vector3(-2, 0, -10), yaw: 0.1 }, { p: new THREE.Vector3(3, 0, -9.5), yaw: -0.1 }];
        g.add(instanced(both((l) => pickupGeometry(0xf5f5f5, l)), VEHICLE_MAT, vans));
        g.position.copy(roadside(s, side, 6)); g.rotation.y = yawRoad;
        g.traverse((o) => { o.castShadow = true; });
        group.add(g);
        placed.push({ kind: lm.kind, name: lm.name, s, pos: g.position.clone(), camera: cam(s, side, 30, 5) });
        break;
      }
      case 'atv': {
        const g = new THREE.Group();
        const shed = new THREE.Mesh(new THREE.BoxGeometry(10, 3, 5), lam({ map: wall('#dcd3bf', 9, false) })); shed.position.set(0, 1.5, -5); g.add(shed);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(11, 0.2, 7), lam({ map: metalRoof('#1f5fa8') })); roof.position.set(0, 3.2, -4.5); roof.rotation.x = 0.08; g.add(roof);
        const cols = [0xd32f2f, 0xffb300, 0x1e88e5, 0x2e7d32, 0xff6f00];
        cols.forEach((c, i) => g.add(instanced(both((l) => atvGeometry(c, l)), VEHICLE_MAT, [0, 1].map((r) => ({ p: new THREE.Vector3(-6 + i * 2.8, 0, r * 2.4), yaw: Math.PI + (i % 2) * 0.1 })))));
        const yard = new THREE.Mesh(new THREE.CircleGeometry(11, 16).rotateX(-Math.PI / 2), lam({ color: 0xa86a3e })); yard.position.y = 0.06; g.add(yard);
        g.position.copy(roadside(s, side, 12)); g.rotation.y = yawRoad;
        g.traverse((o) => { o.castShadow = true; });
        group.add(g);
        const b = billboard(lm.name.includes('Buggy') ? 'ATV · BUGGY TOURS' : 'ATV ADVENTURE', { bg: '#ff6f00', fg: '#111', sub: 'ขับ ATV · JUNGLE TRAIL' }, 4.6, 1.7, 1.8);
        b.position.copy(roadside(s - 12, side, 1.8)); b.rotation.y = yawRoad; group.add(b);
        placed.push({ kind: lm.kind, name: lm.name, s, pos: g.position.clone(), camera: cam(s, side) });
        break;
      }
      case 'seven_eleven': case 'big_c': {
        const g = new THREE.Group();
        const seven = lm.kind === 'seven_eleven';
        const body = new THREE.Mesh(new THREE.BoxGeometry(10, 3.6, 8), lam({ color: 0xf4f4f0 })); body.position.y = 1.8; g.add(body);
        const glass = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 2.4), lam({ color: 0x9cc6d8, emissive: 0x334450 })); glass.position.set(0, 1.25, 4.01); g.add(glass);
        const fascia = new THREE.Mesh(new THREE.BoxGeometry(10.4, 1.3, 0.3), [STEEL, STEEL, STEEL, STEEL,
          lam({ map: seven ? sign('24 HRS · MART', { bg: '#ffffff', fg: '#1a7a3c', stripes: ['#f47b20', '#1a8a3c', '#e2231a'], w: 768, h: 160 })
                           : sign('MINI MART', { bg: '#8dc63f', fg: '#ffffff', sub: 'มินิมาร์ท · OPEN DAILY', w: 768, h: 160 }) }), STEEL]);
        fascia.position.set(0, 3.25, 4.1); g.add(fascia);
        const awning = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.15, 2.2), lam({ color: seven ? 0x1a8a3c : 0x5d9a2a })); awning.position.set(0, 2.75, 5.1); g.add(awning);
        const pos = roadside(s, side, shopOffset(lm, half));
        g.position.copy(pos); g.position.y = H(pos.x, pos.z); g.rotation.y = yawRoad;
        g.traverse((o) => { o.castShadow = true; });
        group.add(g);
        // a few scooters outside
        placed.push({ kind: lm.kind, name: lm.name, s, pos: g.position.clone(), camera: cam(s, side, 24, 3) });
        break;
      }
    }
  }

  // ------------------------------------------------------------------ finish arch at the Big C
  {
    const s1 = route.length - 4;
    const p = route.pointAt(s1), t = route.tangentAt(s1);
    const arch = new THREE.Group();
    const red = lam({ color: 0x1e40c8 });
    for (const sx of [-1, 1]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 6.5, 10), red); leg.position.set(sx * (half + 1.2), 3.25, 0); arch.add(leg); }
    const face = lam({ map: sign('FINISH · CHALONG', { bg: '#1e40c8', fg: '#ffd400', w: 1024, h: 160 }) });
    const top = new THREE.Mesh(new THREE.BoxGeometry(route.width + 3.6, 1.6, 1.0), [red, red, red, red, face, face]); top.position.y = 6.6; arch.add(top);
    arch.position.copy(p); arch.rotation.y = Math.atan2(t.x, t.z) + Math.PI;
    group.add(arch);
    const line = new THREE.Mesh(new THREE.PlaneGeometry(route.width, 0.8), lam({ map: chequer() }));
    line.rotation.x = -Math.PI / 2; line.rotation.z = -Math.atan2(t.x, t.z); line.position.set(p.x, p.y + 0.09, p.z); group.add(line);
    placed.push({ kind: 'finish', name: 'Finish', s: s1, pos: p.clone(), camera: { from: route.pointAt(s1 - 30).setY(p.y + 4), to: p.clone().setY(p.y + 3) } });
  }
  return { group, placed };
}

export const landmarkSkip = (d: GameData, route: Route): { x: number; z: number; r: number }[] =>
  d.world.landmarks.filter((l: Landmark) => l.kind === 'seven_eleven' || l.kind === 'big_c' || l.kind === 'big_buddha')
    .map((l) => {
      if (l.kind === 'big_buddha') return { x: l.x, z: l.z, r: 55 };
      const s = Math.min(route.length - 5, Math.max(5, l.s));
      const p = route.pointAt(s).addScaledVector(route.rightAt(s), (l.side || 1) * (route.width / 2 + shopOffset(l, route.width / 2)));
      return { x: p.x, z: p.z, r: 11 };
    });

/** Shops sit at their real distance from the road (Chao Fa West is a dual carriageway), but at least 9 m out. */
function shopOffset(l: Landmark, half: number) { return Math.max(9, l.offset - half + 5); }
