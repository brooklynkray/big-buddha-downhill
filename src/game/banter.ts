// Shouting at each other: the lines, the voices and the speech bubbles. Cheeky for everyone; the swearing is a setting for grown-ups, off to begin with.
import * as THREE from 'three';
import type { Rider } from './race';

type Lines = Record<string, string>;
const GO: Lines = { go1: 'Oi! Move it!', go2: 'Get out the way, man!', go3: 'My nan rides faster than you!', go4: 'Is that all you’ve got?', go5: 'Nice bike! Did it come with a basket?', go6: 'See you in Chalong!', go7: 'Eat my dust, bruv!', go8: 'Wake up! It’s a race!' };
const KO: Lines = { ko1: 'Have a little lie down!', ko2: 'Sit down!', ko3: 'Sorry! Not sorry!' };
const BACK: Lines = { re1: 'Cheeky git!', re2: 'I’m telling your mum!', re3: 'Come here and say that!', re4: 'You what?', re5: 'All right, calm down!', re6: 'Do one, mate!' };
const OW: Lines = { ow1: 'Ow! That hurt!', ow2: 'Not the good leg!', ow3: 'Right, you’re having it!', ow4: 'Oi! Get off!' };
const XGO: Lines = { xgo1: 'Hey! Fuck you!', xgo2: 'Get out the fucking way!', xgo3: 'Move it, you wanker!', xgo4: 'You ride like shit, mate!', xgo5: 'Fuck off back to the start!' };
const XBACK: Lines = { xre1: 'Fuck you too, mate!', xre2: 'You absolute wanker!', xre3: 'You fucking what?' };
const XOW: Lines = { xow1: 'Ow! You bastard!', xow2: 'Bollocks!' };
export type Mood = 'go' | 'ko' | 'back' | 'ow';

export class Banter {
  adult = false; voices = true;
  private bank = new Map<string, AudioBuffer>(); private marks: Record<string, [number, number, string]> = {}; private asked = new Set<string>(); private last = new Map<string, string>(); private el: HTMLElement; private live: { r: Rider; el: HTMLElement; t: number }[] = [];
  private bars: { el: HTMLElement; name: HTMLElement; bar: HTMLElement; r: Rider | null; g: number }[] = []; private queue: { t: number; f: () => void }[] = []; private v = new THREE.Vector3();
  constructor(parent: HTMLElement, tags: number, private sound: () => { ctx: AudioContext; out: AudioNode } | null) {
    addEventListener('resize', this.size); this.el = document.createElement('div'); this.el.className = 'h-over'; parent.prepend(this.el);
    for (let i = 0; i < tags; i++) { const el = document.createElement('div'); el.className = 'h-tag'; el.innerHTML = '<span></span><i><u></u></i>'; this.el.append(el); this.bars.push({ el, name: el.children[0] as HTMLElement, bar: el.querySelector('u')!, r: null, g: -1 }); }
  }
  // asking the page for its size after moving things makes it work everything out again, so it is asked once
  private w = innerWidth; private h = innerHeight; private size = () => { this.w = innerWidth; this.h = innerHeight; };
  /** Voices are fetched once there is sound, and the rude ones only if somebody asked for them. */
  private load() {
    const s = this.sound(); if (!s || !this.voices) return;
    for (const f of this.adult ? ['shouts', 'shouts-x'] : ['shouts']) { if (this.asked.has(f)) continue; this.asked.add(f);
      Promise.all([fetch(`./audio/${f}.json`).then((r) => r.json()), fetch(`./audio/${f}.mp3`).then((r) => r.arrayBuffer()).then((b) => s.ctx.decodeAudioData(b))]).then(([m, b]) => { for (const k in m) this.marks[k] = [m[k][0], m[k][1], f]; this.bank.set(f, b); }).catch(() => { /* no voices, the bubbles still work */ }); }
  }
  private pool(mood: Mood): Lines { const a = this.adult; return mood === 'go' ? (a ? { ...GO, ...XGO, ...XGO } : GO) : mood === 'ko' ? KO : mood === 'back' ? (a ? { ...BACK, ...XBACK } : BACK) : a ? { ...OW, ...XOW } : OW; }
  /** Say something. `vol` falls off with distance. */
  say(r: Rider, mood: Mood, me: boolean, vol = 1) {
    this.load(); const P = this.pool(mood), was = this.last.get(mood), rude = mood === 'go' && this.adult && Math.random() < 0.65, keys = Object.keys(P).filter((k) => k !== was && (!rude || k[0] === 'x')), k = keys[Math.floor(Math.random() * keys.length)]; this.last.set(mood, k);
    r.fight.shout = me ? 1.3 : 1.1; this.bubble(r, P[k], me);
    const s = this.sound(), m = this.marks[`${me ? 'p' : 'r'}${r.voice}-${k}`], b = m && this.bank.get(m[2]); if (!s || !b) return;
    const src = s.ctx.createBufferSource(), g = s.ctx.createGain(); src.buffer = b; src.playbackRate.value = me ? 1 : 0.92 + (r.name.length * 37 + r.name.charCodeAt(0)) % 17 / 100; g.gain.value = 1.15 * vol; src.connect(g); g.connect(s.out); src.start(0, m[0], m[1]);
  }
  later(t: number, f: () => void) { this.queue.push({ t, f }); }
  private bubble(r: Rider, text: string, me: boolean) {
    for (const l of this.live) if (l.r === r) l.t = 0; const el = document.createElement('div'); el.className = `h-say${me ? ' me' : ''}`; const b = document.createElement('b'); b.textContent = text; el.append(b); this.el.append(el); this.live.push({ r, el, t: 2.1 }); if (this.live.length > 5) this.live[0].t = 0;
  }
  clear() { for (const l of this.live) l.el.remove(); this.live = []; this.queue = []; for (const b of this.bars) b.el.style.display = 'none'; }
  private put(el: HTMLElement, r: Rider, up: number, cam: THREE.Camera): boolean {
    const v = this.v.copy(r.model.root.position); v.y += up; v.project(cam); const ok = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1; const show = ok ? '' : 'none'; if (el.style.display !== show) el.style.display = show; if (ok) el.style.transform = `translate(${((v.x + 1) * this.w / 2).toFixed(1)}px,${((1 - v.y) * this.h / 2).toFixed(1)}px) translate(-50%,-100%)`; return ok;
  }
  update(dt: number, riders: Rider[], me: Rider, cam: THREE.Camera, fighting: boolean) {
    this.load();
    for (let i = this.queue.length - 1; i >= 0; i--) if ((this.queue[i].t -= dt) <= 0) this.queue.splice(i, 1)[0].f();
    this.live = this.live.filter((l) => { l.t -= dt; if (l.t <= 0) { l.el.remove(); return false; } this.put(l.el, l.r, l.r.fight.fall > 0 ? 1.2 : 2.12, cam); l.el.style.opacity = String(Math.min(1, l.t * 4)); return true; });
    const near = fighting ? riders.filter((r) => r === me ? r.fight.guts < 0.97 : r.fight.fall <= 0 && r.finished === undefined && (r.bike.pos.distanceTo(me.bike.pos) < 9 || (r.fight.guts < 0.95 && r.bike.pos.distanceTo(me.bike.pos) < 16))).sort((a, b) => a.bike.pos.distanceToSquared(me.bike.pos) - b.bike.pos.distanceToSquared(me.bike.pos)) : [];
    this.bars.forEach((b, i) => { const r = near[i]; if (!r) { if (b.r) { b.r = null; b.el.style.display = 'none'; } return; } if (b.r !== r) { b.r = r; b.name.textContent = r === me ? '' : r.name; b.g = -1; } const g = Math.max(0, Math.round(r.fight.guts * 20) / 20); if (g !== b.g) { b.g = g; b.bar.style.width = `${g * 100}%`; b.bar.style.background = g > 0.6 ? '#7be35a' : g > 0.3 ? '#ffb21f' : '#ff4a2e'; } if (this.live.some((l) => l.r === r)) b.el.style.display = 'none'; else this.put(b.el, r, r === me ? 2.02 : 1.98, cam); });
  }
}
