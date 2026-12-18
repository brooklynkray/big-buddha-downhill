// The Big Buddha of Phuket, modelled from CC-licensed reference photos (see reference/REFERENCES.md).
// Seated in the earth-touching pose, white marble tiles, lotus base, round colonnaded podium.
// Built facing +z, about 45 m from lotus to tip. Units: metres.
import * as THREE from 'three';
import { marble, robe, concrete, metalRoof } from '../world/textures';

function tileTex(base: THREE.Texture, rx: number, ry: number) { const t = base.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; }

function emblemTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 256; c.height = 384;
  const x = c.getContext('2d')!;
  x.clearRect(0, 0, 256, 384);
  // tiered gold crown on top
  x.fillStyle = '#e0b23a';
  for (let i = 0; i < 5; i++) { const w = 70 - i * 12; x.fillRect(128 - w / 2, 120 - i * 18, w, 16); }
  x.beginPath(); x.moveTo(118, 30); x.lineTo(128, 0); x.lineTo(138, 30); x.fill();
  // oval medallion: red rim, gold ring, blue centre, gold sun
  x.save(); x.translate(128, 250);
  x.fillStyle = '#c8102e'; x.beginPath(); x.ellipse(0, 0, 92, 118, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#f0c75e'; x.beginPath(); x.ellipse(0, 0, 76, 100, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#1f4fa0'; x.beginPath(); x.ellipse(0, 0, 58, 78, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#ffd54a';
  for (let k = 0; k < 16; k++) { x.rotate(Math.PI / 8); x.fillRect(-3, 12, 6, 30); }
  x.beginPath(); x.arc(0, 0, 18, 0, Math.PI * 2); x.fill();
  x.restore();
  x.fillStyle = '#e8a0b0'; x.fillRect(48, 352, 160, 20);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildBigBuddha(): THREE.Group {
  const g = new THREE.Group();
  const marbleM = new THREE.MeshStandardMaterial({ map: tileTex(marble(), 6, 6), roughness: 0.42, metalness: 0.0, color: 0xffffff, emissive: 0x3a3c40 });
  const marbleFine = new THREE.MeshStandardMaterial({ map: tileTex(marble(), 3, 3), roughness: 0.42, color: 0xffffff, emissive: 0x3a3c40 });
  const robeM = new THREE.MeshStandardMaterial({ map: tileTex(robe(), 3, 3), roughness: 0.48, color: 0xffffff, emissive: 0x36383c });
  const greyM = new THREE.MeshStandardMaterial({ map: tileTex(concrete(), 8, 2), roughness: 0.9, color: 0xb9b6ae });
  const greenRoof = new THREE.MeshLambertMaterial({ map: tileTex(metalRoof('#3f8f5a'), 30, 1), side: THREE.DoubleSide });
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
    const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); mesh.scale.set(sx, sy, sz); mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh); return mesh;
  };

  // --- podium: wide terrace, colonnaded drum, slab
  add(new THREE.CylinderGeometry(26, 27, 2, 40), greyM, 0, 1, 0);
  add(new THREE.CylinderGeometry(27.6, 27.6, 0.9, 40, 1, true), greenRoof, 0, 2.3, 0);
  add(new THREE.CylinderGeometry(15.5, 15.5, 6, 32), new THREE.MeshStandardMaterial({ color: 0xd8d4cb, roughness: 0.9 }), 0, 5, 0);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    add(new THREE.CylinderGeometry(0.75, 0.75, 6, 8), greyM, Math.cos(a) * 18.5, 5, Math.sin(a) * 18.5);
  }
  add(new THREE.CylinderGeometry(20, 19.5, 1.6, 40), greyM, 0, 8.8, 0);
  add(new THREE.CylinderGeometry(20.3, 20.3, 0.6, 40, 1, true), greenRoof, 0, 9.4, 0);

  // --- lotus base: bowl + two rows of big rounded petals
  const bowlPts = [new THREE.Vector2(0, 0), new THREE.Vector2(16.5, 0), new THREE.Vector2(17.5, 1.4), new THREE.Vector2(16, 5.5), new THREE.Vector2(14, 9.5), new THREE.Vector2(14.2, 10.6), new THREE.Vector2(0, 10.6)];
  add(new THREE.LatheGeometry(bowlPts, 40), marbleM, 0, 9.6, 0);
  const petal = new THREE.SphereGeometry(1, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  for (let row = 0; row < 2; row++) {
    const n = row ? 16 : 14, R = row ? 14.6 : 16.4, y = row ? 15.0 : 10.6, w = row ? 3.0 : 3.6, h = row ? 5.6 : 5.4;
    for (let i = 0; i < n; i++) {
      const a = ((i + (row ? 0.5 : 0)) / n) * Math.PI * 2;
      const m = add(petal, marbleFine, Math.sin(a) * R, y, Math.cos(a) * R, w, h, 1.4);
      m.rotation.set(-0.35, a, 0, 'YXZ');
      m.rotation.order = 'YXZ'; m.rotation.y = a; m.rotation.x = 0.35;
    }
  }
  add(new THREE.CylinderGeometry(14.2, 14.6, 1.4, 40), marbleM, 0, 20.8, 0);

  // --- seated figure (faces +z). Its right side is -x.
  const Y0 = 21.4;
  add(new THREE.SphereGeometry(1, 28, 14), robeM, 0, Y0 + 2.4, 1.6, 13.8, 3.6, 8.4);             // crossed legs
  add(new THREE.SphereGeometry(1, 16, 12), robeM, -10.6, Y0 + 2.4, 5.0, 3.8, 3.0, 3.8);           // right knee
  add(new THREE.SphereGeometry(1, 16, 12), robeM, 10.6, Y0 + 2.4, 5.0, 3.8, 3.0, 3.8);            // left knee
  add(new THREE.SphereGeometry(1, 12, 10), marbleFine, 4.0, Y0 + 3.4, 7.2, 2.4, 1.0, 1.5);         // right foot on left thigh (sole up)
  // robe panel falling over the front of the base
  const panel = add(new THREE.CylinderGeometry(4.6, 6.8, 11, 18, 1, true, -Math.PI / 2.6, Math.PI / 1.3), robeM, 0, Y0 - 3.6, 10.4);
  panel.rotation.x = 0.16;
  (panel.material as THREE.Material).side = THREE.DoubleSide;
  // torso and shoulders
  const torsoPts = [[0, 0], [7.2, 0], [7.4, 2], [7.0, 6], [7.4, 11], [8.2, 15], [7.6, 17.2], [5.4, 18.6], [2.6, 19.2], [0, 19.3]].map(([r, y]) => new THREE.Vector2(r, y));
  add(new THREE.LatheGeometry(torsoPts, 28), robeM, 0, Y0 + 1.5, -0.4, 1, 1, 0.66);
  add(new THREE.SphereGeometry(1, 14, 10), robeM, 6.9, Y0 + 17.6, -0.4, 2.9, 2.2, 3.0);           // left shoulder (robed)
  add(new THREE.SphereGeometry(1, 14, 10), marbleFine, -6.9, Y0 + 17.6, -0.4, 2.8, 2.1, 2.9);     // right shoulder (bare)
  add(new THREE.SphereGeometry(1, 10, 8), robeM, 5.2, Y0 + 18.6, 2.6, 1.3, 1.1, 0.6);             // flower knot on the left shoulder
  // arms: right hangs over the knee touching the earth, left rests palm up in the lap
  const limb = (a: THREE.Vector3, b: THREE.Vector3, r1: number, r2: number, m: THREE.Material) => {
    const L = a.distanceTo(b);
    const mesh = add(new THREE.CylinderGeometry(r2, r1, L, 12), m);
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    return mesh;
  };
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, Y0 + y, z);
  limb(V(-7.6, 17.2, -0.2), V(-10.0, 9.4, 2.8), 2.5, 2.1, marbleFine);
  limb(V(-10.0, 9.4, 2.8), V(-10.6, 3.6, 7.6), 2.1, 1.5, marbleFine);
  add(new THREE.SphereGeometry(1, 10, 8), marbleFine, -10.7, Y0 + 2.2, 8.4, 1.4, 2.2, 0.9);        // right hand over the knee
  limb(V(7.6, 17.2, -0.2), V(9.4, 9.6, 2.4), 2.6, 2.2, robeM);
  limb(V(9.4, 9.6, 2.4), V(3.0, 5.0, 6.0), 2.1, 1.5, robeM);
  add(new THREE.SphereGeometry(1, 10, 8), marbleFine, 1.4, Y0 + 4.8, 6.2, 2.4, 0.8, 1.6);          // left hand palm up in the lap
  // neck and head
  add(new THREE.CylinderGeometry(2.3, 2.6, 2.6, 16), marbleFine, 0, Y0 + 21.6, -0.2);
  add(new THREE.SphereGeometry(1, 24, 18), marbleFine, 0, Y0 + 26.2, 0, 4.1, 5.0, 4.4);
  // ears with long lobes
  for (const sx of [-1, 1]) add(new THREE.BoxGeometry(0.7, 5.6, 1.5), marbleFine, sx * 4.15, Y0 + 25.2, -0.2);
  // face: brow, nose, closed eyes, lips
  add(new THREE.BoxGeometry(5.0, 0.35, 0.8), marbleFine, 0, Y0 + 27.6, 3.9);
  add(new THREE.BoxGeometry(0.9, 2.4, 1.2), marbleFine, 0, Y0 + 26.0, 4.2).rotation.x = 0.15;
  const lid = new THREE.MeshStandardMaterial({ color: 0x8e959c, roughness: 0.7 });
  for (const sx of [-1, 1]) add(new THREE.BoxGeometry(1.5, 0.22, 0.4), lid, sx * 1.6, Y0 + 26.9, 4.05).rotation.z = sx * 0.12;
  add(new THREE.BoxGeometry(1.7, 0.3, 0.4), lid, 0, Y0 + 24.4, 4.1);
  // hair curls (many small bumps on the upper head) + top knot + flame point
  const curl = new THREE.SphereGeometry(0.42, 6, 5);
  const curls = new THREE.InstancedMesh(curl, marbleFine, 260);
  const m4 = new THREE.Matrix4();
  let n = 0;
  for (let ring = 0; ring < 10 && n < 260; ring++) {
    const phi = 0.12 + ring * 0.13; // from the crown downwards
    const count = Math.floor(8 + Math.sin(phi) * 34);
    for (let k = 0; k < count && n < 260; k++) {
      const th = (k / count) * Math.PI * 2;
      const x = Math.sin(phi) * Math.cos(th) * 4.15, y = Math.cos(phi) * 5.05, z = Math.sin(phi) * Math.sin(th) * 4.45;
      if (z > 2.6 && y < 2.6) continue; // keep the forehead clear
      m4.makeTranslation(x, Y0 + 26.2 + y, z); curls.setMatrixAt(n++, m4);
    }
  }
  curls.count = n; curls.castShadow = true; g.add(curls);
  add(new THREE.SphereGeometry(1, 16, 12), marbleFine, 0, Y0 + 31.4, -0.2, 2.4, 2.2, 2.4);
  add(new THREE.ConeGeometry(0.9, 4.2, 10), marbleFine, 0, Y0 + 35.3, -0.2);

  // royal emblem on the front-left of the lotus base (viewer's right when facing the statue)
  const em = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 8.4), new THREE.MeshStandardMaterial({ map: emblemTexture(), transparent: true, roughness: 0.4, metalness: 0.2 }));
  const ea = 0.5;
  em.position.set(Math.sin(ea) * 17.6, 16.2, Math.cos(ea) * 17.6);
  em.rotation.y = ea; em.rotation.x = -0.2;
  g.add(em);
  return g;
}

/** Smaller golden seated Buddha on its own platform (stands near the big statue). */
export function buildGoldenBuddha(): THREE.Group {
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0xe3b23c, metalness: 0.8, roughness: 0.3 });
  const plinth = new THREE.MeshStandardMaterial({ color: 0xe8e2d4, roughness: 0.8 });
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => { const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); mesh.scale.set(sx, sy, sz); mesh.castShadow = true; g.add(mesh); };
  add(new THREE.BoxGeometry(6, 2, 6), plinth, 0, 1, 0);
  add(new THREE.SphereGeometry(1, 14, 10), gold, 0, 2.9, 0.4, 2.3, 0.9, 1.6);
  add(new THREE.SphereGeometry(1, 14, 10), gold, 0, 4.6, 0, 1.4, 2.0, 1.0);
  add(new THREE.SphereGeometry(1, 12, 10), gold, 0, 7.2, 0, 0.8, 0.95, 0.85);
  add(new THREE.ConeGeometry(0.25, 1.3, 8), gold, 0, 8.6, 0);
  return g;
}
