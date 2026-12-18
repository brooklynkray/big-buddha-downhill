// Keyboard + gamepad + on-screen touch input, merged into one control state.
import { touch } from './touch';
export interface Controls { steer: number; pedal: number; brake: number; tuck: boolean; bump: boolean; pause: boolean; restart: boolean; confirm: boolean }

const keys = new Set<string>();
const pressed = new Set<string>();
addEventListener('keydown', (e) => {
  if (!keys.has(e.code)) pressed.add(e.code);
  keys.add(e.code);
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());

let padPrev: boolean[] = [];

export function readControls(): Controls {
  const k = (...c: string[]) => c.some((x) => keys.has(x));
  const p = (...c: string[]) => c.some((x) => pressed.has(x));
  let steer = (k('KeyD', 'ArrowRight') ? 1 : 0) - (k('KeyA', 'ArrowLeft') ? 1 : 0);
  let pedal = k('KeyW', 'ArrowUp') ? 1 : 0;
  let brake = k('KeyS', 'ArrowDown') ? 1 : 0;
  let tuck = k('ShiftLeft', 'ShiftRight');
  let bump = p('Space');
  let pause = p('Escape', 'KeyP');
  let restart = p('KeyR');
  let confirm = p('Enter', 'Space');
  const pad = navigator.getGamepads?.().find((g) => g && g.connected);
  if (pad) {
    const b = pad.buttons.map((x) => x.pressed);
    const edge = (i: number) => b[i] && !padPrev[i];
    const ax = pad.axes[0] ?? 0;
    if (Math.abs(ax) > 0.15) steer = Math.sign(ax) * (Math.abs(ax) - 0.15) / 0.85;
    pedal = Math.max(pedal, pad.buttons[7]?.value ?? 0, b[0] ? 1 : 0);   // RT or A
    brake = Math.max(brake, pad.buttons[6]?.value ?? 0, b[1] ? 1 : 0);   // LT or B
    tuck = tuck || !!b[4] || !!b[5];                                        // bumpers
    bump = bump || edge(2);                                                 // X
    pause = pause || edge(9);                                               // Start
    restart = restart || edge(8);                                           // Back
    confirm = confirm || edge(0);
    padPrev = b;
  }
  if (touch.left || touch.right) steer = (touch.right ? 1 : 0) - (touch.left ? 1 : 0);
  if (touch.pedal) pedal = 1;
  if (touch.brake) brake = 1;
  tuck = tuck || touch.tuck;
  bump = bump || touch.bump; touch.bump = false;
  pause = pause || touch.pause; touch.pause = false;
  pressed.clear();
  return { steer, pedal, brake, tuck, bump, pause, restart, confirm };
}

// Menu navigation (edge-triggered): arrows / WASD / d-pad / stick, Enter / A to confirm, Esc / B to go back.
const navQ: string[] = [];
addEventListener('keydown', (e) => {
  const m: Record<string, string> = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Enter: 'ok', Space: 'ok', Escape: 'back', Backspace: 'back' };
  if (m[e.code] && !e.repeat) navQ.push(m[e.code]);
});
let navPrev: boolean[] = [];
let stickHeld = false;
export function readNav(): string[] {
  const out = navQ.splice(0);
  const pad = navigator.getGamepads?.().find((g) => g && g.connected);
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
