import { type C, disk, line, shape, box, cream, halo } from "./pixels";
import type { Feedback, Spray } from "./feedback";
import { sat } from "./duel";
const { sin, cos, PI, round } = Math;
function ring(c: C, x: number, y: number, r: number, t: number) {
  for (let j = 0; j < 5; j++) {
    const start = j * 1.256 + t * 0.37;
    c.beginPath();
    c.ellipse(
      x,
      y,
      r,
      r * 0.194,
      0,
      start,
      start + 0.72 + 0.39 * sin(j * 5 + t * 7),
    );
    c.stroke();
  }
}
function splash(c: C, p: Spray, col: string) {
  const { x, y, size: s, age: a, seed } = p;
  c.save();
  c.lineWidth = 1.25;
  for (let j = 0; j < 3; j++) {
    const q = sat((a - j * 0.105) / 0.86);
    if (!q) continue;
    c.globalAlpha = (1 - q) ** 1.35;
    c.strokeStyle = j === 1 ? col : "#fffdeb";
    ring(c, x, y, 4 + s * (1 - (1 - q) ** 2) * 67, q + j);
  }
  c.globalAlpha = 1;
  const crown = sat(a / (0.25 * s + 0.075));
  if (crown < 1) {
    for (let j = -5; j <= 5; j++) {
      const u = j / 5,
        w = (9 + 22 * crown) * s;
      const h = (13 + 11 * Math.cos(seed + 4 * j) ** 2) * sin(crown * PI) * s;
      const bx = x + u * w,
        by = y + cos(j * 1.27) * 3;
      shape(c, col, [
        bx - 6 * s,
        by,
        bx + u * h * 0.51,
        by - h,
        bx + 6 * s,
        by + 1,
      ]);
      line(
        c,
        "#ffffff",
        1.7,
        bx - 4 * s,
        by - 2,
        bx + u * h * 0.51,
        by - h,
        bx + 4 * s,
        by - 2,
      );
    }
  }
  for (let i = 0; i < 26 * s; i++) {
    const speed = 0.24 + 0.31 * (0.5 + 0.5 * sin(i * 12.12 + seed)),
      q = a / (speed * (0.64 + 0.36 * s));
    if (q > 1) continue;
    const dir = i % 2 ? 1 : -1,
      dx = dir * (7 + (10 + 37 * cos(i * 2.87) ** 2) * q) * s;
    const h = 131 * speed * speed * s;
    const u = round(x + dx),
      v = round(y - 4 * h * q * (1 - q) + 3 * sin(i));
    c.globalAlpha = sat((1 - q) * 5);
    if (q < 0.32) line(c, col, 1.3, u, v, u - dir * 2, v + 4 * s);
    disk(c, u, v, 1 + (i % 3) * 0.55 * s, col);
    box(c, u - 1, v - 1, 1.6, 1.6, "#fff");
  }
  c.restore();
}
export function waterFx(c: C, fx: Feedback, zone: number) {
  const color = ["#89ffff", "#ffe5cc", "#86ffde"][zone];
  for (const p of fx.sprays) splash(c, p, color);
  c.save();
  for (const w of fx.wake) {
    const v = w.age / 0.65,
      power = w.power;
    const x = w.x - 24 * v * cos(w.angle) + 6 * sin(w.x + 5 * v),
      y = w.y - v * 38;
    c.globalAlpha = (1 - v) * (0.32 + 0.56 * power);
    const r = 1 + 1.2 * sin(w.x) ** 2 + v;
    c.beginPath();
    c.arc(x, y, r, 0, PI * 2);
    c.lineWidth = 0.87;
    c.strokeStyle = color;
    c.stroke();
    box(c, x - r * 0.73, y - r * 0.72, 1.3, 1.3, cream);
    if (w.age < 0.19 && power > 0.22) {
      c.save();
      c.translate(w.x, w.y);
      c.rotate(w.angle);
      c.globalAlpha = power * (1 - w.age / 0.19) * 0.64;
      for (const j of [-1, 1]) {
        c.beginPath();
        c.moveTo(5, j * 4);
        c.quadraticCurveTo(
          -12,
          j * (10 + v * 32),
          -24 - 16 * v,
          j * (5 + v * 34),
        );
        c.stroke();
      }
      c.restore();
    }
  }
  c.restore();
}
