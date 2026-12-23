// On-screen buttons for phones and tablets. Each finger is tracked separately and can slide between buttons.
export interface TouchState { left: boolean; right: boolean; pedal: boolean; brake: boolean; boost: boolean; bump: boolean; hit: boolean; shout: boolean; pause: boolean; stick: boolean; stickX: number; stickY: number }

export const touch: TouchState = { left: false, right: false, pedal: false, brake: false, boost: false, bump: false, hit: false, shout: false, pause: false, stick: false, stickX: 0, stickY: 0 };
let enabled = false;
let releaseAll = () => {};

export const isTouchDevice = () =>
  new URLSearchParams(location.search).has('touch') || (navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches);

export function touchEnabled() { return enabled; }

type ButtonId = 'pedal' | 'brake' | 'boost' | 'bump' | 'hit' | 'shout' | 'pause' | 'stick';
const ONCE = (b: ButtonId): b is 'bump' | 'hit' | 'shout' | 'pause' => b === 'bump' || b === 'hit' || b === 'shout' || b === 'pause';
const BUTTONS: { id: ButtonId; label: string; cls: string }[] = [
  // left thumb: an analog stick. Sideways steers, forward rides (pedals, then tucks when fast), back brakes
  { id: 'stick', label: '<b class="knob"></b>', cls: 'tb-stick' },
  { id: 'pedal', label: 'GO', cls: 'tb-pedal' },
  { id: 'brake', label: 'BRAKE', cls: 'tb-brake' },
  { id: 'boost', label: 'BOOST', cls: 'tb-round tb-boost' },
  { id: 'bump', label: 'JUMP<br>TRICK', cls: 'tb-round tb-bump' },
  { id: 'hit', label: 'HIT', cls: 'tb-round tb-hit' },
  { id: 'shout', label: 'SHOUT', cls: 'tb-round tb-shout' },
  { id: 'pause', label: '<i></i><i></i>', cls: 'tb-pause' },
];

export function setupTouch() {
  if (!isTouchDevice()) return;
  enabled = true;
  document.body.classList.add('touch');
  const pad = document.createElement('div');
  pad.id = 'touchpad';
  pad.innerHTML = BUTTONS.map((b) => `<div class="tb ${b.cls}" data-b="${b.id}">${b.label}</div>`).join('') +
    `<div class="tb-rotate">Turn your device sideways to ride</div>`;
  document.body.appendChild(pad);

  const fingers = new Map<number, ButtonId | null>();
  // null when free. Finger ids can be any number: iPad Safari gives negative ones, so -1 cannot mean "none".
  let stickFinger: number | null = null, sx = 0, sy = 0;
  const stickEl = pad.querySelector<HTMLElement>('.tb-stick')!, knob = stickEl.querySelector<HTMLElement>('.knob')!;
  const moveStick = (x: number, y: number) => {
    const r = stickEl.getBoundingClientRect(), R = r.width / 2;
    let dx = (x - (r.left + R)) / R, dy = (y - (r.top + R)) / R;
    const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
    sx = dx; sy = dy;
    knob.style.transform = `translate(${dx * R * 0.6}px, ${dy * R * 0.6}px)`;
  };
  const releaseStick = () => { stickFinger = null; sx = sy = 0; knob.style.transform = ''; };
  const refresh = () => {
    const held = new Set(fingers.values());
    for (const b of BUTTONS) {
      // barge and pause fire once per press, handled on press below
      if (ONCE(b.id) || b.id === 'stick') continue;
      touch[b.id] = held.has(b.id);
    }
    const dz = (v: number) => Math.abs(v) < 0.18 ? 0 : Math.sign(v) * (Math.abs(v) - 0.18) / 0.82;
    touch.stick = stickFinger !== null; touch.stickX = dz(sx); touch.stickY = dz(sy);
    pad.querySelectorAll<HTMLElement>('.tb').forEach((el) => el.classList.toggle('on', held.has(el.dataset.b as ButtonId) && el.dataset.b !== 'stick'));
    stickEl.classList.toggle('on', touch.stick);
  };
  const hit = (x: number, y: number): ButtonId | null => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    const b = (el?.closest('.tb') as HTMLElement | null)?.dataset.b as ButtonId | undefined;
    if (b) return b;
    // a thumb that lands near the stick (left part of the screen, lower down) still grabs it
    const r = stickEl.getBoundingClientRect();
    return x < r.right + r.width * 0.6 && y > r.top - r.height * 0.6 ? 'stick' : null;
  };
  const start = (id: number, x: number, y: number) => {
    const b = hit(x, y);
    if (!b) return false;
    if (b === 'stick') { if (stickFinger === null) { stickFinger = id; moveStick(x, y); refresh(); } return true; }
    fingers.set(id, b);
    if (ONCE(b)) touch[b] = true;
    refresh();
    return true;
  };
  const move = (id: number, x: number, y: number) => {
    if (id === stickFinger) { moveStick(x, y); refresh(); return; }
    if (!fingers.has(id)) return;
    const b = hit(x, y);
    if (b !== fingers.get(id) && b !== 'stick') {
      fingers.set(id, b);
      if (b === 'bump' || b === 'hit') touch[b] = true;
      refresh();
    }
  };
  const end = (id: number) => {
    if (id === stickFinger) { releaseStick(); refresh(); }
    else if (fingers.delete(id)) refresh();
  };
  // iPhones and iPads: plain touch events, which every version of iOS Safari delivers reliably. (The old pointer
  // capture code worked in Chrome but left the stick dead on some iPhones.) Other touch screens use pointer events.
  if ('ontouchstart' in window) {
    const each = (e: TouchEvent, f: (t: Touch) => void) => { for (let i = 0; i < e.changedTouches.length; i++) f(e.changedTouches[i]); };
    pad.addEventListener('touchstart', (e) => {
      if (!pad.classList.contains('riding')) return;
      let used = false;
      each(e, (t) => { used = start(t.identifier, t.clientX, t.clientY) || used; });
      if (used) e.preventDefault();
    }, { passive: false });
    document.addEventListener('touchstart', (e) => {
      // touches that miss the buttons land on the page; still let them grab the stick
      if (!pad.classList.contains('riding') || pad.contains(e.target as Node)) return;
      let used = false;
      each(e, (t) => { if (hit(t.clientX, t.clientY) === 'stick') used = start(t.identifier, t.clientX, t.clientY) || used; });
      if (used) e.preventDefault();
    }, { passive: false });
    addEventListener('touchmove', (e) => each(e, (t) => move(t.identifier, t.clientX, t.clientY)), { capture: true, passive: true });
    for (const ev of ['touchend', 'touchcancel']) addEventListener(ev, (e) => each(e as TouchEvent, (t) => end(t.identifier)), true);
  } else {
    pad.addEventListener('pointerdown', (e) => { if (start(e.pointerId, e.clientX, e.clientY)) e.preventDefault(); });
    addEventListener('pointermove', (e) => move(e.pointerId, e.clientX, e.clientY), true);
    for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, (e) => end((e as PointerEvent).pointerId), true);
  }
  const clearAll = () => { fingers.clear(); releaseStick(); refresh(); };
  addEventListener('touchend', (e) => { if (e.touches.length === 0) clearAll(); }, true);
  addEventListener('blur', clearAll);
  addEventListener('orientationchange', clearAll);
  document.addEventListener('visibilitychange', clearAll);
  releaseAll = clearAll;
  // stop iOS scrolling, zooming and the long-press menu
  for (const ev of ['touchstart', 'touchmove', 'gesturestart', 'contextmenu'])
    document.addEventListener(ev, (e) => { if ((e.target as HTMLElement).closest?.('#touchpad, canvas')) e.preventDefault(); }, { passive: false });
}

/** Show the riding buttons only while riding (menus are tapped directly). */
export function showTouchPad(riding: boolean) {
  const pad = document.getElementById('touchpad');
  if (pad && pad.classList.contains('riding') !== riding) { pad.classList.toggle('riding', riding); releaseAll(); }
}
