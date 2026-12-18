// On-screen buttons for phones and tablets. Each finger is tracked separately and can slide between buttons.
export interface TouchState { left: boolean; right: boolean; pedal: boolean; brake: boolean; tuck: boolean; bump: boolean; pause: boolean }

export const touch: TouchState = { left: false, right: false, pedal: false, brake: false, tuck: false, bump: false, pause: false };
let enabled = false;
let releaseAll = () => {};

export const isTouchDevice = () =>
  new URLSearchParams(location.search).has('touch') || (navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches);

export function touchEnabled() { return enabled; }

const BUTTONS: { id: keyof TouchState; label: string; cls: string }[] = [
  { id: 'left', label: '◀', cls: 'tb-steer tb-left' },
  { id: 'right', label: '▶', cls: 'tb-steer tb-right' },
  { id: 'pedal', label: 'PEDAL', cls: 'tb-pedal' },
  { id: 'brake', label: 'BRAKE', cls: 'tb-brake' },
  { id: 'tuck', label: 'TUCK', cls: 'tb-small tb-tuck' },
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

  const fingers = new Map<number, keyof TouchState | null>();
  const refresh = () => {
    const held = new Set(fingers.values());
    for (const b of BUTTONS) {
      // barge and pause fire once per press, handled on press below
      if (b.id === 'bump' || b.id === 'pause') continue;
      touch[b.id] = held.has(b.id);
    }
    pad.querySelectorAll<HTMLElement>('.tb').forEach((el) => el.classList.toggle('on', held.has(el.dataset.b as keyof TouchState)));
  };
  const hit = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    return (el?.closest('.tb') as HTMLElement | null)?.dataset.b as keyof TouchState | undefined ?? null;
  };
  pad.addEventListener('pointerdown', (e) => {
    const b = hit(e.clientX, e.clientY);
    if (!b) return;
    e.preventDefault();
    pad.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, b);
    if (b === 'bump' || b === 'pause') touch[b] = true;
    refresh();
  });
  pad.addEventListener('pointermove', (e) => {
    if (!fingers.has(e.pointerId)) return;
    const b = hit(e.clientX, e.clientY);
    if (b !== fingers.get(e.pointerId)) {
      fingers.set(e.pointerId, b);
      if (b === 'bump') touch.bump = true;
      refresh();
    }
  });
  // release on every way a finger can leave: lifted anywhere, cancelled, capture lost; and drop all on rotate or app switch
  const end = (e: PointerEvent) => { if (fingers.delete(e.pointerId)) refresh(); };
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(ev, end as EventListener);
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, end as EventListener, true);
  const clearAll = () => { fingers.clear(); refresh(); };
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
