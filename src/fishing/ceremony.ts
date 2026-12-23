import { type C, box, cream, halo, line } from "./pixels";
import { spark } from "./cardArt";
import { ease, sat } from "./duel";
const { sin, cos, PI, round } = Math;
// The pearl draws in the orbiting glints. The second wave follows the colour wipe.
export function orbit(c: C, a: number, colour: string, double: boolean) {
  if (a < -1.04 || a > 1.42) return;
  c.save();
  if (a < 0) {
    const k = ease((a + 1.04) / 1.04);
    c.globalAlpha = ease(k * 4);
    for (let j = 0; j < 18; j++) {
      const r = (1 - k) * (177 + 31 * sin(j * 7)),
        theta = j * 2.4 + k * 3;
      for (let i = 3; i >= 0; i--) {
        const x = round(202 + (r + i * 4) * cos(theta - i * 0.039)),
          y = round(326 + (r + i * 4) * sin(theta - i * 0.039));
        if (i) box(c, x, y, 2, 2, "#ffe39997");
        else spark(c, x, y, 4 + (j % 4), j % 2 ? cream : colour);
      }
    }
    halo(c, 202, 326, 102, "#fff3a464");
  } else {
    for (const offset of double ? [0, 0.55] : [0]) {
      const k = sat((a - offset) / 0.84);
      if (k <= 0 || k >= 1) continue;
      c.globalAlpha = sin(PI * k) * 0.92;
      const tint = offset ? "#ffe085" : colour;
      for (let i = 0; i < 16; i++) {
        const theta = (i * PI) / 8 + k * 0.24,
          r = 32 + 300 * (1 - (1 - k) ** 3);
        const x = round(202 + cos(theta) * r),
          y = round(281 + sin(theta) * r);
        line(
          c,
          tint,
          1.6,
          x,
          y,
          x - 34 * cos(theta) * (1 - k),
          y - 34 * sin(theta) * (1 - k),
        );
        spark(c, x, y, 8 * (1 - k) + 2, cream);
      }
    }
  }
  c.restore();
}
export function flourish(c: C, a: number, colour: string) {
  if (a < 0.38) return;
  c.save();
  const k = ease((a - 0.38) / 0.55);
  c.globalAlpha = k;
  for (const s of [-1, 1]) {
    c.save();
    c.translate(202 + s * 58, 82);
    c.scale(s, 1);
    for (let j = 0; j < 5; j++) {
      const x = j * 17 * k,
        y = -Math.round(j * j * 0.64);
      line(c, colour, 1.6, x, y, x + 12, y - 3);
      if (j > 0) {
        line(c, cream, 2, x + 4, y - 1, x, y - 5);
        line(c, colour, 2, x + 5, y, x + 3, y + 5);
      }
    }
    spark(c, 91 * k, -15, 6 + sin(a * 5) * 2, cream);
    c.restore();
  }
  c.restore();
}
