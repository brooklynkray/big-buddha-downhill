// The scanned materials and skies (CC0, see ATTRIBUTION.md), loaded once before the world is built.
import * as THREE from 'three';
import { detail } from '../core/detail';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';

export type TimeOfDay = 'golden' | 'day' | 'sunset';
const NAMES = ['asphalt', 'plaster', 'tiles', 'metal', 'thatch', 'palmbark', 'bark', 'wood', 'rock', 'concrete'] as const;
export type Surface = (typeof NAMES)[number];

export interface Art {
  map: Record<Surface, THREE.Texture>; nor: Record<Surface, THREE.Texture>;
  ground: THREE.DataArrayTexture; groundN: THREE.DataArrayTexture;
  leaves: THREE.Texture; leavesN: THREE.Texture; sky: THREE.Texture; env: THREE.Texture;
}
export let art: Art;

/** A tall sheet of square layers becomes one array texture, so the ground shader can blend layers without seams. */
function toArray(img: ImageBitmap | HTMLImageElement, srgb: boolean): THREE.DataArrayTexture {
  const w = img.width, layers = Math.round(img.height / w);
  const c = document.createElement('canvas'); c.width = w; c.height = img.height;
  const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(img, 0, 0);
  const t = new THREE.DataArrayTexture(new Uint8Array(x.getImageData(0, 0, w, img.height).data.buffer), w, w, layers);
  t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = Math.max(4, detail.aniso / 2);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

export async function loadArt(time: TimeOfDay, onProgress: (f: number) => void = () => {}): Promise<Art> {
  const tl = new THREE.TextureLoader(); let done = 0; const total = NAMES.length * 2 + 6;
  const tick = <T>(p: Promise<T>) => p.then((v) => { onProgress(++done / total); return v; });
  const tile = (n: string, srgb: boolean) => tick(tl.loadAsync(`./art/${n}.webp`)).then((t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = detail.aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
  });
  const sheet = (n: string, srgb: boolean) => tick(tl.loadAsync(`./art/${n}.webp`)).then((t) => toArray(t.image as HTMLImageElement, srgb));
  const [maps, nors, ground, groundN, leaves, leavesN, sky, env] = await Promise.all([
    Promise.all(NAMES.map((n) => tile(n, true))), Promise.all(NAMES.map((n) => tile(`${n}-n`, false))),
    sheet('ground', true), sheet('ground-n', false), tile('foliage', true), tile('foliage-n', false),
    tile(`sky-${time}`, false), tick(new HDRLoader().loadAsync(`./art/env-${time}.hdr`)),
  ]);
  for (const t of [leaves, leavesN]) { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = Math.max(4, detail.aniso / 2); }
  sky.wrapT = THREE.ClampToEdgeWrapping; sky.generateMipmaps = false; sky.minFilter = THREE.LinearFilter;
  env.mapping = THREE.EquirectangularReflectionMapping;
  const rec = (l: THREE.Texture[]) => Object.fromEntries(NAMES.map((n, i) => [n, l[i]])) as Record<Surface, THREE.Texture>;
  art = { map: rec(maps), nor: rec(nors), ground, groundN, leaves, leavesN, sky, env };
  return art;
}
