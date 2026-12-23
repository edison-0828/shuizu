import { strokes } from "./life/motion";
import { baseId } from "./catalog";
import type { Fish } from "./shoal";
const { sin, cos, abs, exp, hypot } = Math;
// Radians/sec, trunk flexibility, tail sweep, fin cadence, stroke,
// turn rate, coast fraction, surge frequency, vertical excursion.
function gait(
  rate: number,
  flex: number,
  sweep: number,
  finRate: number,
  fan: number,
  turn: number,
  coast: number,
  cycle: number,
  lift: number,
) {
  return { rate, flex, sweep, finRate, fan, turn, coast, cycle, lift };
}
const gaits = [
  gait(8.7, 0.96, 1, 9.1, 1, 10, 0.43, 3.4, 1), // clown: short kicks
  gait(6.9, 0.73, 1.22, 5.8, 0.76, 8, 0.39, 2.1, 0.69), // tang: sustained arcs
  gait(5.4, 0.57, 0.74, 8.7, 1.35, 7.6, 0.22, 2.3, 0.87), // butterfly: scull
  gait(11, 1.14, 1.03, 10, 0.86, 12, 0.68, 3.9, 0.8), // dottyback: dash
  gait(9.6, 0.79, 1.23, 4.5, 0.55, 10, 0.53, 2, 0.43), // flying
  gait(9.1, 1.12, 1.15, 8.1, 1, 11, 0.47, 3, 1.13), // anthias
  gait(5.1, 0.65, 0.81, 6.2, 1.1, 6.6, 0.27, 1.55, 0.81), // bannerfish
  gait(5, 0.34, 0.56, 17.3, 1.4, 9, 0.29, 2.6, 0.76), // puffer: fin driven
  gait(3.8, 0.71, 0.73, 3.3, 1.24, 5.8, 0.48, 1.27, 0.54), // lionfish
  gait(5.7, 0.64, 0.79, 7.5, 1.65, 7.4, 0.41, 2.2, 0.84), // parrotfish
  gait(8.2, 0.45, 1.35, 4.1, 0.48, 10, 0.81, 1.64, 0.27), // barracuda: stiff trunk
  gait(8.5, 0.78, 0.94, 10.6, 1.13, 10.4, 0.39, 3.6, 1.04),
  ...strokes,
];
export const gaitFor = (k: number) => gaits[baseId(k)];
export function drive(f: Fish) {
  const g = gaitFor(f.k);
  const wave = 0.5 + 0.5 * sin(f.clock * g.cycle);
  return 1 - g.coast * (1 - wave * wave);
}
// Cascaded dampers transport heading and pitch down the spine. No phase resets
// on speed changes, takeoff, landing or capture.
export function pose(f: Fish, dt: number) {
  const g = gaitFor(f.k),
    speed = hypot(f.vx, f.vy);
  const follow = (v: number, target: number, rate: number) =>
    v + (target - v) * (1 - exp(-dt * rate));
  const rate = (g.turn * (f.feeding ? 1.32 : 1)) / Math.sqrt(f.size);
  const goal = f.trapped
    ? f.dir
    : Math.tanh(f.vx / (f.feeding ? 15 : baseId(f.k) >= 12 ? 1.95 : 10));
  f.face = follow(f.face, goal, rate);
  f.trunk = follow(f.trunk, f.face, rate * 1.42);
  f.tailFace = follow(f.tailFace, f.trunk, rate * 1.13);
  f.tipFace = follow(f.tipFace, f.tailFace, rate * 1.28);
  f.turn = f.face - f.tailFace;
  // Load the bend while braking, before the head passes through front view.
  const braking = f.dir * f.vx < 0 && !f.trapped && !f.air;
  f.coil = follow(
    f.coil,
    braking ? 1 : Math.min(1, abs(f.turn)),
    rate * (braking ? 1.2 : 0.76),
  );
  f.wing = follow(f.wing, f.air ? 1 : 0, 15);
  f.effort = follow(
    f.effort,
    Math.min(1, speed / 100 + abs(f.turn) * 0.65 + f.fear),
    9,
  );
  const glide = (1 - drive(f)) * (1 - Math.max(f.effort ** 2, f.pulse));
  f.beat +=
    (dt *
      (g.rate * (0.69 + f.effort * 0.97) * (1 - 0.73 * glide) + f.pulse * 19) *
      (1 - 0.84 * f.wing)) /
    f.size;
  f.finBeat +=
    (dt *
      (g.finRate * (1.12 - 0.25 * f.effort + 0.36 * abs(f.turn)) +
        f.pulse * 13) *
      (1 - 0.86 * f.wing)) /
    Math.sqrt(f.size);
  const tilt = Math.atan2(f.vy, abs(f.vx) + (f.air ? 1 : 23)) * f.face;
  f.pitch = follow(f.pitch, tilt, f.air ? 25 : 9);
  f.tailPitch = follow(f.tailPitch, f.pitch, f.air ? 15 : 7);
}
// Non-simulated thumbnails and nursery fish use an absolute time sample.
export function sampleSwim(
  f: Fish,
  time: number,
  dir: number,
  phase: number,
  young = false,
) {
  const g = gaitFor(f.k),
    t = time * (young ? 1.48 : 1);
  f.clock = time + phase;
  f.beat = t * g.rate + phase;
  f.finBeat = t * g.finRate + phase * 1.4;
  f.face = f.trunk = f.tailFace = f.tipFace = dir;
  f.turn = 0;
  f.tailPitch = f.pitch;
}
export function spine(f: Fish) {
  const g = gaitFor(f.k),
    w = f.beat;
  const effort = 0.48 + f.effort * 0.97 + f.pulse * 2.1;
  const push =
    effort * (1 - (1 - drive(f)) * (1 - f.effort ** 2)) * (1 - 0.88 * f.wing);
  const bend = Math.min(1, 0.73 * f.coil + 0.67 * abs(f.turn));
  const bank = Math.tanh((f.pitch - f.tailPitch) * 3) * f.trunk;
  const curve = (6.3 * bend + 2.35 * bank) * (0.39 + 0.61 * g.flex);
  // Hold the skull steady. Wave amplitude increases behind the gill cover.
  function offset(x: number) {
    const s = Math.max(0, (6 - x) / 19);
    return s * s * (curve + 1.86 * g.flex * push * sin(w - 2.25 * s));
  }
  return { offset, push, bend, g };
}
