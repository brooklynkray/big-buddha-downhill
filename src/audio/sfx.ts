// Riding sounds: wind rising with speed, tyre roar on tarmac / rumble off-road, freewheel ticks, landings, crashes.
export class Sfx {
  private wind: GainNode; private windF: BiquadFilterNode;
  private tyre: GainNode; private tyreF: BiquadFilterNode;
  private tickAcc = 0;
  private cicada: GainNode; private slide: GainNode; private slideF: BiquadFilterNode; private jet: GainNode; private jetF: BiquadFilterNode;
  readonly out: GainNode;

  constructor(readonly ctx: AudioContext, dest: AudioNode) {
    this.out = ctx.createGain(); this.out.gain.value = 0.7; this.out.connect(dest);
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = buf.getChannelData(0); let b = 0;
    for (let i = 0; i < d.length; i++) { b = 0.97 * b + 0.03 * (Math.random() * 2 - 1); d[i] = b * 6; } // brown-ish noise
    const mk = (type: BiquadFilterType, f: number) => {
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const flt = ctx.createBiquadFilter(); flt.type = type; flt.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = 0;
      src.connect(flt); flt.connect(g); g.connect(this.out); src.start();
      return [g, flt] as const;
    };
    [this.wind, this.windF] = mk('bandpass', 600);
    [this.tyre, this.tyreF] = mk('lowpass', 300);
    [this.slide, this.slideF] = mk('bandpass', 950); this.slideF.Q.value = 5;
    [this.jet, this.jetF] = mk('bandpass', 1500); this.jetF.Q.value = 0.7;
    // cicadas: white noise through a tight band near 5 kHz, pulsing like a real chorus
    const wbuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const wd = wbuf.getChannelData(0); for (let i = 0; i < wd.length; i++) wd[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = wbuf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 5200; bp.Q.value = 9;
    const pulse = ctx.createGain(); pulse.gain.value = 0.5;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 38; const lfoG = ctx.createGain(); lfoG.gain.value = 0.5;
    lfo.connect(lfoG); lfoG.connect(pulse.gain); lfo.start();
    const swell = ctx.createOscillator(); swell.frequency.value = 0.09; const swellG = ctx.createGain(); swellG.gain.value = 0.35;
    this.cicada = ctx.createGain(); this.cicada.gain.value = 0;
    const amp = ctx.createGain(); amp.gain.value = 0.65; swell.connect(swellG); swellG.connect(amp.gain); swell.start();
    src.connect(bp); bp.connect(pulse); pulse.connect(amp); amp.connect(this.cicada); this.cicada.connect(this.out); src.start();
  }

  /** jungle 0..1: cicadas loud on the wooded hill, fading out in town */
  update(dt: number, speed: number, onGround: boolean, offRoad: number, pedalling: boolean, jungle = 1, drift = 0, boost = 0) {
    const t = this.ctx.currentTime;
    this.slide.gain.setTargetAtTime(drift && onGround ? 1.5 : 0, t, 0.05); this.slideF.frequency.setTargetAtTime(880 + Math.random() * 180 + speed * 9, t, 0.04);
    this.jet.gain.setTargetAtTime(boost * 0.9, t, 0.06); this.jetF.frequency.setTargetAtTime(700 + boost * 2400, t, 0.15);
    this.cicada.gain.setTargetAtTime(0.09 * jungle, t, 0.8);
    const v = Math.min(1, speed / 25);
    this.wind.gain.setTargetAtTime(v * v * 0.5, t, 0.1);
    this.windF.frequency.setTargetAtTime(400 + v * 1400, t, 0.1);
    this.tyre.gain.setTargetAtTime(onGround ? v * (0.25 + offRoad * 0.5) : 0, t, 0.05);
    this.tyreF.frequency.setTargetAtTime(onGround ? 180 + v * 500 + offRoad * 300 : 100, t, 0.05);
    // freewheel ratchet ticks when coasting
    if (!pedalling && speed > 1 && onGround) {
      this.tickAcc += dt * (4 + speed * 2.2);
      while (this.tickAcc > 1) { this.tickAcc -= 1; this.click(t + Math.random() * 0.01, 0.05); }
    }
  }

  click(t: number, v: number) {
    const o = this.ctx.createOscillator(); o.type = 'square'; o.frequency.value = 3200;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
    o.connect(g); g.connect(this.out); o.start(t); o.stop(t + 0.02);
  }

  thump(v: number) {
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(Math.min(1, v), t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g); g.connect(this.out); o.start(t); o.stop(t + 0.3);
  }

  private tone(f0: number, f1: number, at: number, len: number, vol: number, type: OscillatorType = 'triangle') { const t = this.ctx.currentTime + at, o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + len + 0.02); }
  /** a rising run of notes, higher the bigger the combo */
  trick(mult: number) { const b = 392 * Math.pow(2, Math.min(7, mult - 1) / 12); [1, 1.25, 1.5, 2].forEach((k, i) => this.tone(b * k, b * k * 1.01, i * 0.055, 0.22, 0.2)); }
  close() { this.tone(1500, 260, 0, 0.32, 0.16, 'sawtooth'); }
  hop() { this.tone(150, 330, 0, 0.13, 0.35, 'sine'); }
  private hiss(f: number, len: number, vol: number, at = 0, q = 0.8) { const t = this.ctx.currentTime + at, s = this.ctx.createBufferSource(), n = Math.floor(this.ctx.sampleRate * len), b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; s.buffer = b; const l = this.ctx.createBiquadFilter(), g = this.ctx.createGain(); l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; g.gain.value = vol; s.connect(l); l.connect(g); g.connect(this.out); s.start(t); }
  /** an arm or a leg through the air, a slap or a boot landing, and a bike going down */
  swish(v: number) { this.hiss(1400, 0.16, 0.35 * v, 0.05); }
  smack(boot: boolean, v: number) { this.thump((boot ? 1 : 0.7) * v); this.hiss(boot ? 700 : 1900, 0.09, 1.3 * v); this.tone(boot ? 170 : 260, 60, 0, 0.12, 0.4 * v, 'sine'); }
  clatter(v: number) { [0, 0.09, 0.2, 0.34, 0.52].forEach((a, i) => { this.tone(900 + 500 * Math.sin(i * 7), 500, a, 0.08, 0.10 * v, 'square'); this.hiss(3000, 0.1, 0.4 * v, a); }); this.hiss(900, 0.8, 0.5 * v, 0.1, 0.5); }
  beep(go: boolean) { this.tone(go ? 880 : 440, go ? 880 : 440, 0, go ? 0.6 : 0.22, 0.25, 'square'); }

  crash() { this.thump(1); for (let i = 0; i < 6; i++) this.click(this.ctx.currentTime + i * 0.03, 0.2); }

  /** bright two-note pluck, rising a little with each coconut in a quick run */
  private nutRun = 0; private nutLast = 0;
  coconut(_count: number) {
    const t = this.ctx.currentTime;
    this.nutRun = t - this.nutLast < 0.9 ? Math.min(this.nutRun + 1, 7) : 0; this.nutLast = t;
    const base = 660 * Math.pow(2, this.nutRun / 12 * 2);
    [0, 0.06].forEach((dt, k) => {
      const o = this.ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = base * (k ? 1.5 : 1);
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t + dt); g.gain.exponentialRampToValueAtTime(0.35, t + dt + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.18);
      o.connect(g); g.connect(this.out); o.start(t + dt); o.stop(t + dt + 0.2);
    });
  }

  /** a car (pitch 1), tuk tuk (1.2) or scooter (1.5) hooting twice; vol 0..1 by distance */
  horn(pitch: number, vol: number) {
    const t = this.ctx.currentTime;
    for (const [at, len] of [[0, 0.16], [0.24, 0.3]]) {
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(0.22 * vol, t + at + 0.02);
      g.gain.setValueAtTime(0.22 * vol, t + at + len - 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800; lp.connect(g); g.connect(this.out);
      for (const f of [400, 500]) { const o = this.ctx.createOscillator(); o.type = 'square'; o.frequency.value = f * pitch; o.connect(lp); o.start(t + at); o.stop(t + at + len + 0.02); }
    }
  }
}
