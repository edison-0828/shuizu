import { seas } from "../catalog";
import { Duel } from "./duel";
import { rig } from "./rig";
const { sin, cos, atan2 } = Math;
export const surface = 270;
// Signed height of the swell at a point along the glass. Short ripples travel
// independently of the longer waves that carry the weight of the hull.
export function wave(x: number, t: number) {
  return (
    surface +
    4.8 * sin(0.021 * x - t * 1.34) +
    2.6 * sin(0.039 * x + t * 1.91 + 0.7) +
    1.18 * cos(0.094 * x - t * 2.73) +
    0.54 * sin(0.183 * x + t * 4.1)
  );
}
export function tide(t: number) {
  const x = 133 + 4.4 * sin(t * 0.65) + 1.5 * sin(t * 1.63);
  const sample = (dx: number) => wave(x + dx, t - 0.19);
  const y =
    0.18 * (sample(-68) + sample(68)) +
    0.22 * (sample(-34) + sample(34)) +
    0.2 * sample(0) -
    0.7;
  const roll = atan2(
    sample(58) - sample(-58) + 0.37 * (sample(38) - sample(-38)),
    152,
  );
  const floatX = 316 + 5 * sin(t * 0.89 + 1) + 2.4 * cos(t * 1.76);
  const floatY = wave(floatX, t - 0.045);
  const angle = 0.16 * cos(t * 2.3) + 0.1 * sin(t * 1.72);
  const baitX = floatX + 5 * sin(t * 1.37 - 0.9) + 3 * sin(t * 0.74);
  const baitY = 407 + 2.9 * sin(t * 1.42 - 0.65) + 0.26 * (floatY - surface);
  return { x, y, roll, floatX, floatY, angle, baitX, baitY };
}
export type Tide = ReturnType<typeof tide>;
export class Fishing {
  duel = new Duel();
  tick(dt: number) {
    this.time += dt;
    this.duel.tick(dt);
  }
  open = false;
  fromBook = false;
  time = 0;
  hud = true;
  enter(book = false) {
    this.duel = new Duel();
    this.open = true;
    this.fromBook = book;
    this.time = 0;
    this.hud = true;
  }
  get pose() {
    return rig(tide(this.time), this.time, this.duel);
  }
  get report() {
    return this.open
      ? {
          location: seas[this.duel.zone],
          hud: this.hud,
          pose: this.pose.p,
          phase: this.duel.phase,
          age: this.duel.age,
          tension: this.duel.tension,
          progress: this.duel.progress,
          holding: this.duel.holding,
          reason: this.duel.reason,
          tip: [this.pose.x, this.pose.y],
          flex: this.duel.flex,
        }
      : null;
  }
}
