// Elephants, the tiger statue, café rabbits and soi dogs.
import { coatMaterial, painted } from './sculpt';
import * as THREE from 'three';
export const ANIMAL_MAT = coatMaterial({ key: 'animal', grime: 0.35 });
const PINK = new THREE.Color(0xa88376);
/** Asian elephant, about 2.6 m at the shoulder, with the freckled pink skin they get on the trunk and ears. */
export const elephantGeometry = (lod: 0 | 1 = 0) => painted(`elephant.${lod}`, [[0x6a625b, 0.92], [0xb89a8e, 0.8], [0xd8ceb8, 0.5], [0x160f0b, 0.15]], (x, y, z, m, c) => { if (m) return; const ear = Math.abs(x) > 0.55 && z > 0.6 && y > 1.7, k = (z > 1.95 && y > 1.2 ? 0.28 : ear ? 0.22 : 0) * (0.5 + 0.5 * Math.sin(x * 41 + y * 57) * Math.sin(y * 33 + z * 47)); c.lerp(PINK, k); c.multiplyScalar(y < 0.6 ? 0.8 : 1); });
export const tigerGeometry = (lod: 0 | 1 = 0) => painted(`tiger.${lod}`, [[0xd07a24, 0.45], [0xf0e8da, 0.5], [0x15110d, 0.3], [0xb3aa9a, 0.85]], (x, y, z, m, c) => { if (m) return; const h = y - 1.2; if (h < 0.78 + Math.abs(x) * 0.4 && Math.abs(x) < 0.16 && h > 0.6) c.set(0xf0e8da); if (z > 1.42 && h < 1.5) c.set(0xf0e8da); const s = Math.sin(z * 15 + Math.sin(h * 6 + x * 4) * 1.6 + (h < 0.7 ? h * 16 : 0)); if (s > 0.55) c.set(0x17120e); });
export const rabbitGeometry = (c = 0xeeebe4) => painted('rabbit.0', [[c, 0.95], [c, 0.95], [c, 0.95], [0x1a0f0c, 0.15]]);
export const dogGeometry = (base: number, patch: number) => painted('dog.0', [[base, 0.95], [base, 0.95], [base, 0.95], [0x0d0a09, 0.2]], (x, y, z, m, c) => { if (m) return; if (Math.sin(x * 13 + 1) + Math.sin(y * 9 + z * 11) > 0.9) c.set(patch); if (y < 0.08 || (z > 0.1 && Math.abs(x) < 0.05 && y < 0.55)) c.lerp(new THREE.Color(0xe8dcc4), 0.6); });
