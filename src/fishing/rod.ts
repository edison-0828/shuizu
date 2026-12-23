import { Duel, ease, pulse } from "./duel";
const { sin, cos } = Math;
// Integrate tangents along a constant-length blank. Thin outer sections flex most.
export function rodPose(t: number, roll: number, d: Duel) {
  const a = d.age,
    cast = d.phase === "cast",
    wind = cast ? ease(a / 0.31) * (1 - ease((a - 0.31) / 0.31)) : 0;
  const strike = d.pull * (0.65 + 0.35 * pulse(a - 0.21, 0.13));
  const lift =
    wind * 1.2 +
    strike * 0.63 +
    (d.phase === "ready" ? 0.22 : 0) +
    (d.phase === "landed"
      ? 0.41 + 0.3 * ease(a / 0.55)
      : d.phase === "release"
        ? 0.71 - 0.49 * ease(a / 0.48)
        : 0) +
    (d.phase === "cast" ? 0.22 * (1 - ease(a / 0.25)) : 0) +
    (d.phase === "lost"
      ? 0.22 * ease(a / 0.5) +
        (d.previous?.phase === "fight" ? 0.41 : 0) * (1 - ease(a / 0.29))
      : 0);
  const snap = cast ? pulse(a - 0.64, 0.21) : 0;
  const hand = sin(t * 2.23) * 0.48 + 1.26 * sin(t * 1.48 + 0.4);
  const ax = 40,
    ay = -52 + hand - lift * 12 + snap * 5 + d.flex * 3;
  const lean = -0.17 * lift + 0.09 * snap - 0.06 * d.flex;
  const angle = -0.86 - lift * 0.77 + snap * 0.34 - roll * 0.55 + hand * 0.011;
  const bend =
    0.61 +
    [1.29, 1.44, 1.1][d.gear.rod] * d.flex +
    0.024 * sin(t * 2.5) -
    wind * 0.26;
  const points = [[ax, ay]];
  for (let i = 0; i < 32; i++) {
    const u = (i + 0.5) / 32;
    const r = angle + bend * (0.27 * u + 0.73 * u ** 1.55);
    points.push([points[i][0] + 4.58 * cos(r), points[i][1] + 4.58 * sin(r)]);
  }
  const [x, y] = points[32];
  return {
    ax,
    ay,
    angle,
    lean,
    points,
    x,
    y: y + 2,
    rod: d.gear.rod,
    reel: d.reel,
  };
}
export type Rod = ReturnType<typeof rodPose>;
