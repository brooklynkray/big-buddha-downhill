// On-screen race display: place, clock, speed and boost dial, route map, standings, style points and place names.
import type { Route } from '../core/route';

export const fmtTime = (t: number) => {
  const m = Math.floor(t / 60), s = t - m * 60;
  return `${m}:${s.toFixed(2).padStart(5, '0')}`;
};
const ord = (n: number) => (n === 1 ? 'ST' : n === 2 ? 'ND' : n === 3 ? 'RD' : 'TH');
export interface HudState { speed: number; time: number; s: number; dots: { x: number; z: number; me: boolean }[]; place?: number; of?: number; rows?: { n: number; name: string; gap: number; me: boolean; col: string }[]; nuts: number; boost: number; boosting: number; score: number; mult: number; heat: number }

export class Hud {
  private el: HTMLElement; private $: Record<string, HTMLElement> = {}; private map: HTMLCanvasElement; private dial: HTMLCanvasElement; private line: [number, number][] = []; private xf!: (x: number, z: number) => [number, number]; private shown: Record<string, string> = {}; private rowsT = 0; private dialBoost = 0;
  constructor(private route: Route) {
    this.el = document.getElementById('hud')!;
    this.el.innerHTML = `
      <div class="h-tl"><div class="h-place" id="h-place"><b id="h-p">1</b><span><i id="h-o">ST</i><em id="h-of">/ 6</em></span></div><div class="h-time" id="h-time">0:00.00</div><div class="h-left" id="h-left"></div><ol class="h-rows" id="h-rows"></ol></div>
      <div class="h-tr"><canvas id="h-map" width="440" height="190"></canvas><div class="h-stats"><span id="h-nuts" class="h-nuts">🥥 <b id="h-n">0</b></span><span class="h-score"><small>STYLE</small> <b id="h-score">0</b></span></div></div>
      <div class="h-br"><canvas id="h-dial" width="420" height="420"></canvas><div class="h-spd"><b id="h-speed">0</b><small>KM/H</small></div></div>
      <div class="h-pop" id="h-pop"></div><div class="h-combo" id="h-combo"><b id="h-mult">x2</b><i><u id="h-heat"></u></i></div>
      <div class="h-name" id="h-name"></div><div class="h-toast" id="h-toast"></div>
      <div class="h-banner" id="h-banner"></div><div class="h-sub" id="h-sub"></div>`;
    this.el.querySelectorAll<HTMLElement>('[id]').forEach((e) => { this.$[e.id.slice(2)] = e; }); this.map = this.$.map as HTMLCanvasElement; this.dial = this.$.dial as HTMLCanvasElement;
    const xs = route.pts.map((p) => p.x), zs = route.pts.map((p) => p.z), x0 = Math.min(...xs), z0 = Math.min(...zs), W = this.map.width, H = this.map.height, k = Math.min((W - 44) / (Math.max(...xs) - x0), (H - 44) / (Math.max(...zs) - z0)), ox = (W - (Math.max(...xs) - x0) * k) / 2, oz = (H - (Math.max(...zs) - z0) * k) / 2;
    this.xf = (x, z) => [ox + (x - x0) * k, oz + (z - z0) * k]; this.line = route.pts.map((p) => this.xf(p.x, p.z));
  }
  private text(id: string, v: string) { if (this.shown[id] !== v) { this.shown[id] = v; this.$[id].textContent = v; } }

  update(o: HudState) {
    this.text('speed', String(Math.round(o.speed * 3.6))); this.text('time', fmtTime(o.time)); this.text('n', String(o.nuts)); this.text('score', o.score.toLocaleString('en-GB')); this.text('left', `${Math.max(0, (this.route.length - o.s) / 1000).toFixed(1)} km to Chalong`);
    this.$.place.style.display = o.place ? '' : 'none'; if (o.place) { this.text('p', String(o.place)); this.text('o', ord(o.place)); this.text('of', `/ ${o.of}`); }
    if (--this.rowsT <= 0) { this.rowsT = 12; const all = o.rows ?? [], at = Math.max(0, Math.min(all.length - 7, all.findIndex((r) => r.me) - 3)); const h = all.slice(at, at + 7).map((r) => `<li class="${r.me ? 'me' : ''}"><i style="background:${r.col}"></i><span>${r.n} ${r.name}</span><em>${r.me ? '' : `${r.gap > 0 ? '+' : '-'}${Math.abs(r.gap).toFixed(0)} m`}</em></li>`).join(''); if (h !== this.shown.rows) { this.shown.rows = h; this.$.rows.innerHTML = h; } this.drawMap(o); }
    const on = o.mult > 1 && o.heat > 0; this.$.combo.style.opacity = on ? '1' : '0'; if (on) { this.text('mult', `x${o.mult}`); this.$.heat.style.width = `${o.heat * 100}%`; }
    this.drawDial(o);
  }
  private drawMap(o: HudState) {
    const c = this.map.getContext('2d')!, d = o.s / this.route.length, L = this.line, n = Math.floor(L.length * d); c.clearRect(0, 0, 440, 190); c.lineCap = c.lineJoin = 'round';
    const path = (a: number, b: number) => { c.beginPath(); for (let i = a; i <= b && i < L.length; i += 3) i === a ? c.moveTo(...L[i]) : c.lineTo(...L[i]); c.stroke(); };
    c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 13; path(0, L.length - 1); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 6; path(0, L.length - 1); c.strokeStyle = '#ff8a1f'; path(0, n);
    const e = L[L.length - 1]; c.fillStyle = '#fff'; c.fillRect(e[0] - 7, e[1] - 7, 14, 14); c.fillStyle = '#111'; c.fillRect(e[0] - 7, e[1] - 7, 7, 7); c.fillRect(e[0], e[1], 7, 7);
    for (const p of [...o.dots].sort((a, b) => Number(a.me) - Number(b.me))) { const [a, b] = this.xf(p.x, p.z); c.beginPath(); c.arc(a, b, p.me ? 11 : 7, 0, 7); c.fillStyle = p.me ? '#ffd21f' : '#e8433a'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#111'; c.stroke(); }
  }
  private drawDial(o: HudState) {
    this.dialBoost += (o.boost - this.dialBoost) * 0.18; const c = this.dial.getContext('2d')!, A = Math.PI * 0.75, S = Math.PI * 1.5; c.clearRect(0, 0, 420, 420); c.lineCap = 'butt';
    const arc = (r: number, w: number, a: number, b: number, col: string | CanvasGradient) => { c.beginPath(); c.arc(210, 210, r, A + S * a, A + S * b); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
    arc(158, 78, 0, 1, 'rgba(8,10,14,.42)'); const v = Math.min(1, (o.speed * 3.6) / 130); for (let i = 0; i < 44; i++) { const t = i / 44; arc(142, 26, t, t + 0.014, t < v ? (t > 0.75 ? '#ff5a36' : '#ffffff') : 'rgba(255,255,255,.22)'); }
    arc(182, 15, 0, 1, 'rgba(255,255,255,.16)'); if (this.dialBoost > 0.004) { const g = c.createLinearGradient(40, 380, 380, 40); g.addColorStop(0, '#ffb21f'); g.addColorStop(1, o.boosting > 0.3 ? '#fff3b0' : '#ff5a1f'); c.shadowColor = '#ff8a1f'; c.shadowBlur = o.boosting > 0.3 ? 26 : 8; arc(182, 15, 0, this.dialBoost, g); c.shadowBlur = 0; }
  }
  show(text: string, sub = '') { if (this.shown.banner !== text) { this.shown.banner = text; const b = this.$.banner; b.textContent = text; b.classList.remove('in'); void b.offsetWidth; if (text) b.classList.add('in'); } this.text('sub', sub); this.$.banner.style.opacity = text ? '1' : '0'; this.$.sub.style.opacity = sub ? '1' : '0'; }
  /** A style point call-out that flies up and fades. */
  pop(label: string, pts: number, mult: number) { const d = document.createElement('div'); d.innerHTML = `${label} <b>+${pts.toLocaleString('en-GB')}</b>${mult > 1 ? ` <i>x${mult}</i>` : ''}`; this.$.pop.prepend(d); while (this.$.pop.children.length > 3) this.$.pop.lastChild!.remove(); setTimeout(() => d.remove(), 1900); }
  private nameT = 0; private toastT = 0;
  /** Where you are, in Thai and English, as you ride past it. */
  name(en: string, th = '') { this.$.name.innerHTML = `${th ? `<span>${th}</span>` : ''}<b>${en}</b>`; this.$.name.classList.add('in'); clearTimeout(this.nameT); this.nameT = window.setTimeout(() => this.$.name.classList.remove('in'), 3600); }
  toast(text: string) { this.$.toast.textContent = text; this.$.toast.style.opacity = '1'; clearTimeout(this.toastT); this.toastT = window.setTimeout(() => { this.$.toast.style.opacity = '0'; }, 2600); }
  bumpCoconuts() { const n = this.$.nuts; n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); }
  setVisible(v: boolean) { this.el.style.display = v ? '' : 'none'; }
}
