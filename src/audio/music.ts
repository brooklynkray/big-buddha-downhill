// Original procedural music, synthesised live with Web Audio (no samples, no licences needed).
// Track 1 "Chalong Sunset": Afro house, 122 BPM.  Track 2 "Nakkerd Hill": UK drill, 142 BPM.
type Ctx = AudioContext;

const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

function noiseBuffer(ctx: Ctx, seconds = 1): AudioBuffer {
  const b = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

function distCurve(k: number) {
  const n = 1024, c = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; c[i] = ((1 + k) * x) / (1 + k * Math.abs(x)); }
  return c;
}

export interface Track { name: string; style: string; bpm: number; schedule(step: number, t: number, bar: number): void }

export class Music {
  readonly ctx: Ctx;
  readonly out: GainNode;
  private noise: AudioBuffer;
  private bus: GainNode;
  private reverb: ConvolverNode;
  private tracks: Track[];
  index = 0;
  private nextTime = 0;
  private step = 0;
  private timer = 0;
  private playing = false;

  constructor(ctx: Ctx, dest: AudioNode) {
    this.ctx = ctx;
    this.out = ctx.createGain(); this.out.gain.value = 0.55;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.2;
    this.bus = ctx.createGain();
    this.bus.connect(comp); comp.connect(this.out); this.out.connect(dest);
    this.noise = noiseBuffer(ctx, 2);
    // small plate-ish reverb from decaying noise
    this.reverb = ctx.createConvolver();
    const ir = ctx.createBuffer(2, ctx.sampleRate * 1.8, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); }
    this.reverb.buffer = ir;
    const rv = ctx.createGain(); rv.gain.value = 0.22; this.reverb.connect(rv); rv.connect(this.bus);
    this.tracks = [this.afroHouse(), this.drill()];
  }

  get track() { return this.tracks[this.index]; }
  get trackNames() { return this.tracks.map((t) => `${t.name} (${t.style})`); }

  play(index = this.index) {
    this.index = index;
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    this.stop();
    this.playing = true; this.step = 0; this.nextTime = this.ctx.currentTime + 0.1;
    const tick = () => {
      if (!this.playing) return;
      const spb = 60 / this.track.bpm / 4; // sixteenth notes
      while (this.nextTime < this.ctx.currentTime + 0.15) {
        this.track.schedule(this.step % 16, this.nextTime, Math.floor(this.step / 16));
        this.nextTime += spb; this.step++;
      }
      this.timer = window.setTimeout(tick, 25);
    };
    tick();
  }
  stop() { this.playing = false; clearTimeout(this.timer); }
  next() { this.play((this.index + 1) % this.tracks.length); }
  setVolume(v: number) { this.out.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05); }

  // ---------------------------------------------------------------- instruments
  private env(t: number, a: number, d: number, peak: number, dest: AudioNode = this.bus) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    g.connect(dest); return g;
  }
  private osc(type: OscillatorType, f: number, t: number, dur: number, dest: AudioNode) {
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(dest); o.start(t); o.stop(t + dur + 0.05); return o;
  }
  kick(t: number, v = 1, punch = 150, low = 45, len = 0.35) {
    const g = this.env(t, 0.002, len, 0.9 * v);
    const o = this.osc('sine', punch, t, len, g); o.frequency.exponentialRampToValueAtTime(low, t + 0.09);
    // laptop and phone speakers can't play 45 Hz: a knock around 200 Hz and a beater click carry the beat for them
    const g2 = this.env(t, 0.001, 0.07, 0.45 * v); const o2 = this.osc('triangle', 260, t, 0.08, g2); o2.frequency.exponentialRampToValueAtTime(140, t + 0.06);
    this.noiseHit(t, 0.22 * v, 0.012, 'highpass', 3500);
  }
  noiseHit(t: number, v: number, len: number, type: BiquadFilterType, f: number, q = 1, toReverb = 0) {
    const src = this.ctx.createBufferSource(); src.buffer = this.noise;
    const bp = this.ctx.createBiquadFilter(); bp.type = type; bp.frequency.value = f; bp.Q.value = q;
    const g = this.env(t, 0.001, len, v);
    src.connect(bp); bp.connect(g);
    if (toReverb) { const r = this.ctx.createGain(); r.gain.value = toReverb; bp.connect(r); r.connect(this.reverb); }
    src.start(t, Math.random() * 1.5); src.stop(t + len + 0.05);
  }
  perc(t: number, f: number, v: number, len = 0.18, type: OscillatorType = 'sine') {
    const g = this.env(t, 0.002, len, v);
    const o = this.osc(type, f * 1.6, t, len, g); o.frequency.exponentialRampToValueAtTime(f, t + 0.03);
  }
  pluck(t: number, note: number, v: number, len = 0.5, rev = 0.4) {
    // kalimba / marimba: sine + bright overtone, quick decay
    const g = this.env(t, 0.002, len, v);
    this.osc('sine', midi(note), t, len, g);
    const g2 = this.env(t, 0.001, len * 0.25, v * 0.35); this.osc('sine', midi(note) * 4.2, t, len * 0.3, g2);
    if (rev) { const r = this.ctx.createGain(); r.gain.value = rev; g.connect(r); r.connect(this.reverb); }
  }
  stab(t: number, notes: number[], v: number, len = 0.22, cutoff = 2200) {
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(cutoff, t); lp.frequency.exponentialRampToValueAtTime(cutoff * 0.3, t + len);
    const g = this.env(t, 0.004, len, v);
    lp.connect(g);
    const r = this.ctx.createGain(); r.gain.value = 0.5; g.connect(r); r.connect(this.reverb);
    for (const n of notes) for (const det of [-6, 6]) { const o = this.osc('sawtooth', midi(n), t, len, lp); o.detune.value = det; }
  }
  pad(t: number, notes: number[], v: number, len: number) {
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + len * 0.3); g.gain.linearRampToValueAtTime(0.0001, t + len);
    lp.connect(g); g.connect(this.bus); const r = this.ctx.createGain(); r.gain.value = 0.6; g.connect(r); r.connect(this.reverb);
    for (const n of notes) for (const det of [-9, 9]) { const o = this.osc('triangle', midi(n), t, len, lp); o.detune.value = det; }
  }
  logBass(t: number, note: number, v: number, len = 0.28) {
    // amapiano-style log drum: sine with a pitch dip and a little grit
    const sh = this.ctx.createWaveShaper(); sh.curve = distCurve(3);
    const g = this.env(t, 0.003, len, v);
    sh.connect(g);
    const o = this.osc('sine', midi(note) * 1.5, t, len, sh); o.frequency.exponentialRampToValueAtTime(midi(note), t + 0.04);
    const g2 = this.env(t, 0.003, len * 0.8, v * 0.35); const o2 = this.osc('triangle', midi(note + 12) * 1.5, t, len, g2); o2.frequency.exponentialRampToValueAtTime(midi(note + 12), t + 0.04);
  }
  bass808(t: number, note: number, v: number, len: number, slideTo?: number) {
    const sh = this.ctx.createWaveShaper(); sh.curve = distCurve(6);
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    sh.connect(lp); lp.connect(g); g.connect(this.bus);
    const o = this.osc('sine', midi(note), t, len, sh);
    if (slideTo !== undefined) { o.frequency.setValueAtTime(midi(note), t + len * 0.45); o.frequency.exponentialRampToValueAtTime(midi(slideTo), t + len * 0.75); }
    // the 808's growl an octave up, for small speakers
    const g2 = this.ctx.createGain(); g2.gain.setValueAtTime(v * 0.5, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + len * 0.8); g2.connect(this.bus);
    const o2 = this.osc('triangle', midi(note + 12), t, len, g2);
    if (slideTo !== undefined) { o2.frequency.setValueAtTime(midi(note + 12), t + len * 0.45); o2.frequency.exponentialRampToValueAtTime(midi(slideTo + 12), t + len * 0.75); }
  }

  // ---------------------------------------------------------------- tracks
  private afroHouse(): Track {
    // A minor: Am9 | Fmaj7 | G6 | Em7, two bars each
    const chords = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 67], [55, 59, 62, 64, 67], [52, 55, 59, 62, 67]];
    const roots = [45, 41, 43, 40];
    const bassPat = [0, -1, -1, 0, -1, -1, 7, -1, -1, 0, -1, 10, -1, 7, -1, -1];  // semitones over root, -1 = rest
    const congaPat = [0, 0, 1, 0, 2, 0, 1, 1, 0, 0, 1, 0, 2, 1, 0, 1];          // 1 high, 2 low slap
    const mel = [76, 74, 72, 69, 72, 74, 76, 79, 76, 74, 72, 74];
    return {
      name: 'Chalong Sunset', style: 'Afro house', bpm: 122,
      schedule: (st, t, bar) => {
        const sec = 1 + (Math.floor(bar / 8) % 3);       // no quiet intro: the groove is all there from bar one, sections 1-3 vary
        const ci = Math.floor(bar / 2) % 4;
        if (st % 4 === 0) this.kick(t, 1);
        if (st === 4 || st === 12) this.noiseHit(t, 0.35, 0.12, 'bandpass', 1500, 0.8, 0.3);
        this.noiseHit(t, st % 4 === 2 ? 0.16 : 0.07, 0.05, 'highpass', 7000);                      // shaker
        if (st % 4 === 2) this.noiseHit(t, 0.12, 0.09, 'highpass', 9000);                           // open hat
        const cg = congaPat[st];
        if (cg && sec > 0) this.perc(t, cg === 1 ? 330 : 220, 0.28, 0.16);
        if (st === 6 || st === 14) this.perc(t, 880, 0.12, 0.06, 'triangle');                      // rim click
        const b = bassPat[st];
        if (b >= 0 && sec > 0) this.logBass(t, roots[ci] + 12 + b, 0.5);
        if ((st === 2 || st === 7 || st === 10) && sec !== 0) this.stab(t, chords[ci], 0.09, 0.2, 2600);
        if (st === 0 && bar % 2 === 0) this.pad(t, chords[ci], 0.05, (60 / 122) * 8);
        if (sec >= 2 && (st === 0 || st === 3 || st === 6 || st === 10 || st === 12) && Math.random() < 0.75) {
          this.pluck(t, mel[(bar * 5 + st) % mel.length], 0.13, 0.6);
        }
      },
    };
  }

  private drill(): Track {
    // C minor, dark: Cm | Ab | Fm | G (one bar each)
    const roots = [36, 32, 29, 31];
    const bell = [[72, 75, 79, 75], [68, 72, 75, 72], [65, 68, 72, 68], [67, 71, 74, 71]];
    const kickPat = [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0];
    return {
      name: 'Nakkerd Hill', style: 'UK drill', bpm: 142,
      schedule: (st, t, bar) => {
        const ci = bar % 4;
        const spb = 60 / 142 / 4;
        // hats: sixteenths with triplet rolls at bar ends
        if (st % 2 === 0) this.noiseHit(t, 0.17, 0.04, 'highpass', 7000);
        if ((st === 13 || st === 14) && bar % 2 === 1) { for (let k = 1; k < 3; k++) this.noiseHit(t + (spb * k) / 1.5, 0.12, 0.03, 'highpass', 7500); }
        // half-time snare on beat 3, drill ghost snares
        if (st === 8) this.noiseHit(t, 0.75, 0.2, 'bandpass', 1800, 0.7, 0.35);
        if ((st === 15 && bar % 2 === 0) || (st === 3 && bar % 4 === 3)) this.noiseHit(t, 0.3, 0.08, 'bandpass', 2000, 0.7);
        if (kickPat[st] || (st === 13 && bar % 2 === 1)) this.kick(t, 0.8, 120, 50, 0.2);
        // sliding 808s
        if (st === 0) this.bass808(t, roots[ci], 0.55, spb * 7, bar % 2 ? roots[ci] + 7 : undefined);
        if (st === 10) this.bass808(t, roots[ci] + (bar % 2 ? 3 : 0), 0.45, spb * 6, roots[(ci + 1) % 4]);
        // dark bell melody
        if (st % 4 === 0) this.pluck(t, bell[ci][st / 4], 0.17, 0.45, 0.6);
        if (st % 4 === 2 && bar % 2 === 1) this.pluck(t, bell[ci][(st + 2) / 4 % 4] + 12, 0.08, 0.3, 0.6); // answering high bell
        if (st === 0 && bar % 4 === 0) this.pad(t, [roots[0] + 24, roots[0] + 27, roots[0] + 31], 0.06, (60 / 142) * 16);
      },
    };
  }
}
