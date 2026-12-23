// The Big Buddha of Phuket, modelled from CC-licensed reference photos (see reference/REFERENCES.md).
// Seated in the earth-touching pose, white marble tiles, lotus base, round colonnaded podium.
// Built facing +z, about 45 m from lotus to tip. Units: metres.
import * as THREE from 'three';
import { concrete, metalRoof } from '../world/textures';
import { art } from '../world/art';
import { model, paintMaterial } from './sculpt';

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

  // --- the statue itself: sculpted (tools/sculpt), clad in white marble tiles
  for (const [lod, near] of [[0, true], [1, false]] as const) { const m = new THREE.Mesh(model(`buddha.${lod}`), marbleSkin()); m.position.y = 9.6; m.castShadow = near; m.receiveShadow = true; m.userData.near = near; m.name = near ? 'buddha-near' : 'buddha-far'; m.visible = near; g.add(m); }

  // royal emblem on the front-left of the lotus base (viewer's right when facing the statue)
  const em = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 8.4), new THREE.MeshStandardMaterial({ map: emblemTexture(), transparent: true, roughness: 0.4, metalness: 0.2 }));
  const ea = 0.5;
  em.position.set(Math.sin(ea) * 17.6, 16.2, Math.cos(ea) * 17.6);
  em.rotation.y = ea; em.rotation.x = -0.2;
  g.add(em);
  return g;
}

let marbleMat: THREE.MeshStandardMaterial | null = null;
/** White Burmese marble laid in small tiles, a touch weathered under the folds. */
function marbleSkin() {
  return marbleMat ??= paintMaterial([[0xeeebe3, 0.34], [0xf3f0e8, 0.30], [0xe6e3db, 0.42], [0xe9e5dc, 0.38]], { key: 'marble', grime: 0.10,
    fragment: `{ vec3 an = abs(normalize(cross(dFdx(vBind), dFdy(vBind)))); vec2 tuv = an.y > .7 ? vBind.xz : an.x > .6 ? vBind.zy : vBind.xy; tuv *= mi == 3 ? 1.1 : 1.6; vec2 id = floor(tuv + vec2(floor(mod(floor(tuv.y), 2.)) * .5, 0.)), f = abs(fract(tuv + vec2(floor(mod(floor(tuv.y), 2.)) * .5, 0.)) - .5); float w = fwidth(tuv.x) + fwidth(tuv.y), j = smoothstep(.5 - .03 - w, .5 - .012, max(f.x, f.y)) * clamp(1.2 - w * 2.2, 0., 1.);
      float t = h21(id); pcol *= .93 + .10 * t; pcol = mix(pcol, vec3(.45, .44, .41), j * (mi == 3 ? .5 : .28)); gRough += j * .4 + (t - .5) * .12; float rain = vn(vec2(vBind.x * .9 + vBind.z * .9, vBind.y * .09)) * vn(vBind.xz * .3 + vBind.y * .05); pcol *= 1. - .28 * smoothstep(.25, .75, rain) * (1.25 - vMat.y); }` });
}

/** The golden seated Buddha on its own platform beside the big one. */
export function buildGoldenBuddha(): THREE.Group {
  const g = new THREE.Group(), gold = paintMaterial([[0xe0a83a, 0.26, 1], [0xe6b046, 0.22, 1], [0xc98f2c, 0.35, 1], [0xd69c34, 0.3, 1]], { key: 'gold', grime: 0.25 }), stone = new THREE.MeshStandardMaterial({ map: art.map.plaster, normalMap: art.nor.plaster, color: 0xe8e0d0, roughness: 0.8 });
  for (const [w, h, y] of [[6.6, 0.5, 0.25], [6, 1.3, 1.1], [6.4, 0.3, 1.85]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), stone); m.position.y = y; m.castShadow = m.receiveShadow = true; g.add(m); }
  const m = new THREE.Mesh(model('buddha.1'), gold); m.scale.setScalar(0.165); m.position.y = 2; m.castShadow = m.receiveShadow = true; g.add(m); return g;
}
