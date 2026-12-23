// Keyboard + gamepad + on-screen touch input, merged into one control state.
import { touch } from './touch';
export interface Controls { steer: number; pedal: number; brake: number; tuck: boolean; bump: boolean; pause: boolean; restart: boolean; confirm: boolean; boost?: boolean; hop?: boolean; punch?: boolean; kick?: boolean; /** punch or kick, whichever reaches */ hit?: boolean; shout?: boolean }

const keys = new Set<string>();
const pressed = new Set<string>();
const typing = (e: Event) => (e.target as HTMLElement | null)?.tagName === 'INPUT';
addEventListener('keydown', (e) => {
  if (typing(e)) return; // typing a nickname must not ride the bike or move the menu
  if (!keys.has(e.code)) pressed.add(e.code);
  keys.add(e.code);
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());

let padPrev: boolean[] = [];

/**
 * Only trust a gamepad once a person has used it: some phones (many Androids) report a built-in "gamepad"
 * whose stick reads fully left all the time, which steered the bike on its own.
 */
const padBase = new Map<number, number[]>();
const padLive = new Set<number>();
export function activePad(): Gamepad | null {
  for (const g of navigator.getGamepads?.() ?? []) {
    if (!g || !g.connected) continue;
    if (!padLive.has(g.index)) {
      const base = padBase.get(g.index) ?? (padBase.set(g.index, g.axes.map((a) => a)), padBase.get(g.index)!);
      const moved = g.axes.some((a, i) => Math.abs(a - (base[i] ?? 0)) > 0.35);
      if (g.buttons.some((b) => b.pressed) || moved) padLive.add(g.index); else continue;
    }
    return g;
  }
  return null;
}
export function debugPads() { return (navigator.getGamepads?.() ?? []).filter(Boolean).map((g) => ({ id: g!.id, axes: g!.axes.map((a) => +a.toFixed(2)), live: padLive.has(g!.index) })); }

export function readControls(): Controls {
  const k = (...c: string[]) => c.some((x) => keys.has(x));
  const p = (...c: string[]) => c.some((x) => pressed.has(x));
  let steer = (k('KeyD', 'ArrowRight') ? 1 : 0) - (k('KeyA', 'ArrowLeft') ? 1 : 0);
  let pedal = k('KeyW', 'ArrowUp') ? 1 : 0;
  let brake = k('KeyS', 'ArrowDown') ? 1 : 0;
  let tuck = k('KeyC');
  let boost = k('ShiftLeft', 'ShiftRight', 'KeyE');
  let bump = p('Space'), hit = false, shout = p('KeyT', 'KeyG');
  const punch = p('KeyQ', 'KeyJ'), kick = p('KeyF', 'KeyK');
  let pause = p('Escape', 'KeyP');
  let restart = p('KeyR');
  let confirm = p('Enter', 'Space');
  const pad = activePad();
  if (pad) {
    const b = pad.buttons.map((x) => x.pressed);
    const edge = (i: number) => b[i] && !padPrev[i];
    const ax = pad.axes[0] ?? 0, ay = pad.axes[1] ?? 0;
    if (Math.abs(ax) > 0.15) steer = Math.sign(ax) * (Math.abs(ax) - 0.15) / 0.85;
    // left stick forward rides on, pulled back brakes
    if (ay < -0.35) pedal = Math.max(pedal, 1);
    if (ay > 0.35) brake = Math.max(brake, (ay - 0.35) / 0.65);
    pedal = Math.max(pedal, pad.buttons[7]?.value ?? 0, b[0] ? 1 : 0);   // RT or A
    hit = edge(1); shout = shout || edge(12) || edge(11);                   // B; d-pad up or right stick click
    brake = Math.max(brake, pad.buttons[6]?.value ?? 0, b[13] ? 1 : 0);  // LT or d-pad down
    boost = boost || !!b[4] || !!b[5] || !!b[3];                            // bumpers or Y
    bump = bump || edge(2);                                                 // X
    pause = pause || edge(9);                                               // Start
    restart = restart || edge(8);                                           // Back
    confirm = confirm || edge(0);
    padPrev = b;
  }
  if (touch.stick) {
    if (touch.stickX !== 0) steer = touch.stickX;
    if (touch.stickY < -0.2) pedal = 1;
    if (touch.stickY > 0.2) brake = Math.max(brake, Math.min(1, touch.stickY * 1.3));
  }
  if (touch.pedal) pedal = 1;
  if (touch.brake) brake = 1;
  boost = boost || touch.boost;
  bump = bump || touch.bump; touch.bump = false;
  hit = hit || touch.hit; touch.hit = false; shout = shout || touch.shout; touch.shout = false;
  pause = pause || touch.pause; touch.pause = false;
  pressed.clear();
  return { steer, pedal, brake, tuck, bump, pause, restart, confirm, boost, punch, kick, hit, shout };
}

// Menu navigation (edge-triggered): arrows / WASD / d-pad / stick, Enter / A to confirm, Esc / B to go back.
const navQ: string[] = [];
addEventListener('keydown', (e) => {
  if (typing(e)) return;
  const m: Record<string, string> = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Enter: 'ok', Space: 'ok', Escape: 'back', Backspace: 'back' };
  if (m[e.code] && !e.repeat) navQ.push(m[e.code]);
});
let navPrev: boolean[] = [];
let stickHeld = false;
export function readNav(): string[] {
  const out = navQ.splice(0);
  const pad = activePad();
  if (pad) {
    const b = pad.buttons.map((x) => x.pressed);
    const edge = (i: number) => b[i] && !navPrev[i];
    if (edge(12)) out.push('up'); if (edge(13)) out.push('down'); if (edge(14)) out.push('left'); if (edge(15)) out.push('right');
    if (edge(0)) out.push('ok'); if (edge(1)) out.push('back'); if (edge(9)) out.push('ok');
    const ay = pad.axes[1] ?? 0, ax = pad.axes[0] ?? 0;
    if (!stickHeld && Math.abs(ay) > 0.6) out.push(ay < 0 ? 'up' : 'down');
    if (!stickHeld && Math.abs(ax) > 0.6) out.push(ax < 0 ? 'left' : 'right');
    stickHeld = Math.abs(ay) > 0.4 || Math.abs(ax) > 0.4;
    navPrev = b;
  }
  return out;
}
