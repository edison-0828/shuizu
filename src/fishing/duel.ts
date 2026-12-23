import { stats, freshKit } from "./gear";
export type Phase =
  | "ready"
  | "cast"
  | "wait"
  | "nibble"
  | "bite"
  | "fight"
  | "landed"
  | "release"
  | "lost";
export const sat = (n: number) => Math.min(1, Math.max(0, n));
export function ease(n: number) {
  n = sat(n);
  return n * n * (3 - 2 * n);
}
const { sin, exp } = Math;
export const pulse = (x: number, w: number) => exp(-((x / w) ** 2));
export class Duel {
  zone = 0;
  gear = stats(freshKit());
  reset() {
    const { gear, zone } = this;
    Object.assign(this, new Duel(), { gear, zone });
    this.previous = undefined;
  }
  previous?: Duel;
  phase: Phase = "ready";
  age = 0;
  owner: number | null = null;
  tension = 0;
  progress = 0;
  strain = 0;
  run = 0;
  flex = 0;
  velocity = 0;
  reel = 0;
  slack = 0;
  swim = 0;
  reason = "";
  released = -1;
  penalty = 0;
  delay = 0;
  get holding() {
    return this.owner !== null;
  }
  get peck() {
    return this.phase === "nibble"
      ? pulse(this.age - 0.95, 0.115) + 0.8 * pulse(this.age - 1.59, 0.14)
      : 0;
  }
  get pull() {
    return this.phase === "fight" ? ease(this.age / 0.16) : 0;
  }
  change(next: Phase) {
    this.phase = next;
    this.age = 0;
  }
  fail(reason: string) {
    this.previous = Object.assign(new Duel(), this);
    this.reason = reason;
    this.owner = null;
    this.change("lost");
  }
  press(id: number) {
    if (this.holding) return;
    switch (this.phase) {
      case "ready":
      case "lost":
        if (this.phase !== "ready" && this.age < 0.85) return;

        this.reset();
        this.previous = undefined;
        this.delay = (0.85 + Math.random() * 1.5) * this.gear.wait;
        this.change("cast");
        break;
      case "nibble":
      case "wait":
        this.fail("提早了，等浮漂沉下去");
        break;
      case "bite":
        this.penalty = Math.max(0, this.age - 0.48) * 65;
        this.previous = Object.assign(new Duel(), this);
        this.change("fight");
        this.owner = id;
        break;
      case "fight":
        this.owner = id;
        break;
    }
  }
  release(id: number) {
    if (this.owner === id) this.owner = null;
  }
  tick(dt: number) {
    this.age += dt;
    const a = this.age;
    let force = 0;
    switch (this.phase) {
      case "release":
        if (a > 0.95) {
          this.reset();
        }
        break;
      case "cast":
        force =
          -0.34 * pulse(a - 0.24, 0.13) +
          0.55 * pulse(a - 0.49, 0.1) -
          0.12 * pulse(a - 0.73, 0.1);
        if (a > 1.68) this.change("wait");
        break;
      case "wait":
        if (a > this.delay) this.change("nibble");
        break;
      case "nibble":
        force = 0.15 * this.peck;
        if (a > 2.22) this.change("bite");
        break;
      case "bite":
        force = 0.36 * ease(a / 0.25);
        if (a > 1.68 * this.gear.window) this.fail("慢了一步，鱼跑了");
        break;
      case "fight": {
        // Fish sprints briefly against the clutch, then coasts. The blank lags the load.
        const cycle = (a + 0.07 * sin(a * 2.4)) % 2.38;
        this.run = pulse(cycle - 1.24, 0.42) * (0.92 + 0.08 * sin(a * 4));
        const target =
          (this.holding ? 0.54 : 0.12) +
          this.run * (this.holding ? 0.85 : 0.51) +
          0.18 * pulse(a - 0.19, 0.12);
        this.tension +=
          (target * this.gear.load - this.tension) *
          (1 - exp(-dt * 6 * (this.holding ? 1 : this.gear.relief)));
        this.penalty +=
          dt *
          (Math.max(0, this.tension - 0.9) * 190 +
            Math.max(0, this.slack - 1) * 24);
        this.strain = Math.max(
          0,
          this.strain + dt * (this.tension > 0.95 ? 1 : -2),
        );
        this.slack = Math.max(0, this.slack + dt * (this.holding ? -3 : 1));
        if (this.holding)
          this.reel += dt * (14 - 8 * this.run) * this.gear.speed;
        this.progress = sat(
          this.progress +
            dt *
              (this.holding
                ? (0.255 - 0.19 * this.run) * this.gear.speed
                : -0.075 * this.run),
        );
        force =
          this.tension +
          0.12 * pulse(a - 0.21, 0.085) +
          0.065 * sin(a * 18) * this.run;
        if (this.strain > 0.34 * this.gear.limit)
          this.fail("鱼线断了，冲刺时松手");
        else if (this.slack > 3.6) this.fail("鱼线太松，鱼脱钩了");
        else if (this.progress >= 1) {
          this.previous = undefined;
          this.change("landed");
          this.owner = null;
        }
        break;
      }
      case "landed":
        force = 0.29 + 0.07 * sin(a * 7) * exp(-a);
        break;
    }
    if (this.phase === "landed" || this.phase === "lost") {
      this.run *= exp(-dt * 4);
      this.tension *= exp(-dt * 5);
    }
    this.swim += dt * (1 + this.run * 2 + (this.phase === "fight" ? 1 : 0));
    this.velocity += dt * (390 * (force - this.flex) - 24 * this.velocity);
    this.flex += this.velocity * dt;
  }
}
