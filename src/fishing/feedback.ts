import type { Game } from "../game";
import type { Cue } from "./sound";
import type { Rig } from "./rig";
import type { Phase } from "./duel";
export type Spray = {
  x: number;
  y: number;
  size: number;
  age: number;
  seed: number;
};
export type Eddy = {
  x: number;
  y: number;
  age: number;
  angle: number;
  power: number;
};
// Small event history in world coordinates: droplets and wakes stay behind
// when the buoy and tail change direction. Simulation runs at 120 Hz.
export class Feedback {
  sprays: Spray[] = [];
  wake: Eddy[] = [];
  private phase?: Phase;
  private age = -1;
  private run = 0;
  private held = false;
  private trail = 0;
  private seed = 0;
  private lastCard = -1;
  constructor(private g: Game) {}
  clear() {
    this.sprays = [];
    this.wake = [];
    this.phase = undefined;
    this.age = this.lastCard = -1;
    this.run = this.trail = 0;
    this.held = false;
  }
  tick(dt: number) {
    const g = this.g,
      d = g.fishing.duel,
      l = g.landing;
    const changed = d.phase !== this.phase,
      before = changed ? -1 : this.age;
    const at = (time: number) => before < time && d.age >= time;
    const cue = (c: Cue) => g.sound.play(c);
    let pose: Rig | undefined;
    const sample = () => (pose ??= g.fishing.pose);
    const spray = (size: number, x = sample().p.floatX) => {
      this.sprays.push({
        x,
        y: sample().water,
        size,
        age: 0,
        seed: ++this.seed,
      });
    };
    for (const p of this.sprays) p.age += dt;
    for (const p of this.wake) p.age += dt;
    while (this.sprays[0]?.age > 1.15) this.sprays.shift();
    while (this.wake[0]?.age > 0.65) this.wake.shift();
    switch (d.phase) {
      case "cast":
        if (at(0)) cue("load");
        if (at(0.316)) cue("cast");
        if (at(1.05)) {
          spray(1);
          cue("splash");
        }
        break;
      case "nibble":
        if (at(0.89) || at(1.53)) {
          spray(0.32);
          cue("tap");
        }
        break;
      case "bite":
        if (changed) {
          spray(0.78);
          cue("bite");
        }
        break;
      case "fight": {
        if (changed) cue("strike");
        if (at(0.095)) spray(0.92);
        if (d.run > 0.47 && this.run <= 0.47) {
          cue("surge");
          if (d.progress > 0.57) spray(0.68, sample().fishX);
        }
        if (this.held && !d.holding && d.tension > 0.35) cue("slip");
        this.trail -= dt;
        if (this.trail <= 0) {
          this.trail = 0.052 - 0.029 * d.run;
          const r = sample(),
            angle = r.pitch + 0.17 * Math.sin(d.swim * 6);
          this.wake.push({
            x: r.fishX - 61 * Math.cos(angle),
            y: r.fishY - 61 * Math.sin(angle),
            angle,
            power: d.run,
            age: 0,
          });
        }
        break;
      }
      case "lost":
        if (changed) cue(d.reason.includes("断") ? "snap" : "miss");
        break;
      case "release":
        if (at(0.226)) {
          spray(1.15, sample().fishX);
          cue("release");
        }
        break;
      case "landed": {
        if (at(0.117) && d.age < 0.4) {
          spray(1.28, sample().fishX);
          cue("land");
        }
        const crosses = (n: number) => this.lastCard < n && l.age >= n;
        if (l.age - this.lastCard < 0.12) {
          if (crosses(0.62)) cue("shell");
          if (crosses(l.flip)) cue("turn");
          if (l.rare && crosses(l.flip + 0.55)) cue("foil");
          if (crosses(l.done - 0.16)) cue("seal");
        }
        break;
      }
    }
    this.lastCard = d.phase === "landed" ? l.age : -1;
    this.run = d.run;
    this.phase = d.phase;
    this.age = d.age;
    this.held = d.holding;
  }
}
