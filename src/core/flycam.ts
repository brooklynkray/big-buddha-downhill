// Free-fly debug camera: click to lock the mouse, WASD to move, Q/E down/up, Shift faster.
import * as THREE from 'three';

export class FlyCam {
  private keys = new Set<string>();
  private yaw = 0; private pitch = 0;
  enabled = true;

  constructor(readonly camera: THREE.PerspectiveCamera, dom: HTMLElement) {
    addEventListener('keydown', (e) => this.keys.add(e.code));
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    dom.addEventListener('click', () => { if (this.enabled) dom.requestPointerLock?.(); });
    addEventListener('mousemove', (e) => {
      if (!this.enabled || document.pointerLockElement !== dom) return;
      this.yaw -= e.movementX * 0.0025;
      this.pitch = Math.max(-1.5, Math.min(1.5, this.pitch - e.movementY * 0.0025));
    });
  }

  lookAt(target: THREE.Vector3) {
    const d = target.clone().sub(this.camera.position).normalize();
    this.yaw = Math.atan2(-d.x, -d.z);
    this.pitch = Math.asin(d.y);
  }

  update(dt: number) {
    if (!this.enabled) return;
    this.camera.quaternion.setFromEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
    const v = new THREE.Vector3(
      (this.keys.has('KeyD') ? 1 : 0) - (this.keys.has('KeyA') ? 1 : 0),
      (this.keys.has('KeyE') ? 1 : 0) - (this.keys.has('KeyQ') ? 1 : 0),
      (this.keys.has('KeyS') ? 1 : 0) - (this.keys.has('KeyW') ? 1 : 0),
    );
    const speed = this.keys.has('ShiftLeft') ? 200 : 40;
    v.applyQuaternion(this.camera.quaternion).multiplyScalar(speed * dt);
    this.camera.position.add(v);
  }
}
