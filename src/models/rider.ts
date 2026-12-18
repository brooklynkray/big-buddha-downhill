// Low-poly downhill MTB + rider, built facing +z. Late-PS2 style: chunky shapes, flat shading.
import * as THREE from 'three';

export interface RiderColours { jersey: number; pants: number; helmet: number; frame: number; accent: number }

export interface RiderModel {
  root: THREE.Group;        // yaw
  body: THREE.Group;        // lean + pitch
  wheels: THREE.Object3D[];
  crank: THREE.Object3D;
  legs: [THREE.Object3D, THREE.Object3D];
  torso: THREE.Object3D;
}

const mat = (c: number, rough = 0.7) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, flatShading: true });

function tube(a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material): THREE.Mesh {
  const len = a.distanceTo(b);
  const g = new THREE.CylinderGeometry(r, r, len, 6);
  const mesh = new THREE.Mesh(g, m);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return mesh;
}

export function buildRider(c: RiderColours): RiderModel {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const frameM = mat(c.frame, 0.4), black = mat(0x1a1a1a, 0.9), metal = mat(0x999999, 0.3);
  const jersey = mat(c.jersey), pants = mat(c.pants), skin = mat(0xc58c5c), helmet = mat(c.helmet, 0.35), accent = mat(c.accent);

  const R = 0.36; // 29er-ish wheel radius
  const wb = 1.22;
  const wheels: THREE.Object3D[] = [];
  for (const z of [-wb / 2, wb / 2]) {
    const w = new THREE.Group();
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(R - 0.04, 0.055, 6, 18), black);
    tyre.rotation.y = Math.PI / 2;
    w.add(tyre);
    for (let k = 0; k < 3; k++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.02, (R - 0.06) * 2, 0.02), metal);
      sp.rotation.x = (k * Math.PI) / 3;
      w.add(sp);
    }
    w.position.set(0, R, z);
    body.add(w); wheels.push(w);
  }
  // frame (downhill bike: slack, long fork, rear shock)
  const bb = new THREE.Vector3(0, 0.38, -0.05);
  const head = new THREE.Vector3(0, 0.95, 0.42);
  const seat = new THREE.Vector3(0, 0.9, -0.22);
  const rearAx = new THREE.Vector3(0, R, -wb / 2), frontAx = new THREE.Vector3(0, R, wb / 2);
  body.add(tube(bb, head, 0.045, frameM), tube(bb, seat, 0.04, frameM), tube(seat, head, 0.035, frameM));
  body.add(tube(bb, rearAx.clone().setX(0.06), 0.025, frameM), tube(bb, rearAx.clone().setX(-0.06), 0.025, frameM));
  body.add(tube(seat, rearAx.clone().setX(0.06), 0.022, frameM), tube(seat, rearAx.clone().setX(-0.06), 0.022, frameM));
  body.add(tube(head.clone().add(new THREE.Vector3(0.07, 0.1, 0)), frontAx.clone().setX(0.07), 0.03, metal));
  body.add(tube(head.clone().add(new THREE.Vector3(-0.07, 0.1, 0)), frontAx.clone().setX(-0.07), 0.03, metal));
  const shock = tube(new THREE.Vector3(0, 0.55, -0.05), new THREE.Vector3(0, 0.82, -0.18), 0.04, accent);
  body.add(shock);
  const bars = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.035, 0.035), black);
  bars.position.set(0, 1.12, 0.36); body.add(bars);
  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.26), black);
  saddle.position.set(0, 0.94, -0.25); body.add(saddle);
  const crank = new THREE.Group();
  crank.position.copy(bb);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.17), metal);
  arm.position.x = 0; crank.add(arm);
  body.add(crank);

  // rider: standing attack position
  const torso = new THREE.Group();
  torso.position.set(0, 1.25, -0.08);
  torso.rotation.x = 0.85;
  const chest = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.62, 0.24), jersey);
  chest.position.y = 0.28; torso.add(chest);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.12), accent);
  pack.position.set(0, 0.32, -0.17); torso.add(pack);
  const headG = new THREE.Group(); headG.position.y = 0.72; torso.add(headG);
  const lid = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), helmet); lid.scale.set(1, 1.05, 1.2); headG.add(lid);
  const chin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.12), helmet); chin.position.set(0, -0.12, 0.13); headG.add(chin);
  const goggles = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.06), mat(0xffb000, 0.1)); goggles.position.set(0, 0, 0.18); headG.add(goggles);
  const peak = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.14), helmet); peak.position.set(0, 0.1, 0.2); peak.rotation.x = -0.25; headG.add(peak);
  headG.rotation.x = -0.75;
  for (const sx of [-1, 1]) {
    const arm = tube(new THREE.Vector3(sx * 0.22, 0.5, 0.05), new THREE.Vector3(sx * 0.33, 0.25, 0.5), 0.055, jersey);
    torso.add(arm);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), skin);
    hand.position.set(sx * 0.33, 0.24, 0.52); torso.add(hand);
  }
  body.add(torso);
  const legs: [THREE.Object3D, THREE.Object3D] = [new THREE.Group(), new THREE.Group()];
  legs.forEach((leg, i) => {
    const sx = i === 0 ? -0.11 : 0.11;
    leg.position.set(sx, 1.18, -0.12);
    const thigh = tube(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.4, 0.25), 0.075, pants);
    const shin = tube(new THREE.Vector3(0, -0.4, 0.25), new THREE.Vector3(0, -0.78, 0.08), 0.06, pants);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.22), black);
    shoe.position.set(0, -0.8, 0.12);
    leg.add(thigh, shin, shoe);
    body.add(leg);
  });
  root.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; } });
  return { root, body, wheels, crank, legs, torso };
}

export function poseRider(m: RiderModel, yaw: number, lean: number, pitch: number, spin: number, pedal: number, tuck: boolean) {
  m.root.rotation.y = yaw;
  m.body.rotation.set(pitch, 0, lean, 'YXZ');
  for (const w of m.wheels) w.rotation.x = spin;
  m.crank.rotation.x = pedal;
  m.legs[0].rotation.x = Math.sin(pedal) * 0.35;
  m.legs[1].rotation.x = Math.sin(pedal + Math.PI) * 0.35;
  m.torso.rotation.x = tuck ? 1.15 : 0.85;
  m.torso.position.y = tuck ? 1.12 : 1.25;
}
