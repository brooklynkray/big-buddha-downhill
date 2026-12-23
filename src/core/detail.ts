// How much of everything a device is asked to draw. PCs get Ultra or High, phones and tablets get Smooth or Sharp, and Low is there for anything that struggles.
export type Level = 'ultra' | 'high' | 'smooth' | 'sharp' | 'low';
export interface Detail {
  level: Level; label: string;
  /** nice materials: photographed normals and soft leaf edges (everything but Low) */ fine: boolean;
  /** pixels per screen point, at most and at least */ ratio: number; ratioMin: number; /** most pixels to draw, in millions: a tablet has far more screen than a phone */ pixels: number; /** draw this much finer than the screen when it is an ordinary one */ over: number; samples: number;
  shadow: number; /** half the width of the shadowed area, metres */ shadowR: number;
  density: number; /** how far full plants, and any plants, are drawn */ plants: number; plantsFar: number; /** one shape per species instead of two */ onePlant: boolean;
  /** side of a terrain tile in cells, and where the coarse version takes over */ tile: number; hills: number;
  /** close-up models of props and people: 1 is normal */ props: number; people: number; crowd: number;
  pack: number; /** rider detail: full body, small parts, any shadow (metres) */ riderNear: number; riderParts: number; riderShade: number; wholeShade: boolean;
  tags: number; /** extra crispness on edges in the finished picture */ crisp: number; glow: number; shafts: number; blur: number; ao: boolean; aniso: number;
}
const high: Detail = { level: 'high', label: 'High', fine: true, ratio: 1.6, ratioMin: 0.6, pixels: 4, over: 1, samples: 4, shadow: 2560, shadowR: 62, density: 1, plants: 1, plantsFar: 2600, onePlant: false, tile: 48, hills: 420, props: 1, people: 260, crowd: 1, pack: 15, riderNear: 13, riderParts: 32, riderShade: 60, wholeShade: true, tags: 6, crisp: 0, glow: 5, shafts: 24, blur: 8, ao: false, aniso: 8 };
export const LEVELS: Record<Level, Detail> = {
  high,
  ultra: { ...high, level: 'ultra', label: 'Ultra', ratio: 2, ratioMin: 0.75, pixels: 8.5, over: 1, shadow: 3072, shadowR: 76, density: 1.6, plants: 1.35, plantsFar: 4200, hills: 900, props: 2, people: 360, pack: 23, riderNear: 34, riderParts: 80, riderShade: 90, tags: 8, crisp: 0.35, shafts: 40, blur: 14, ao: true, aniso: 16 },
  smooth: { ...high, level: 'smooth', label: 'Smooth', ratio: 1.7, ratioMin: 0.8, pixels: 1.5, samples: 2, shadow: 1536, shadowR: 40, density: 0.5, plants: 0.45, plantsFar: 1300, onePlant: true, tile: 96, hills: 170, props: 0.55, people: 110, crowd: 0.8, pack: 11, riderNear: 4, riderParts: 11, riderShade: 22, wholeShade: false, tags: 3, glow: 4, shafts: 0, blur: 5, aniso: 4 },
  sharp: { ...high, level: 'sharp', label: 'Sharp', ratio: 2, ratioMin: 0.8, pixels: 3, samples: 2, shadow: 2048, shadowR: 50, density: 0.65, plants: 0.75, plantsFar: 2200, tile: 96, hills: 260, props: 0.8, people: 170, pack: 11, riderNear: 8, riderParts: 20, riderShade: 35, wholeShade: false, tags: 4, shafts: 16, blur: 6 },
  low: { ...high, level: 'low', label: 'Low', fine: false, ratio: 0.85, ratioMin: 0.5, pixels: 1.2, samples: 0, shadow: 1024, shadowR: 40, density: 0.4, plants: 0.4, plantsFar: 1000, onePlant: true, tile: 96, hills: 150, props: 0.5, people: 90, crowd: 0.5, pack: 9, riderNear: 0, riderParts: 8, riderShade: 12, wholeShade: false, tags: 3, glow: 4, shafts: 0, blur: 4, aniso: 4 },
};
/** What the running game was built with, plus a dial the game turns down by itself (1 is everything) when a device falls behind. */
export const detail: Detail & { ease: number } = { ...high, ease: 1 };
export const choices = (touch: boolean): Level[] => (touch ? ['smooth', 'sharp', 'low'] : ['ultra', 'high', 'smooth', 'low']);
export const HINT: Record<Level, string> = { ultra: 'Ultra', high: 'High', smooth: 'Smooth', sharp: 'Sharp (new phones)', low: 'Low (old devices)' };

/** The name of the graphics chip the browser is using, as far as it will say. */
export function chipName(gl: WebGLRenderingContext | WebGL2RenderingContext): string { try { const x = gl.getExtension('WEBGL_debug_renderer_info'); return String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch { return ''; } }
const CARD = /RTX|GTX (?:9[78]|1[06])|Radeon (?:\(TM\) )?RX|\bRX \d{3,4}|Arc\b.*[AB]\d{3}|Apple M\d/i, BUILT_IN = /Intel|UHD|Iris|Radeon(?: \(TM\))? (?:Graphics|Vega|\d{3}M)|Mali|Adreno|SwiftShader|llvmpipe/i;
export const builtIn = (chip: string) => !CARD.test(chip) && BUILT_IN.test(chip);
/** First visit: phones and tablets start on Smooth, a PC with a proper graphics card on Ultra, laptops drawing on the processor's own graphics on Smooth, anything unknown on High. */
export const firstChoice = (touch: boolean, chip: string): Level => (touch ? 'smooth' : CARD.test(chip) ? 'ultra' : BUILT_IN.test(chip) ? 'smooth' : 'high');
export const ABOUT: Record<Level, string> = {
  ultra: 'For a PC with its own graphics card. 23 rivals, the thickest jungle, soft shading and the longest views.', high: 'For most gaming PCs. 15 rivals and full detail.',
  smooth: 'Puts a steady 60 frames a second first. Best for phones, tablets and everyday laptops.', sharp: 'For newer phones and tablets. A finer picture and thicker jungle.', low: 'For old devices that struggle with everything else.',
};

export function start(level: Level) {
  Object.assign(detail, LEVELS[level], { ease: 1 });
  // for measuring: ?set=density:1,ao:0 changes single settings
  for (const x of (new URLSearchParams(location.search).get('set') ?? '').split(',')) { const [k, v] = x.split(':'), d = detail as unknown as Record<string, number | boolean>; if (k in d && v !== undefined && Number.isFinite(+v)) d[k] = typeof d[k] === 'boolean' ? !!+v : +v; }
}
