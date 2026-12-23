// Traffic and parked vehicles: saloon, hatchback, pickup, minivan, the Phuket tuk tuk, quads and scooters.
import { coatMaterial, painted, type Paint } from './sculpt';
import * as THREE from 'three';
export const VEHICLE_MAT = coatMaterial({ key: 'vehicle', grime: 0.10 });
const kit = (c: number, second = 0xffffff, seat = 0x25211f, metal = 0.25): Paint[] => [[c, 0.24, metal], [0x0b1013, 0.05, 0.5], [0x141416, 0.6], [0x151515, 0.93], [0xa9adb1, 0.3, 0.8], [0xfff3d6, 0.12, 0.1], [0xa3141a, 0.2], [second, 0.3], [seat, 0.65]];
type L = 0 | 1;
export const carGeometry = (c: number, l: L = 0) => painted(`car.${l}`, kit(c));
export const hatchGeometry = (c: number, l: L = 0) => painted(`hatch.${l}`, kit(c));
export const pickupGeometry = (c: number, l: L = 0) => painted(`pickup.${l}`, kit(c));
export const vanGeometry = (c: number, l: L = 0) => painted(`van.${l}`, kit(c));
export const tukTukGeometry = (body: number, trim: number, l: L = 0) => painted(`tuk.${l}`, kit(body, trim, 0x7a1f1f, 0.05));
export const atvGeometry = (c: number, l: L = 0) => painted(`atv.${l}`, kit(c, 0xffffff, 0x141414, 0));
export const parkedScooterGeometry = (c: number, l: L = 0) => painted(`scooter.${l}`, kit(c, 0xffffff, 0x1b1918, 0.1));
/** A scooter with someone riding it, with or without a helmet (as on the real road). */
export function scooterGeometry(c: number, shirt: number, helmet: number | null, skin = 0x9a6641, l: L = 0): THREE.BufferGeometry { return painted(`${helmet === null ? 'scooter_bare' : 'scooter_rider'}.${l}`, [...kit(c, helmet ?? 0x15100c, 0x1b1918, 0.1), [shirt, 0.85], [0x2b3040, 0.85], [skin, 0.55]]); }
