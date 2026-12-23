import { colors } from "./gear";
import type { Rod } from "./rod";
import {
  box,
  step,
  shape,
  line,
  disk,
  ink,
  cream,
  brass,
  type C,
} from "./pixels";
const { sin, cos } = Math;
const skin = "#ffd096",
  shade = "#d67a54",
  hair = "#482738",
  chestnut = "#8a4131";
export function angler(c: C, t: number, roll: number, r: Rod) {
  const b = (x: number, y: number, w: number, h: number, col: string) =>
    box(c, x, y, w, h, col);
  const breath = sin(t * 2.23) * 0.78;
  const { ax, ay, lean, angle } = r;
  const rod = (u: number) => r.points[Math.round(u * 32)];
  c.save();
  c.lineCap = "round";
  // Rolled denim and deck shoes.
  line(c, ink, 15, 12, -40, 33, -40, 43, -28);
  line(c, "#2a4978", 11, 12, -40, 33, -40, 43, -28);
  line(c, "#6288ae", 3, 16, -44, 34, -44, 40, -37);
  line(c, cream, 5, 35, -32, 43, -38);
  step(c, 39, -34, 18, 9, ink);
  b(42, -32, 12, 4, "#df5436");
  b(43, -29, 12, 2, cream);
  // Loose scarf tails arc downstream, pinned at the collar.
  for (let k = 0; k < 2; k++) {
    for (let i = 0; i < 33; i++) {
      const u = i / 33,
        x = 4 - i + lean * 24,
        y =
          -64 +
          u * (k ? 8 : 1) +
          u * (3.8 * sin(t * 4.6 - 6 * u + k) + 1.7 * cos(t * 2.8 - u * 4)) +
          breath;
      b(x, Math.round(y), 1.3, 6 - u * 2, "#852235");
      b(
        x,
        Math.round(y),
        1.3,
        4 - u * 2,
        i === 27 ? cream : k ? "#da3139" : "#ff6042",
      );
    }
  }
  // Jacket and buoyancy vest.
  c.save();
  c.translate(0, breath);
  c.translate(12, -38);
  c.rotate(lean - roll * 0.38);
  c.translate(-12, 38);
  shape(
    c,
    "#17627d",
    [-4, -39, -2, -54, 4, -65, 20, -66, 29, -55, 26, -38, 9, -35],
    2.4,
  );
  shape(c, "#26bcb0", [1, -43, 1, -54, 7, -63, 20, -64, 24, -48, 21, -42]);
  line(c, "#8dffe2", 2, 1, -53, 6, -61, 11, -62);
  shape(c, "#ef672e", [1, -41, 4, -59, 12, -63, 19, -54, 19, -39, 9, -37], 1.7);
  line(c, brass, 4, 6, -55, 8, -41);
  b(1, -48, 16, 4, ink);
  b(4, -47, 7, 2, "#b8d2cf");
  step(c, -4, -45, 31, 7, ink);
  b(-2, -44, 27, 3, "#27647b");
  // Face, ear, chestnut locks and an embroidered straw hat.
  c.save();
  c.translate(12, -77 + 0.4 * sin(t * 1.59));
  c.rotate(0.078 + 0.047 * cos(t * 1.72) - roll * 0.34);
  step(c, -17, -12, 34, 27, ink, 5);
  step(c, -19, -7, 37, 17, ink, 3);
  step(c, -16, -10, 32, 23, hair, 4);
  step(c, -6, -6, 24, 20, ink, 4);
  step(c, -5, -5, 21.5, 17.5, skin, 3);
  b(-3, 10, 16, 2.5, shade);
  b(13, 7, 3, 2, "#ffb16b");
  step(c, -7, 0, 8, 9, ink);
  step(c, -6, 1, 7, 7, skin);
  b(-5, 3, 3, 3, shade);
  b(-14, 3, 7, 9, hair);
  b(-17, 1, 5, 7, chestnut);
  b(-9, 8, 4, 5, chestnut);
  b(-7, -7, 10, 7, hair);
  b(-3, -5, 5, 10, hair);
  b(1, -6, 5, 6, chestnut);
  b(6, -7, 4, 6, hair);
  b(10, -7, 5, 5, chestnut);
  b(-15, -3, 4, 3, "#c96838");
  b(-10, -4, 3, 2, brass);
  const blink = (t + 0.3) % 3.89;
  const eyeH = 1 + 5 * Math.min(1, Math.abs(blink - 2.14) / 0.09);
  step(c, 8, 6 - eyeH, 4, eyeH, ink, 0.5);
  if (eyeH > 4) {
    b(8.4, 6.4 - eyeH, 1.6, 1.8, "white");
    b(10, 4, 1.5, 1.3, "#427589");
  }
  b(4, 6, 4.5, 2.1, "#ff8463");
  b(5, 6, 1, 1, cream);
  b(13, 8, 2, 1.4, hair);
  // Crown, hat band, woven brim and sea-star pin.
  step(c, -18, -24, 32, 18, ink, 5);
  step(c, -16, -22, 28, 16, "#e69536", 4);
  step(c, -14, -23, 23, 12, brass, 3);
  b(-10, -23, 15, 2, "#ffec94");
  b(-14, -20, 4, 2, cream);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 5; i++)
      b(-12 + i * 5 + (j % 2), -19 + j * 2, 2, 1, "#c9752e");
  b(-17, -14, 30, 6, "#b62b30");
  b(-16, -14, 24, 3, "#ff5a36");
  step(c, -25, -10, 51, 8, ink, 3);
  step(c, -24, -10, 48, 6, "#cb722e", 2);
  b(-22, -10, 44, 4, brass);
  b(-18, -10, 36, 1.5, "#fff6ae");
  for (let j = 0; j < 10; j++) b(-20 + 4 * j, -7, 2, 1, "#ee8c2e");
  disk(c, -10, -12, 3.8, ink);
  disk(c, -10, -12, 2.6, "#37ced5");
  b(-11, -14, 2, 2, cream);
  c.restore();
  step(c, -2, -66, 26, 8, ink);
  b(0, -65, 22, 5, "#d73830");
  b(1, -65, 19, 2, "#ff8250");
  c.restore();
  // Reel and the far hand.
  line(c, ink, 9, 23, -57 + breath, 31, -50, 45, ay - 5);
  line(c, "#24a999", 6, 23, -57 + breath, 31, -50, 45, ay - 5);
  disk(c, 45, ay - 5, 4, skin);
  line(
    c,
    ink,
    6,
    ax - 17 * cos(angle),
    ay - 17 * sin(angle),
    ax + 6 * cos(angle),
    ay + 6 * sin(angle),
  );
  line(
    c,
    "#be622a",
    3.6,
    ax - 17 * cos(angle),
    ay - 17 * sin(angle),
    ax + 6 * cos(angle),
    ay + 6 * sin(angle),
  );
  for (let pass = 0; pass < 2; pass++) {
    for (let j = 0; j < 32; j++) {
      const u = j / 32,
        [x, y] = rod(u),
        [x2, y2] = rod((j + 1) / 32);
      line(
        c,
        pass
          ? j % 6 === 1
            ? ["#c95129", "#2374ae", "#ffecac"][r.rod]
            : colors[0][r.rod]
          : ink,
        (pass ? 0.55 : 1.85) + (1 - u) * 2,
        x,
        y,
        x2,
        y2,
      );
    }
  }
  for (const u of [0.14, 0.4, 0.65, 0.86, 1]) {
    const [x, y] = rod(u);
    disk(c, x, y + 1.7, 1.48, ink);
    b(x - 0.25, y + 1.35, 1, 1, cream);
  }
  disk(c, 44, ay + 7, 6.3, ink);
  disk(c, 44, ay + 7, 4.6, "#7fadd0");
  disk(c, 44, ay + 7, 3, blue);
  disk(c, 44, ay + 7, 1.6, brass);
  line(c, ink, 1.6, 44, ay + 7, 44 + 6 * cos(r.reel), ay + 7 + 6 * sin(r.reel));
  disk(c, 44 + 6 * cos(r.reel), ay + 7 + 6 * sin(r.reel), 1.6, ink);
  // A two-link arm connects the moving shoulder and the fixed grip.
  const sy = -56 + breath,
    dx = ax - 15,
    dy = ay - sy;
  const span = Math.hypot(dx, dy),
    elbow = Math.sqrt(Math.max(0, 15 * 15 - (span * span) / 4));
  const mx = 15 + dx * 0.5 - (dy / span) * elbow,
    my = sy + dy * 0.5 + (dx / span) * elbow;
  line(c, ink, 12, 15, sy, mx, my, ax, ay);
  line(c, "#158d9b", 8.8, 15, sy, mx, my, ax, ay);
  line(c, "#59e2c3", 4, 14, sy - 1, mx, my - 2, ax, ay - 2);
  line(c, cream, 3.5, 32, ay + 1, 35, ay + 7);
  disk(c, ax, ay, 4.6, ink);
  disk(c, ax, ay, 3.6, skin);
  b(ax - 2, ay - 3, 5, 1.5, cream);
  b(ax, ay + 1, 3, 1, shade);
  c.restore();
}
const blue = "#27527e";
