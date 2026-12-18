// On-screen buttons for phones and tablets. Each finger is tracked separately and can slide between buttons.
export interface TouchState { left: boolean; right: boolean; pedal: boolean; brake: boolean; tuck: boolean; bump: boolean; pause: boolean; stick: boolean; stickX: number; stickY: number }

export const touch: TouchState = { left: false, right: false, pedal: false, brake: false, tuck: false, bump: false, pause: false, stick: false, stickX: 0, stickY: 0 };
let enabled = false;
let releaseAll = () => {};

export const isTouchDevice = () =>
  new URLSearchParams(location.search).has('touch') || (navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches);

export function touchEnabled() { return enabled; }

type ButtonId = 'pedal' | 'brake' | 'bump' | 'pause' | 'stick';
const BUTTONS: { id: ButtonId; label: string; cls: string }[] = [
  // left thumb: an analog stick. Sideways steers, forward rides (pedals, then tucks when fast), back brakes
  { id: 'stick', label: '<b class="knob"></b>', cls: 'tb-stick' },
  { id: 'pedal', label: 'GO', cls: 'tb-pedal' },
  { id: 'brake', label: 'BRAKE', cls: 'tb-brake' },
  { id: 'bump', label: 'BARGE', cls: 'tb-small tb-bump' },
  { id: 'pause', label: '<i></i><i></i>', cls: 'tb-pause' },
];

export function setupTouch() {
  if (!isTouchDevice()) return;
  enabled = true;
  document.body.classList.add('touch');
  const pad = document.createElement('div');
  pad.id = 'touchpad';
  pad.innerHTML = BUTTONS.map((b) => `<div class="tb ${b.cls}" data-b="${b.id}">${b.label}</div>`).join('') +
    `<div class="tb-rotate">Turn your device sideways to ride ↻</div>`;
  document.body.appendChild(pad);

  const fingers = new Map<number, ButtonId | null>();
  let stickFinger = -1, sx = 0, sy = 0;
  const stickEl = pad.querySelector<HTMLElement>('.tb-stick')!, knob = stickEl.querySelector<HTMLElement>('.knob')!;
  const moveStick = (x: number, y: number) => {
    const r = stickEl.getBoundingClientRect(), R = r.width / 2;
    let dx = (x - (r.left + R)) / R, dy = (y - (r.top + R)) / R;
    const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
    sx = dx; sy = dy;
    knob.style.transform = `translate(${dx * R * 0.6}px, ${dy * R * 0.6}px)`;
  };
  const releaseStick = () => { stickFinger = -1; sx = sy = 0; knob.style.transform = ''; };
  const refresh = () => {
    const held = new Set(fingers.values());
    for (const b of BUTTONS) {
      // barge and pause fire once per press, handled on press below
      if (b.id === 'bump' || b.id === 'pause' || b.id === 'stick') continue;
      touch[b.id] = held.has(b.id);
    }
    const dz = (v: number) => Math.abs(v) < 0.18 ? 0 : Math.sign(v) * (Math.abs(v) - 0.18) / 0.82;
    touch.stick = stickFinger >= 0; touch.stickX = dz(sx); touch.stickY = dz(sy);
    pad.querySelectorAll<HTMLElement>('.tb').forEach((el) => el.classList.toggle('on', held.has(el.dataset.b as ButtonId) && el.dataset.b !== 'stick'));
    stickEl.classList.toggle('on', touch.stick);
  };
  const hit = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    return (el?.closest('.tb') as HTMLElement | null)?.dataset.b as ButtonId | undefined ?? null;
  };
  pad.addEventListener('pointerdown', (e) => {
    const b = hit(e.clientX, e.clientY);
    if (!b) return;
    e.preventDefault();
    pad.setPointerCapture(e.pointerId);
    if (b === 'stick') { stickFinger = e.pointerId; moveStick(e.clientX, e.clientY); refresh(); return; }
    fingers.set(e.pointerId, b);
    if (b === 'bump' || b === 'pause') touch[b] = true;
    refresh();
  });
  pad.addEventListener('pointermove', (e) => {
    if (e.pointerId === stickFinger) { moveStick(e.clientX, e.clientY); refresh(); return; }
    if (!fingers.has(e.pointerId)) return;
    const b = hit(e.clientX, e.clientY);
    if (b !== fingers.get(e.pointerId) && b !== 'stick') {
      fingers.set(e.pointerId, b);
      if (b === 'bump') touch.bump = true;
      refresh();
    }
  });
  // release on every way a finger can leave: lifted anywhere, cancelled, capture lost; and drop all on rotate or app switch
  const end = (e: PointerEvent) => {
    if (e.pointerId === stickFinger) { releaseStick(); refresh(); }
    else if (fingers.delete(e.pointerId)) refresh();
  };
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(ev, end as EventListener);
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, end as EventListener, true);
  const clearAll = () => { fingers.clear(); releaseStick(); refresh(); };
  addEventListener('touchend', (e) => { if (e.touches.length === 0) clearAll(); }, true);
  addEventListener('touchcancel', clearAll, true);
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
