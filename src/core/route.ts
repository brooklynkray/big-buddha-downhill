// Arc-length parameterised road centreline.
import * as THREE from 'three';
import type { RouteData } from './data';

export class Route {
  readonly pts: THREE.Vector3[];
  readonly s: Float64Array;
  readonly length: number;
  readonly width: number;

  constructor(data: RouteData) {
    this.pts = data.points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    this.s = Float64Array.from(data.points.map((p) => p[3]));
    this.length = data.length;
    this.width = data.width;
  }

  private index(s: number): [number, number] {
    const n = this.s.length;
    if (s <= 0) return [0, 0];
    if (s >= this.s[n - 1]) return [n - 2, 1];
    let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (this.s[m] <= s) lo = m; else hi = m; }
    return [lo, (s - this.s[lo]) / (this.s[lo + 1] - this.s[lo])];
  }

  pointAt(s: number, out = new THREE.Vector3()): THREE.Vector3 {
    const [i, t] = this.index(s);
    return out.lerpVectors(this.pts[i], this.pts[i + 1], t);
  }

  /** Unit tangent (horizontal + vertical) at s, smoothed over a few metres. */
  tangentAt(s: number, out = new THREE.Vector3()): THREE.Vector3 {
    const a = this.pointAt(Math.max(0, s - 3)), b = this.pointAt(Math.min(this.length, s + 3));
    return out.subVectors(b, a).normalize();
  }

  /** Horizontal unit vector pointing to the road's right (driving downhill). */
  rightAt(s: number, out = new THREE.Vector3()): THREE.Vector3 {
    const t = this.tangentAt(s);
    return out.set(-t.z, 0, t.x).normalize();
  }

  /** Nearest arc length to a point, searching near a hint for speed. */
  project(p: THREE.Vector3, hint = -1, window = 80): { s: number; lateral: number; dist: number } {
    let bestI = 0, bestD = Infinity;
    const n = this.pts.length;
    let lo = 0, hi = n - 1;
    if (hint >= 0) {
      const [hi0] = this.index(hint);
      lo = Math.max(0, hi0 - window); hi = Math.min(n - 1, hi0 + window);
    }
    for (let i = lo; i <= hi; i++) {
      const q = this.pts[i];
      const d = (q.x - p.x) ** 2 + (q.z - p.z) ** 2;
      if (d < bestD) { bestD = d; bestI = i; }
    }
    // refine on the neighbouring segments
    let best = { s: this.s[bestI], lateral: 0, dist: Math.sqrt(bestD) };
    for (const i of [bestI - 1, bestI]) {
      if (i < 0 || i >= n - 1) continue;
      const a = this.pts[i], b = this.pts[i + 1];
      const abx = b.x - a.x, abz = b.z - a.z;
      const L2 = abx * abx + abz * abz || 1;
      const t = Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.z - a.z) * abz) / L2));
      const cx = a.x + abx * t, cz = a.z + abz * t;
      const d = Math.hypot(p.x - cx, p.z - cz);
      if (d <= best.dist) {
        const L = Math.sqrt(L2);
        const lateral = ((p.x - a.x) * -abz + (p.z - a.z) * abx) / L; // + = right of travel
        best = { s: this.s[i] + t * (this.s[i + 1] - this.s[i]), lateral, dist: d };
      }
    }
    return best;
  }
}
