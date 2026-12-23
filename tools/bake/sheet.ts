// Contact sheet of every painted model in the game's own light: ?set=people|things&t=day
import * as THREE from 'three';
import { loadArt, type TimeOfDay } from '../../src/world/art';
import { chooseLight, buildSky, buildLights, aimSun, light } from '../../src/world/sky';
import { Post } from '../../src/core/post';
import { loadSculpt } from '../../src/models/sculpt';
import { personGeometry, OUTFITS, PERSON_MAT, PERSON_TIME } from '../../src/models/person';
import * as A from '../../src/models/animals'; import * as Ve from '../../src/models/vehicles';
const q = new URLSearchParams(location.search), t = (q.get('t') ?? 'day') as TimeOfDay, set = q.get('set') ?? 'people', cv = document.getElementById('c') as HTMLCanvasElement;
const r = new THREE.WebGLRenderer({ canvas: cv, preserveDrawingBuffer: true }); r.shadowMap.enabled = true; chooseLight(t); await Promise.all([loadArt(t), loadSculpt('/art/')]);
const sc = new THREE.Scene(); buildSky(sc, r); const { sun } = buildLights(sc, true); aimSun(sun, new THREE.Vector3()); const S = 7; sun.shadow.camera.left = sun.shadow.camera.bottom = -S; sun.shadow.camera.right = sun.shadow.camera.top = S; sun.shadow.camera.updateProjectionMatrix();
const fl = new THREE.Mesh(new THREE.CircleGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x6a675f, roughness: 0.9 })); fl.receiveShadow = true; sc.add(fl);
type It = [THREE.BufferGeometry, THREE.Material, number, number, number?]; // geometry, material, camera distance, look height, stride
const people: It[] = [...OUTFITS.tourist, ...OUTFITS.local, ...OUTFITS.monk].slice(0, 16).map((o, i) => [personGeometry(o), PERSON_MAT, 2.9, 0.9, i % 4 === 3 ? 2.4 : i % 2 ? 1 : 0]);
const V = Ve.VEHICLE_MAT, things: It[] = [[A.elephantGeometry(), A.ANIMAL_MAT, 7, 1.6], [A.tigerGeometry(), A.ANIMAL_MAT, 6, 1.5], [A.dogGeometry(0xb98a55, 0x3a2a1c), A.ANIMAL_MAT, 1.5, 0.4], [A.rabbitGeometry(), A.ANIMAL_MAT, 1.2, 0.3], [Ve.carGeometry(0xb3202a), V, 6.5, 0.7], [Ve.hatchGeometry(0xf2f2f2), V, 6, 0.7], [Ve.pickupGeometry(0x2d4a6d), V, 7.5, 0.9], [Ve.vanGeometry(0xb8bcc2), V, 7.5, 1], [Ve.tukTukGeometry(0xd32f2f, 0xffd400), V, 6, 1.1], [Ve.atvGeometry(0x2e7d32), V, 3, 0.6], [Ve.parkedScooterGeometry(0x1e88e5), V, 2.8, 0.6], [Ve.scooterGeometry(0xe0218a, 0xf4f4f2, 0xffffff), V, 3, 0.9], [Ve.scooterGeometry(0x222222, 0x2a9d8f, null), V, 3, 0.9], [Ve.tukTukGeometry(0x1e88e5, 0xffffff), V, 6, 1.1], [Ve.carGeometry(0x1c1c1c, 1), V, 6.5, 0.7], [personGeometry(OUTFITS.tourist[0], 1), PERSON_MAT, 2.9, 0.9, 1]];
const list = set === 'people' ? people : things, W = 480, out = document.createElement('canvas'); out.width = W * 4; out.height = W * 4 * 0.75; const cx = out.getContext('2d')!; r.setSize(W, W * 0.75); const post = new Post(r, 4), cam = new THREE.PerspectiveCamera(40, 4 / 3, 0.05, 2000), y0 = Math.atan2(light.sun.x, light.sun.z); PERSON_TIME.value = 0.4;
list.forEach(([g, m, d, h, w], i) => { const im = new THREE.InstancedMesh(g.clone(), m, 1); im.setMatrixAt(0, new THREE.Matrix4().makeRotationY(y0 - 0.5)); im.castShadow = im.receiveShadow = true; im.geometry.setAttribute('aWalk', new THREE.InstancedBufferAttribute(new Float32Array([i, w ?? 0]), 2)); sc.add(im); const a = y0 + (i % 3 === 2 ? 0.9 : i % 5 === 4 ? 2.4 : 0.15); cam.position.set(Math.sin(a) * d, h + d * 0.18, Math.cos(a) * d); cam.lookAt(0, h, 0); cam.updateMatrixWorld(); post.render(sc, cam, 1); cx.drawImage(cv, (i % 4) * W, Math.floor(i / 4) * W * 0.75); sc.remove(im); });
Object.assign(window, { __files: { [`${set}.png`]: out.toDataURL() }, __done: post.info });
