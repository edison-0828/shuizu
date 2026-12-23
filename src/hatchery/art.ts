import { type C, box, cream, ink, label, step, brass } from "../fishing/pixels";
import { Fish } from "../shoal";
import { sampleSwim } from "../swim";
import { paintFish } from "../fishArt";
import { baseId } from "../catalog";
export const aqua = "#85f4e3",
  muted = "#a7ccdf",
  navy = "#071d3b";
export function panel(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  border = "#4985a0",
  fill = "#0e3456",
) {
  step(c, x, y + 4, w, h, "#041329", 8);
  step(c, x, y, w, h, border, 8);
  step(c, x + 3, y + 3, w - 6, h - 6, fill, 6);
  box(c, x + 10, y + 4, w - 20, 2, "#ffffff26");
}
export function button(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  str: string,
  hot = false,
) {
  panel(c, x, y, w, h, hot ? "#fff3ad" : "#4b91ad", hot ? brass : "#134368");
  label(c, str, x + w / 2, y + h / 2, hot ? 23 : 20, hot ? ink : cream);
}
const sprites = Array.from({ length: 9 }, () => new Fish(0, 0, 0, 1));
export function swim(
  c: C,
  i: number,
  k: number,
  x: number,
  y: number,
  t: number,
  size: number,
  dir = 1,
) {
  const f = sprites[i];
  f.k = k;
  f.size = 1;
  f.pitch = 0.045 * Math.cos(t * 1.4 + i);
  f.effort = 0.52;
  sampleSwim(f, t, dir, i * 2, size < 1);
  paintFish(c, f, x, y, size * (baseId(k) === 6 ? 0.79 : 1));
}
export const numberTag = (uid: number) => "#" + String(uid).padStart(4, "0");
