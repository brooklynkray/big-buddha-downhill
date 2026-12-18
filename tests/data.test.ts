import { describe, expect, it } from 'vitest';
import { decodeHeights, HeightGrid } from '../src/core/data';
import { Route } from '../src/core/route';

describe('heightmap decoding', () => {
  it('decodes little-endian uint16 with min and scale', () => {
    const buf = new ArrayBuffer(4);
    const dv = new DataView(buf);
    dv.setUint16(0, 3000, true); dv.setUint16(2, 65535, true);
    const h = decodeHeights(buf, -30, 0.01);
    expect(h[0]).toBeCloseTo(0, 5);
    expect(h[1]).toBeCloseTo(625.35, 3);
  });
  it('samples bilinearly and returns NaN outside', () => {
    const g = new HeightGrid({ file: '', x0: 0, z0: 0, nx: 2, nz: 2, cell: 10 }, Float32Array.from([0, 10, 20, 30]));
    expect(g.sample(5, 5)).toBeCloseTo(15);
    expect(Number.isNaN(g.sample(-1, 0))).toBe(true);
  });
});

describe('route', () => {
  const r = new Route({ width: 8, length: 20, points: [[0, 10, 0, 0], [10, 5, 0, 10], [20, 0, 0, 20]] });
  it('interpolates by arc length', () => {
    const p = r.pointAt(15);
    expect(p.x).toBeCloseTo(15); expect(p.y).toBeCloseTo(2.5);
  });
  it('projects points and reports the side', () => {
    const right = r.project({ x: 5, y: 0, z: 3 } as never);
    expect(right.s).toBeCloseTo(5); expect(right.lateral).toBeCloseTo(3);
    const left = r.project({ x: 5, y: 0, z: -3 } as never);
    expect(left.lateral).toBeCloseTo(-3);
  });
});
