// Contact sheet: draws every top-level part of a glTF model with its colour only, so parts can be picked for baking.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
const id = new URLSearchParams(location.search).get('m')!;
const T = 300;
const gltf = await new GLTFLoader().loadAsync(`/src-models/${id}/${id}.gltf`);
const parts = gltf.scene.children.length === 1 && !(gltf.scene.children[0] as THREE.Mesh).isMesh ? gltf.scene.children[0].children : gltf.scene.children;
const n = parts.length, cols = Math.min(6, n);
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setSize(cols * T, Math.ceil(n / cols) * T); document.body.appendChild(r.domElement); document.body.style.margin = '0';
r.setScissorTest(true); r.setClearColor(0x888888);
const info: unknown[] = [];
const all = [...parts];
all.forEach((p, i) => {
  const sc = new THREE.Scene(); sc.add(p); p.position.set(0, 0, 0);
  let tris = 0;
  p.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const s = m.material as THREE.MeshStandardMaterial; tris += (m.geometry.index?.count ?? 0) / 3; m.material = new THREE.MeshBasicMaterial({ map: s.map, alphaTest: s.alphaTest || (s.transparent ? 0.4 : 0), side: 2, name: s.name }); });
  const b = new THREE.Box3().setFromObject(p), c = b.getCenter(new THREE.Vector3()), z = b.getSize(new THREE.Vector3()), h = Math.max(z.x, z.y) / 2 * 1.03;
  const cam = new THREE.OrthographicCamera(-h, h, h, -h, 0.01, 1000); cam.position.set(c.x, c.y, c.z + 100); cam.lookAt(c);
  const x = (i % cols) * T, y = Math.floor(i / cols) * T; const H = Math.ceil(n / cols) * T;
  r.setViewport(x, H - y - T, T, T); r.setScissor(x, H - y - T, T, T); r.render(sc, cam);
  info.push([i, p.name, tris, z.toArray().map((v) => +v.toFixed(2)).join('x')]);
});
Object.assign(window, { __done: info });
