// Style points: tricks, slides and close shaves chain together into a multiplier. They never change the race clock.
export class Style {
  score = 0; mult = 1; best = 0; private left = 0; private run = 0; list: string[] = [];
  onAdd?: (label: string, pts: number, mult: number) => void; onBank?: (pts: number) => void;
  reset() { this.score = 0; this.mult = 1; this.left = 0; this.run = 0; }
  add(label: string, pts: number) { if (this.left > 0) this.mult = Math.min(8, this.mult + 1); const p = Math.round((pts * this.mult) / 10) * 10; this.score += p; this.run += p; this.left = 4.5; this.onAdd?.(label, p, this.mult); }
  update(dt: number) { if (this.left <= 0) return; this.left -= dt; if (this.left <= 0) { if (this.run > 800) this.onBank?.(this.run); this.mult = 1; this.run = 0; } }
  drop() { this.left = 0; this.mult = 1; this.run = 0; }
  get heat() { return Math.max(0, this.left / 4.5); }
}
