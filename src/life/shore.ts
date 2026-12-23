import { ink, shine, type Pen } from "./brush";
import { spiral } from "./drifters";
const { sin, cos, PI, abs, max } = Math;
export function shrimp(p: Pen) {
  const { id, d, b, a, h, l, w, fin, line, dot, oval, eye, grad } = p;
  const mantis = id === 37,
    lobster = id === 38;
  const kick = sin(w) * (0.8 + p.f.effort);
  for (const s of [-1, 1]) {
    const antenna: number[] = [];
    for (let i = 0; i <= 14; i++)
      antenna.push(
        11 + i * (lobster ? 1.85 : 1.2),
        -4 -
          i * (s < 0 ? (lobster ? 1.65 : 1.1) : 0.52) +
          i * i * 0.038 +
          i * 0.16 * sin(l * 0.34 - i * 0.13 + s),
      );
    line(lobster ? a : h, lobster ? 1.12 : 0.7, ...antenna);
  }
  if (lobster)
    for (let j = 0; j < 4; j++) {
      const x = 5 - j * 4;
      line(d, 2.5, x, 1, x - 3, 5, x - 10 + sin(l + j) * 2, 10 + j * 0.9);
      line(a, 1, x, 1, x - 3, 5, x - 10 + sin(l + j) * 2, 10 + j * 0.9);
    }
  for (let j = 0; j < 6; j++) {
    const x = 8 - j * 3,
      u = sin(l - j * 1.4);
    line(d, 1.7, x, 1, x + 3 + u, 7, x + 1 + u * 3, 12 - 2 * cos(l - j * 1.4));
    line(
      j % 2 ? a : h,
      0.85,
      x,
      1,
      x + 3 + u,
      7,
      x + 1 + u * 3,
      12 - 2 * cos(l - j * 1.4),
    );
  }
  for (let j = 7; j >= 0; j--) {
    const x = 3 - 2.8 * j,
      y = -4 + 0.19 * j * j + kick * j * j * 0.071;
    if (j === 7)
      for (let i = -1; i <= 1; i++)
        fin(x, y, -6 + i * i * 2, i * 5 + kick, 2.1, i ? b : a);
    oval(
      x,
      y,
      3.4,
      5.8 - 0.4 * j,
      grad(y - 5, y + 5, j % 2 && mantis ? a : b),
      j * 0.095,
      0.8,
    );
    line(lobster ? a : h, 1, x - 1, y - 3, x, y + 1, x - 1, y + 2);
  }
  oval(6, -2, 9, 6, grad(-9, 5), 0.2, 0.9);
  for (let j = 0; j < 8; j++)
    dot(j * 1.7, -3 + sin(4 * j) * 1.8, 0.82, lobster ? a : h);
  for (const s of [-1, 1]) {
    const x = 12 + s * 2 + sin(w + s),
      y = -7 + s;
    line(d, 2.5, 10, -3, x, y);
    eye(x, y, mantis ? 2.4 : 1.6);
    const thrust = mantis ? max(0, cos(w * 0.43)) ** 9 * 8 : 0;
    line(d, 2.5, 9, 1, 13, 6, 18 + thrust, 4 + s * 2 + sin(l * 0.52));
    line(a, 1.23, 9, 1, 13, 6, 18 + thrust, 4 + s * 2 + sin(l * 0.52));
    if (mantis) oval(17 + thrust, 3 + s * 2, 3.6, 2, a, -0.65, 0.88);
  }
  if (lobster)
    for (let i = 0; i < 5; i++)
      p.poly(a, [i * 2, -5, i * 2 - 2, -10 + cos(i), i * 2 + 2, -6], 0.45);
  if (!mantis && !lobster) line(h, 1.8, -14, -1, -6, -6, 5, -7, 14, -4);
}
export function crab(p: Pen) {
  const { id, d, b, a, h, t, l, w, oval, dot, eye, poly, line, grad } = p;
  const hermit = id === 41,
    blue = id === 40;
  if (hermit) spiral(p, -4, -5, 12);
  const off = hermit ? 5 : 0;
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const u = w * 1.2 + i * 2.5 + s,
        foot = s * (22 - i * 3.7) + 2 * sin(u),
        y = 13 - 3 * max(0, cos(u));
      const pts = [
        off + 5 * s,
        3,
        off + s * (16 - i * 2),
        1 + i * 1.4,
        off + foot,
        y,
      ];
      line(ink, 2.55, ...pts);
      line(i % 2 ? a : b, 1.48, ...pts);
      dot(pts[2], pts[3], 1, h);
      if (blue && !i) oval(foot, y - 2, 3.8, 1.7, b, s * sin(w), 0.72);
    }
  }
  const W = hermit ? 7 : blue ? 15 : 11;
  poly(
    grad(-8, 9),
    [
      off - W,
      0,
      off - W * 0.67,
      -6,
      off + W * 0.67,
      -6,
      off + W,
      0,
      off + W * 0.54,
      8,
      off - W * 0.54,
      8,
    ],
    1,
  );
  for (let i = -3; i <= 3; i++)
    dot(off + i * W * 0.23, 1.5 * cos(i * 3), 1.14, i % 2 ? h : a);
  for (const s of [-1, 1]) {
    const big = s === -1 && id === 39;
    const x = off + s * (big ? 17 : hermit ? 10 : 18),
      y = big ? -9 + 5 * sin(t * 2) : -2 + 2 * sin(w * 0.6 + s);
    line(d, 4, off + s * 5, 4, x, 5, x, y);
    line(b, 2, off + s * 5, 4, x, 5, x, y);
    const r = big ? 7 : 4;
    oval(x, y, r, r * 0.85, grad(y - r, y + r, big ? a : b), s * 0.4, 0.9);
    line(
      big ? a : b,
      2.6,
      x + s * r * 0.6,
      y,
      x + s * r * 0.68,
      y - r,
      x,
      y - r * 1.4,
    );
    line(
      h,
      1.75,
      x - s * r * 0.4,
      y,
      x - s * r * 0.5,
      y - r * (1 + 0.3 * sin(l * 0.5)),
    );
    const ex = off + s * 4,
      ey = -7.4 + (hermit ? sin(w) * 2 : 0);
    line(b, 2.8, ex, -3, ex, ey);
    eye(ex, ey, 1.8);
  }
  line(d, 0.85, off - 2, 4, off, 5, off + 2, 4);
}
export function shell(p: Pen) {
  const { id, d, b, a, h, l, w, t, poly, dot, oval, line, grad } = p;
  const clam = id === 43,
    pearl = id === 44;
  const lift =
    (clam ? 3 + sin(w) : pearl ? 5 + 3 * sin(w) : 3 + 3 * sin(w + 0.45)) -
    p.f.chomp * 3;
  const R = clam ? 19 : 15;
  const rim = (x: number) =>
    Math.sqrt(max(0, 1 - x * x)) * (clam ? 1 + cos(5 * PI * x) * 0.22 : 1);
  oval(0, 7, R, 6, grad(1, 14), 0, 1);
  const fan = [-7, 9, -R, 3];
  for (let j = -24; j <= 24; j++) {
    const u = j / 24;
    fan.push(u * R, 3 - (9 + lift) * rim(u) + 0.5 * cos(j * 1.57));
  }
  fan.push(R, 3, 7, 9);
  poly(grad(-16, 9, pearl ? d : b, h, d), fan);
  for (let j = -10; j <= 10; j++) {
    const x = j * 0.095;
    line(j % 2 ? d : h, 0.84, x * 4, 8, x * R, 3 - (8 + lift) * rim(x));
  }
  if (pearl) {
    oval(0, 1, 13, 7, grad(-7, 9, h, shine, a), 0, 0.75);
    const r = 5 + sin(t) * 0.35;
    dot(0, 1, r + 0.6, d);
    dot(0, 1, r, grad(-4, 6, h, shine, b));
    dot(-2, -1, 1.45, shine);
    dot(1, -2.5, 0.65, shine);
    line(h, 0.76, 1, 4, 3, 3, 4, 1);
  }
  if (clam)
    for (let i = -2; i <= 2; i++) {
      const x = i * 6;
      oval(x, -1 + cos(i * l * 0.05), 4, 3.6 + lift * 0.55, b, i * 0.21, 0.72);
      for (let j = -1; j <= 1; j++)
        dot(x + 1.7 * j, -3 + sin(t + i + j), 0.9, j ? a : h);
    }
  const lip: number[] = [];
  for (let i = -16; i <= 16; i++) {
    const x = i / 16,
      y = 3 + (lift - 2) * rim(x);
    lip.push(x * R, y);
  }
  poly(grad(1, 14, clam ? h : b, h, d), [...lip, 9, 12, 0, 14, -9, 12]);
  line(h, 1.3, ...lip);
  for (let i = -6; i <= 6; i++)
    line(
      a,
      1,
      i * 1.15,
      12 - abs(i) * 0.3,
      i * 2.23,
      5 + rim(i / 7) * (lift - 2),
    );
}
export function star(p: Pen) {
  const { b, a, h, w, d, poly, grad, line, dot } = p;
  for (let i = 0; i < 5; i++) {
    const u = i * PI * 0.4 - PI * 0.5 + sin(w * 0.28) * 0.14,
      x = cos(u),
      y = sin(u) * 0.72;
    const bend = sin(w - i * 2) * 2;
    const ex = x * 20 - y * bend,
      ey = y * 20 + x * bend;
    poly(grad(-14, 15), [
      -y * 7,
      x * 6,
      x * 12 - y * 3,
      y * 12 + x * 3,
      ex,
      ey,
      x * 12 + y * 3,
      y * 12 - x * 3,
      y * 7,
      -x * 6,
    ]);
    line(a, 2, 0, 0, ex * 0.86, ey * 0.86);
    for (let j = 2; j <= 5; j++) dot((ex * j) / 6, (ey * j) / 6, 1, h);
  }
  dot(0, 0, 5, b);
  dot(0, 0, 2.9, a);
  dot(0, 0, 1, d);
}
export function slug(p: Pen) {
  const { id, d, b, a, h, t, w, line, dot, oval, eye, grad, fin } = p;
  if (id === 46) {
    for (let j = 0; j < 3; j++)
      for (const s of [-1, 1])
        for (let i = 0; i < 6; i++) {
          const x = 9 - j * 8,
            u = i * 2.6 - 8 + sin(w - i * 0.3 + j) * 2,
            v = s * (16 - j * 3 - i * 0.85);
          fin(x, 0, u, v, 1.2, i % 2 ? b : a);
          dot(x + u, 0.93 * v, 1, d);
        }
    for (let j = 0; j <= 30; j++)
      dot(14 - j, 2 * sin(w - j * 0.2), 4 - j * 0.12, j % 2 ? h : b);
    eye(12, -1, 1.3);
  } else {
    for (let i = 0; i < 8; i++)
      oval(-10, 0, 1.6, 7, h, i * 0.5 + sin(w) * 0.25, 0.62);
    oval(0, 3, 16, 8, grad(-6, 12, b, h, d), 0, 0.92);
    for (let j = 0; j < 17; j++)
      dot(11 * sin(7 * j), 2 + 4 * cos(j * 4), 0.62, a);
    for (let i = -6; i <= 6; i++)
      oval(i * 2, 9 + sin(w - i * 0.87), 2.25, 1.5, h);
    for (const s of [-1, 1]) {
      const x = 9 + 4 * s;
      line(h, 3, x, 0, x + s * 2, -10);
      oval(x + s * 2, -10, 2.4, 5, a, s * 0.32 + sin(t + s) * 0.22, 0.6);
      dot(x, -10, 0.8, h);
    }
    eye(12, 1, 1.2);
  }
}
