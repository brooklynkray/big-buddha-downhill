import * as THREE from 'three';

const canvas = document.getElementById('game') as HTMLCanvasElement;
const hud = document.getElementById('hud')!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
const gl = renderer.getContext();
const dbg = gl.getExtension('WEBGL_debug_renderer_info');
const name = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
hud.textContent = `WebGL2 OK\nRenderer: ${name}`;
(window as unknown as { __renderer: string }).__renderer = String(name);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
camera.position.z = 3;
const cube = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshNormalMaterial());
scene.add(cube);
function frame() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  cube.rotation.x += 0.01; cube.rotation.y += 0.013;
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame();
