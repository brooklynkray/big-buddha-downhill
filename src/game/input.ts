// Keyboard + gamepad input, merged into one control state.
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
  pressed.clear();
  return { steer, pedal, brake, tuck, bump, pause, restart, confirm };
}
