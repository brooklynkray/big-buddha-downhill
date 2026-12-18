// Procedural canvas textures: everything is generated here, so no third-party licences.
import * as THREE from 'three';

function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  return [c, c.getContext('2d')!];
}

function toTex(c: HTMLCanvasElement, repeat = true, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Speckle noise over a base colour. */
function speckle(ctx: CanvasRenderingContext2D, w: number, h: number, base: string, cols: string[], n: number, size: [number, number], seed: number) {
  const r = rng(seed);
  ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = cols[Math.floor(r() * cols.length)];
    ctx.globalAlpha = 0.25 + r() * 0.5;
    const s = size[0] + r() * (size[1] - size[0]);
    ctx.fillRect(r() * w, r() * h, s, s);
  }
  ctx.globalAlpha = 1;
}

const cache = new Map<string, THREE.Texture>();
const memo = <T extends THREE.Texture>(k: string, f: () => T): T => (cache.get(k) as T) ?? (cache.set(k, f()).get(k) as T);

/** Ground detail (multiplied with vertex colour): soft grey-scale noise so vertex colours carry the hue. */
export const groundDetail = () => memo('ground', () => {
  const [c, x] = canvas(256, 256);
  speckle(x, 256, 256, '#d8d8d8', ['#ffffff', '#b0b0b0', '#c8c8c8', '#9a9a9a'], 5000, [1, 3], 7);
  return toTex(c);
});

/** Asphalt with faded lane markings. u across the road (0..1), v along (metres / width). */
export const asphalt = () => memo('asphalt', () => {
  const W = 256, H = 512;
  const [c, x] = canvas(W, H);
  speckle(x, W, H, '#5d5d5b', ['#6e6e6b', '#4a4a48', '#7c7a74', '#3c3c3a'], 9000, [1, 2], 3);
  const r = rng(11);
  // tar snakes / patches
  for (let i = 0; i < 6; i++) {
    x.strokeStyle = 'rgba(25,25,25,0.45)'; x.lineWidth = 2 + r() * 2;
    x.beginPath(); let px = r() * W, py = r() * H; x.moveTo(px, py);
    for (let k = 0; k < 6; k++) { px += (r() - 0.5) * 60; py += r() * 50; x.lineTo(px, py); }
    x.stroke();
  }
  for (let i = 0; i < 5; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '40,40,40' : '110,108,100'},0.35)`; x.fillRect(r() * W * 0.7 + 20, r() * H, 30 + r() * 50, 20 + r() * 60); }
  // dusty edges
  const g = x.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, 'rgba(150,120,85,0.75)'); g.addColorStop(0.07, 'rgba(150,120,85,0)');
  g.addColorStop(0.93, 'rgba(150,120,85,0)'); g.addColorStop(1, 'rgba(150,120,85,0.75)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // faded white edge lines + dashed centre line
  x.fillStyle = 'rgba(235,235,225,0.55)';
  x.fillRect(W * 0.09, 0, 4, H); x.fillRect(W * 0.91 - 4, 0, 4, H);
  x.fillStyle = 'rgba(240,240,230,0.7)';
  x.fillRect(W / 2 - 3, 0, 6, H * 0.45);
  return toTex(c);
});

/** Small square marble tiles (Big Buddha). */
export const marble = () => memo('marble', () => {
  const [c, x] = canvas(256, 256);
  const r = rng(5);
  x.fillStyle = '#c9ccce'; x.fillRect(0, 0, 256, 256);
  const n = 16, s = 256 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = 222 + Math.floor(r() * 30);
    x.fillStyle = `rgb(${v},${v + 1},${v + 3})`;
    x.fillRect(i * s + 1, j * s + 1, s - 2, s - 2);
    if (r() < 0.25) { x.strokeStyle = 'rgba(150,155,160,0.35)'; x.beginPath(); x.moveTo(i * s + r() * s, j * s); x.lineTo(i * s + r() * s, j * s + s); x.stroke(); }
  }
  return toTex(c);
});

/** Robe folds: diagonal soft stripes on marble. */
export const robe = () => memo('robe', () => {
  const [c, x] = canvas(256, 256);
  x.drawImage(marble().image as HTMLCanvasElement, 0, 0);
  for (let i = -256; i < 512; i += 18) {
    const g = x.createLinearGradient(i, 0, i + 18, 0);
    g.addColorStop(0, 'rgba(120,125,130,0)'); g.addColorStop(0.5, 'rgba(120,125,130,0.28)'); g.addColorStop(1, 'rgba(120,125,130,0)');
    x.save(); x.translate(128, 128); x.rotate(-0.5); x.translate(-128, -128);
    x.fillStyle = g; x.fillRect(i, -256, 18, 768); x.restore();
  }
  return toTex(c);
});

export const concrete = () => memo('concrete', () => {
  const [c, x] = canvas(128, 128);
  speckle(x, 128, 128, '#a8a59c', ['#bcb8ae', '#8f8c84', '#9d9a92'], 1800, [1, 3], 9);
  const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(60,55,45,0.25)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return toTex(c);
});

/** Shophouse / house wall: render with grime, windows grid. */
export function wall(base: string, seed = 1, windows = true) {
  return memo(`wall-${base}-${seed}-${windows}`, () => {
    const W = 128, H = 128;
    const [c, x] = canvas(W, H);
    speckle(x, W, H, base, ['rgba(255,255,255,0.4)', 'rgba(0,0,0,0.15)'], 600, [1, 4], seed);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(70,60,40,0.35)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (windows) {
      // one storey per texture height: window + sill
      x.fillStyle = '#2c3a44'; x.fillRect(34, 30, 60, 46);
      x.fillStyle = 'rgba(160,200,220,0.35)'; x.fillRect(38, 34, 24, 38); x.fillRect(66, 34, 24, 38);
      x.fillStyle = 'rgba(255,255,255,0.6)'; x.fillRect(30, 78, 68, 4);
      x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(0, 0, W, 6);
    }
    return toTex(c);
  });
}

/** Ground-floor shop front: roller shutters half up, dark interior. */
export const shopfront = (seed = 1) => memo(`shop-${seed}`, () => {
  const [c, x] = canvas(256, 128);
  const r = rng(seed);
  x.fillStyle = '#222'; x.fillRect(0, 0, 256, 128);
  const up = 40 + r() * 40;
  for (let y = 0; y < up; y += 4) { x.fillStyle = y % 8 ? '#9aa0a3' : '#7d8285'; x.fillRect(0, y, 256, 4); }
  const items = ['#d33', '#3a3', '#33d', '#dd3', '#fa0', '#eee'];
  for (let i = 0; i < 40; i++) { x.fillStyle = items[Math.floor(r() * items.length)]; x.fillRect(r() * 256, up + 10 + r() * (100 - up), 6 + r() * 10, 8 + r() * 10); }
  x.fillStyle = '#666'; x.fillRect(0, 0, 8, 128); x.fillRect(248, 0, 8, 128);
  return toTex(c, false);
});

export const roofTiles = (base = '#b5562e') => memo(`roof-${base}`, () => {
  const [c, x] = canvas(128, 128);
  x.fillStyle = base; x.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 16) { x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(0, y + 13, 128, 3); for (let k = 0; k < 128; k += 16) { x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(k + ((y / 16) % 2) * 8, y, 6, 13); } }
  return toTex(c);
});

export const metalRoof = (base = '#2f7d4f') => memo(`metal-${base}`, () => {
  const [c, x] = canvas(64, 64);
  x.fillStyle = base; x.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 64; i += 8) { x.fillStyle = 'rgba(255,255,255,0.15)'; x.fillRect(i, 0, 2, 64); x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(i + 5, 0, 2, 64); }
  speckle(x, 64, 64, 'rgba(0,0,0,0)', ['rgba(120,60,20,0.5)'], 60, [1, 3], 2);
  return toTex(c);
});

export const thatch = () => memo('thatch', () => {
  const [c, x] = canvas(128, 128);
  x.fillStyle = '#8b6b3d'; x.fillRect(0, 0, 128, 128);
  const r = rng(4);
  for (let i = 0; i < 900; i++) { x.strokeStyle = r() < 0.5 ? '#b08a4f' : '#6e522c'; x.globalAlpha = 0.6; x.beginPath(); const px = r() * 128, py = r() * 128; x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 4, py + 10 + r() * 10); x.stroke(); }
  x.globalAlpha = 1;
  return toTex(c);
});

/** Sign board: text on coloured panel, optional stripes (used for original lookalike shop fascias). */
export function sign(text: string, opts: { bg: string; fg: string; stripes?: string[]; w?: number; h?: number; font?: string; sub?: string; border?: string } ) {
  const key = `sign-${text}-${JSON.stringify(opts)}`;
  return memo(key, () => {
    const w = opts.w ?? 512, h = opts.h ?? 128;
    const [c, x] = canvas(w, h);
    x.fillStyle = opts.bg; x.fillRect(0, 0, w, h);
    if (opts.stripes) {
      const sh = h / (opts.stripes.length + 3);
      opts.stripes.forEach((s, i) => { x.fillStyle = s; x.fillRect(0, h - sh * (opts.stripes!.length - i) - sh * 0.4, w, sh * 0.8); });
    }
    if (opts.border) { x.strokeStyle = opts.border; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); }
    x.fillStyle = opts.fg;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    const fs = Math.floor(h * (opts.sub ? 0.38 : 0.5));
    x.font = opts.font ?? `900 ${fs}px "Trebuchet MS", "Noto Sans Thai", "Leelawadee UI", Thonburi, sans-serif`;
    const textY = opts.stripes ? h * 0.32 : opts.sub ? h * 0.38 : h / 2;
    let size = fs;
    while (x.measureText(text).width > w * 0.92 && size > 10) { size -= 2; x.font = `900 ${size}px "Trebuchet MS", "Noto Sans Thai", "Leelawadee UI", Thonburi, sans-serif`; }
    x.fillText(text, w / 2, textY);
    if (opts.sub) { x.font = `700 ${Math.floor(h * 0.2)}px "Trebuchet MS", "Noto Sans Thai", "Leelawadee UI", Thonburi, sans-serif`; x.fillText(opts.sub, w / 2, h * 0.78); }
    return toTex(c, false);
  });
}

/** Leaf cluster with alpha (palm fronds / banana leaves).
 *  Built as a DataTexture with green behind the alpha, so mipmaps don't bleed black into distant palms. */
export const frond = () => memo('frond', () => {
  const [, x] = canvas(128, 256);
  x.clearRect(0, 0, 128, 256);
  x.strokeStyle = '#5b6b2a'; x.lineWidth = 4; x.beginPath(); x.moveTo(64, 256); x.quadraticCurveTo(70, 128, 64, 0); x.stroke();
  for (let y = 8; y < 250; y += 7) {
    const len = 56 * Math.sin((y / 256) * Math.PI) + 6;
    for (const sx of [-1, 1]) {
      x.strokeStyle = y % 14 ? '#3f7a2b' : '#4f8f33'; x.lineWidth = 5;
      x.beginPath(); x.moveTo(64, y); x.lineTo(64 + sx * len, y + 22); x.stroke();
    }
  }
  const img = x.getImageData(0, 0, 128, 256);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 128) { d[i] = 63; d[i + 1] = 110; d[i + 2] = 40; }
  // canvas rows go top-down; flip so v=0 is the bottom like a normal texture
  const flipped = new Uint8Array(d.length);
  for (let r = 0; r < 256; r++) flipped.set(d.subarray(r * 512, r * 512 + 512), (255 - r) * 512);
  const t = new THREE.DataTexture(flipped, 128, 256, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
});

/** Soft round blob for tree canopies seen from afar (alpha). */
export const cloud = () => memo('cloud', () => {
  const [c, x] = canvas(256, 128);
  const r = rng(21);
  for (let i = 0; i < 26; i++) {
    const px = 40 + r() * 176, py = 50 + r() * 40 - Math.abs(px - 128) * 0.15, rad = 18 + r() * 26;
    const g = x.createRadialGradient(px, py, 0, px, py, rad);
    g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.6, 'rgba(250,250,252,0.7)'); g.addColorStop(1, 'rgba(240,244,250,0)');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, Math.PI * 2); x.fill();
  }
  const g = x.createLinearGradient(0, 60, 0, 128); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(150,160,175,0.35)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, 256, 128);
  return toTex(c, false);
});

export const chequer = () => memo('chequer', () => {
  const [c, x] = canvas(256, 64);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#fff'; x.fillRect(i * 16, j * 16, 16, 16); }
  return toTex(c, false);
});
