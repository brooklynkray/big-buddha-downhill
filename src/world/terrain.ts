// Terrain meshes from the heightmaps.
import * as THREE from 'three';
import type { HeightGrid } from '../core/data';

export interface TerrainOptions {
  color: (x: number, y: number, z: number, slope: number, out: THREE.Color) => void;
  /** Push vertices down inside this rectangle (used to tuck the far layer under the near one). */
  hole?: { x0: number; z0: number; x1: number; z1: number; drop: number };
  step?: number;
  material?: THREE.Material;
}

export function buildTerrain(grid: HeightGrid, opts: TerrainOptions): THREE.Mesh {
  const { x0, z0, nx, nz, cell } = grid.layer;
  const step = opts.step ?? 1;
  const cols = Math.floor((nx - 1) / step) + 1, rows = Math.floor((nz - 1) / step) + 1;
  const pos = new Float32Array(cols * rows * 3);
  const col = new Float32Array(cols * rows * 3);
  const uv = new Float32Array(cols * rows * 2);
  const c = new THREE.Color();
  const H = (i: number, j: number) => grid.h[Math.min(j, nz - 1) * nx + Math.min(i, nx - 1)];
  for (let r = 0; r < rows; r++) {
    for (let q = 0; q < cols; q++) {
      const i = q * step, j = r * step;
      const x = x0 + i * cell, z = z0 + j * cell;
      let y = H(i, j);
      if (opts.hole && x > opts.hole.x0 && x < opts.hole.x1 && z > opts.hole.z0 && z < opts.hole.z1) y -= opts.hole.drop;
      const k = (r * cols + q) * 3;
      pos[k] = x; pos[k + 1] = y; pos[k + 2] = z;
      uv[(r * cols + q) * 2] = x / 9; uv[(r * cols + q) * 2 + 1] = z / 9;
      const dx = (H(i + 1, j) - H(Math.max(i - 1, 0), j)) / (2 * cell);
      const dz = (H(i, j + 1) - H(i, Math.max(j - 1, 0))) / (2 * cell);
      opts.color(x, y, z, Math.hypot(dx, dz), c);
      col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b;
    }
  }
  const idx = new Uint32Array((cols - 1) * (rows - 1) * 6);
  let n = 0;
  for (let r = 0; r < rows - 1; r++) {
    for (let q = 0; q < cols - 1; q++) {
      const a = r * cols + q, b = a + 1, d = a + cols, e = d + 1;
      idx[n++] = a; idx[n++] = d; idx[n++] = b;
      idx[n++] = b; idx[n++] = d; idx[n++] = e;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, opts.material ?? new THREE.MeshLambertMaterial({ vertexColors: true }));
  m.receiveShadow = true;
  return m;
}
