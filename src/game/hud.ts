// DOM HUD: speed, timer, progress, minimap, banners.
import type { Route } from '../core/route';

export const fmtTime = (t: number) => {
  const m = Math.floor(t / 60), s = t - m * 60;
  return `${m}:${s.toFixed(2).padStart(5, '0')}`;
};

export class Hud {
  private el: HTMLElement;
  private speed: HTMLElement; private time: HTMLElement; private prog: HTMLElement; private banner: HTMLElement; private sub: HTMLElement; private pos: HTMLElement; private nuts: HTMLElement;
  private map: HTMLCanvasElement; private mapBg?: ImageData; private mapXf?: (x: number, z: number) => [number, number];

  constructor(private route: Route) {
    this.el = document.getElementById('hud')!;
    this.el.innerHTML = `
      <div class="hud-tl"><div class="hud-time" id="h-time">0:00.00</div><div class="hud-pos" id="h-pos"></div><div class="hud-nuts" id="h-nuts"></div></div>
      <div class="hud-br"><div class="hud-speed" id="h-speed">0</div><div class="hud-unit">km/h</div></div>
      <div class="hud-prog"><div id="h-prog"></div></div>
      <canvas class="hud-map" id="h-map" width="220" height="110"></canvas>
      <div class="hud-banner" id="h-banner"></div><div class="hud-sub" id="h-sub"></div>`;
    this.speed = document.getElementById('h-speed')!; this.time = document.getElementById('h-time')!;
    this.prog = document.getElementById('h-prog')!; this.banner = document.getElementById('h-banner')!;
    this.sub = document.getElementById('h-sub')!; this.pos = document.getElementById('h-pos')!; this.nuts = document.getElementById('h-nuts')!;
    this.map = document.getElementById('h-map') as HTMLCanvasElement;
    this.drawMapBg();
  }

  private drawMapBg() {
    const c = this.map.getContext('2d')!;
    const xs = this.route.pts.map((p) => p.x), zs = this.route.pts.map((p) => p.z);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minZ = Math.min(...zs), maxZ = Math.max(...zs);
    const sc = Math.min((this.map.width - 16) / (maxX - minX), (this.map.height - 16) / (maxZ - minZ));
    this.mapXf = (x, z) => [8 + (x - minX) * sc, 8 + (z - minZ) * sc];
    c.clearRect(0, 0, this.map.width, this.map.height);
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 3; c.beginPath();
    this.route.pts.forEach((p, i) => { const [a, b] = this.mapXf!(p.x, p.z); if (i) c.lineTo(a, b); else c.moveTo(a, b); });
    c.stroke();
    this.mapBg = c.getImageData(0, 0, this.map.width, this.map.height);
  }

  update(o: { speed: number; time: number; s: number; dots: { x: number; z: number; me: boolean }[]; place?: string; coconuts?: string }) {
    if (o.coconuts !== undefined && this.nuts.textContent !== o.coconuts) this.nuts.textContent = o.coconuts;
    this.speed.textContent = String(Math.round(o.speed * 3.6));
    this.time.textContent = fmtTime(o.time);
    this.prog.style.width = `${(100 * Math.min(1, o.s / this.route.length)).toFixed(1)}%`;
    this.pos.textContent = o.place ?? `${Math.max(0, (this.route.length - o.s) / 1000).toFixed(2)} km to go`;
    const c = this.map.getContext('2d')!;
    if (this.mapBg) c.putImageData(this.mapBg, 0, 0);
    for (const d of o.dots) {
      const [a, b] = this.mapXf!(d.x, d.z);
      c.fillStyle = d.me ? '#ffd400' : '#ff4b4b';
      c.beginPath(); c.arc(a, b, d.me ? 5 : 3.5, 0, Math.PI * 2); c.fill();
    }
  }

  show(text: string, sub = '') { this.banner.textContent = text; this.sub.textContent = sub; this.banner.style.opacity = text ? '1' : '0'; this.sub.style.opacity = sub ? '1' : '0'; }
  private toastTimer = 0;
  toast(text: string) {
    let t = document.getElementById('h-toast');
    if (!t) { t = document.createElement('div'); t.id = 'h-toast'; t.className = 'hud-toast'; this.el.appendChild(t); }
    t.textContent = text; t.style.opacity = '1';
    clearTimeout(this.toastTimer); this.toastTimer = window.setTimeout(() => { t!.style.opacity = '0'; }, 3500);
  }
  /** little pop on the coconut counter when one is collected */
  bumpCoconuts() { this.nuts.classList.remove('pop'); void this.nuts.offsetWidth; this.nuts.classList.add('pop'); }
  setVisible(v: boolean) { this.el.style.display = v ? '' : 'none'; }
}
