// Title menu, pause menu and results screen as simple DOM overlays.
import { fmtTime } from './hud';

export interface MenuItem { label: string; value?: () => string; left?: () => void; right?: () => void; ok?: () => void }

export class Overlay {
  readonly el: HTMLDivElement;
  private items: MenuItem[] = [];
  private sel = 0;
  title = '';
  private sub = '';
  private extra = '';
  private shown = 0; // bumped by show(), so nav() knows an action already drew a new screen

  constructor() {
    this.el = document.createElement('div');
    this.el.className = 'ov';
    document.body.appendChild(this.el);
  }
  get open() { return this.el.style.display !== 'none'; }
  hide() { this.el.style.display = 'none'; }

  show(title: string, sub: string, items: MenuItem[], extra = '') {
    this.title = title; this.sub = sub; this.items = items; this.extra = extra; this.sel = 0; this.shown++;
    this.el.style.display = '';
    this.render();
  }

  nav(keys: string[]) {
    if (!this.open) return;
    for (const k of keys) {
      const it = this.items[this.sel];
      const before = this.shown;
      if (k === 'up') this.sel = (this.sel + this.items.length - 1) % this.items.length;
      else if (k === 'down') this.sel = (this.sel + 1) % this.items.length;
      else if (k === 'left') it?.left?.();
      else if (k === 'right') it?.right?.();
      else if (k === 'ok') { (it?.ok ?? it?.right)?.(); }
      // an action that opened another screen has drawn it already (and may have focused a text box in it)
      if (this.shown === before) this.render();
    }
  }

  /** Swap the extra content (e.g. when the leaderboard arrives) without moving the selection. */
  setExtra(extra: string) { this.extra = extra; this.render(); }
  get screen() { return this.shown; }

  private render() {
    this.el.innerHTML = `
      <div class="ov-box">
        <div class="ov-title">${this.title}</div>
        <div class="ov-sub">${this.sub}</div>
        ${this.extra}
        <div class="ov-items">${this.items.map((it, i) => `<div class="ov-item${i === this.sel ? ' sel' : ''}" data-i="${i}">${it.label}${it.value ? `<span class="ov-val">‹ ${it.value()} ›</span>` : ''}</div>`).join('')}</div>
        <div class="ov-help">↑ ↓ choose · ← → change · Enter / Ⓐ select</div>
      </div>`;
    this.el.querySelectorAll<HTMLDivElement>('.ov-item').forEach((d) => {
      d.onclick = () => { this.sel = Number(d.dataset.i); this.nav(['ok']); };
    });
  }
}

export function resultsTable(rows: { name: string; time: number | null; me: boolean; dnfS?: number }[], best: number | null): string {
  // a big field: the podium, and whoever finished around you
  const me = rows.findIndex((r) => r.me), show = rows.map((r, i) => ({ r, i })).filter(({ i }) => rows.length < 9 || i < 3 || Math.abs(i - Math.max(5, Math.min(rows.length - 3, me))) <= 2);
  return `<table class="ov-table">${show.map(({ r, i }) => `<tr class="${r.me ? 'me' : ''}"><td>${i + 1}</td><td>${r.name}</td><td>${r.time !== null ? fmtTime(r.time) : `${((r.dnfS ?? 0) / 1000).toFixed(2)} km to go`}</td></tr>`).join('')}</table>
  ${best ? `<div class="ov-best">Personal best ${fmtTime(best)}</div>` : ''}`;
}
