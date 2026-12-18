// Chase camera with speed-driven FOV and shake.
import * as THREE from 'three';
import type { Bike } from './bike';

export class ChaseCam {
  private pos = new THREE.Vector3();
  private look = new THREE.Vector3();
  private init = false;
  shake = 0;

  constructor(readonly camera: THREE.PerspectiveCamera) {}

  update(dt: number, b: Bike, groundAt: (x: number, z: number) => number) {
    const sp = b.speed;
    const back = 5.2 + sp * 0.06, up = 2.1 + sp * 0.02;
    const want = new THREE.Vector3(b.pos.x - b.fwd.x * back, b.pos.y + up, b.pos.z - b.fwd.z * back);
    const g = groundAt(want.x, want.z);
    if (want.y < g + 1.2) want.y = g + 1.2;
    const wantLook = new THREE.Vector3(b.pos.x + b.fwd.x * 6, b.pos.y + 1.1, b.pos.z + b.fwd.z * 6);
    if (!this.init) { this.pos.copy(want); this.look.copy(wantLook); this.init = true; }
    const k = 1 - Math.exp(-dt * 7);
    this.pos.lerp(want, k);
    this.look.lerp(wantLook, 1 - Math.exp(-dt * 12));
    this.camera.position.copy(this.pos);
    const amp = (this.shake + Math.max(0, sp - 12) * 0.004 + b.offRoad * 0.05) * (b.onGround ? 1 : 0.3);
    this.camera.position.x += (Math.random() - 0.5) * amp;
    this.camera.position.y += (Math.random() - 0.5) * amp;
    this.camera.lookAt(this.look);
    this.camera.rotateZ(-b.lean * 0.25);
    const fov = 68 + Math.min(22, Math.max(0, sp - 6) * 0.9);
    this.camera.fov += (fov - this.camera.fov) * Math.min(1, dt * 3);
    this.camera.updateProjectionMatrix();
    this.shake *= Math.exp(-dt * 6);
  }

  snap() { this.init = false; }
}
