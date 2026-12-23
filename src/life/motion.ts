import type { Fish } from "../shoal";
import { additions, bottomDweller, fixedShell } from "./registry";
const { sin, cos, max } = Math;
export const strokes = additions.map((a, i) => ({
  rate: a.rate,
  flex: i === 10 || i === 11 ? 1.65 : i === 5 || i === 8 ? 0.32 : 0.83,
  sweep: 0.7 + a.lift * 0.38,
  finRate: a.rate * (i < 12 ? 1.28 : 1.72),
  fan: 1,
  turn: 5 + a.speed * 0.084,
  coast: a.coast,
  cycle: 1.1 + a.rate * 0.2,
  lift: a.lift,
}));
export function current(
  f: Fish,
  id: number,
  dx: number,
  dy: number,
  sea: boolean,
) {
  const t = f.clock,
    w = f.beat,
    a = additions[id - 12],
    floor = sea ? 563 : 325;
  const pulse = max(0, cos(w)) ** 3;
  if (bottomDweller(id)) {
    // A bottom animal stays in its own narrow strip of sand, including during feeding.
    const bed = floor - f.bed * 11;
    if (fixedShell(id)) return { dx: 0, dy: (bed - f.y) * 5 };
    const step = 0.07 + 0.93 * (0.5 + 0.5 * sin(t * a.rate * 0.34)) ** 2;
    const hop =
      id === 42
        ? max(0, sin(w)) ** 3 * 19
        : id === 40
          ? pulse * 8
          : id === 29
            ? pulse * 14
            : 0;
    dx = f.feeding
      ? Math.max(-44, Math.min(44, dx))
      : f.dir *
        a.speed *
        (id === 42
          ? pulse * 4
          : id === 45 || id === 47
            ? step + 0.42
            : step * 1.6);
    dy = (bed - hop - f.y) * 6;
  } else if (!f.feeding) {
    if (!sea) dy += (147 + (a.lane - 150) * 0.38 - f.y) * 0.41;
    if (id >= 33 && id <= 35) {
      dx = dx * 0.55 + 7 * sin(0.65 * t);
      dy =
        dy * 0.36 + 10 - 54 * pulse + (sea ? a.lane - f.y : 223 - f.y) * 0.48;
    } else if (id === 36 || id === 37) {
      dx *= 0.48 + 2.2 * pulse;
      dy += sin(w * 0.5) * 19;
    } else if (id === 26 || id === 27) {
      dx *= 0.74;
      dy += 18 * cos(1.9 * t);
    } else if (id === 24 || id === 32) {
      dx *= 0.76 + 0.62 * pulse;
      dy += 17 * sin(w - 0.45);
    } else if (id === 30 || id === 28) {
      dx *= 0.55 + 2 * pulse;
      dy -= 22 * pulse;
    } else if (id === 22 || id === 23) {
      dy += 17 * sin(w);
    } else if (id === 15 || id === 12) {
      dy += 22 * cos(t * 2.3);
    } else if (id === 46) {
      dy += (sea ? 182 - f.y : 164 - f.y) * 1.4;
      dx *= 0.66;
    }
  }
  return { dx, dy };
}
