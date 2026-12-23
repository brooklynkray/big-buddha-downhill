// Many copies of one model: full detail close by, a simple one further off, nothing at all in the far distance or behind you.
import * as THREE from 'three';
import { detail } from '../core/detail';
const sets: LodSet[] = []; const S = new THREE.Sphere(), F = new THREE.Frustum(), M = new THREE.Matrix4();
export class LodSet {
  readonly group = new THREE.Group(); private near: THREE.InstancedMesh; private far: THREE.InstancedMesh | null; private at: THREE.Vector3[]; private world: THREE.Matrix4 | null = null; private r: number; private shade = [0, 0];
  constructor(near: THREE.BufferGeometry, far: THREE.BufferGeometry | null, mat: THREE.Material, private list: THREE.Matrix4[], private reach = 40, private vanish = 320) {
    const mk = (g: THREE.BufferGeometry, sh: boolean) => { const m = new THREE.InstancedMesh(g, mat, Math.max(1, list.length)); m.frustumCulled = false; m.castShadow = sh; m.receiveShadow = true; m.count = 0; this.group.add(m); return m; };
    this.near = mk(near, true); this.far = far ? mk(far, true) : null; this.at = list.map((m) => new THREE.Vector3().setFromMatrixPosition(m)); if (!near.boundingSphere) near.computeBoundingSphere(); this.r = near.boundingSphere!.radius + near.boundingSphere!.center.length(); sets.push(this);
    // only copies inside the shadowed area are drawn for the sun
    [this.near, this.far].forEach((m, k) => { if (!m) return; let all = 0; m.onBeforeShadow = () => { all = m.count; m.count = this.shade[k]; }; m.onAfterShadow = () => { m.count = all; }; });
  }
  update(cam: THREE.Vector3) {
    if (!this.world) { this.group.updateWorldMatrix(true, false); this.world = this.group.matrixWorld.clone(); for (const p of this.at) p.applyMatrix4(this.world); }
    let a = 0, b = 0; const reach = this.reach * detail.props * detail.ease, vanish = this.vanish * Math.min(1.5, 0.4 + 0.6 * detail.props), R = detail.shadowR + this.r;
    for (const close of [true, false]) { this.list.forEach((m, i) => { const d = this.at[i].distanceTo(cam); if (d > vanish || d < R !== close) return; S.center.copy(this.at[i]); S.radius = this.r + 6; if (!F.intersectsSphere(S)) return; if (d < reach || !this.far) this.near.setMatrixAt(a++, m); else this.far.setMatrixAt(b++, m); }); if (close) this.shade = [a, b]; }
    this.near.count = a; this.near.visible = a > 0; if (a) this.near.instanceMatrix.needsUpdate = true; if (this.far) { this.far.count = b; this.far.visible = b > 0; if (b) this.far.instanceMatrix.needsUpdate = true; }
  }
}
export function updateLodSets(cam: THREE.PerspectiveCamera) { F.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); for (const s of sets) s.update(cam.position); }
