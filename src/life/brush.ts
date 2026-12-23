import type { Fish } from "../shoal";
import { additions } from "./registry";
const { sin, cos, PI } = Math;
const morphs = [
  "065375 61efdd fff4c9 e9ffff",
  "25152e fcbc31 64351c ffffaa",
  "331b77 3181f6 56ffff ffffff",
  "ad4258 ffb279 fffff3 fff1b0",
  "9b265c f469a1 ffd063 fff8de",
  "783979 ff74a8 79e7fd ffeabe",
  "92254e fa674e ffe3af fffff5",
  "8b361e fda733 ffe263 fffacb",
  "723275 ec88ae ffe4ba fffbe7",
  "855565 f6d8b5 a65c6e ffffff",
  "b5395e ff8594 ffe9bf ffffea",
  "004c6e 01c18c f4b443 c4fff1",
  "5669a0 b3daff 89fff8 ffffff",
  "8f1452 ff536c fdbf57 fffcd4",
  "9b2043 ff6261 b1306c ffc8ae",
  "871526 ef472f ffad3b fff296",
  "172563 4b93e7 203667 a3fff5",
  "682eb0 982da8 ffd837 fffda2",
  "342ba4 664bee 81ffda fffade",
  "0c1e40 3e6286 152348 77f6dc",
  "9d4527 df9155 856739 fff3ac",
  "982768 db4e97 ff9e65 ffe0be",
  "81388e ff9fda f95376 fffffd",
  "a7571d ff9731 c2ed58 fffdd5",
  "077083 29e5c5 f1ff92 fffff0",
  "a73832 ff625b 42e3ec ffff75",
  "1c3379 5fa6ff 72ffff eaffff",
  "7e2d61 fc4289 ffc61a fff09b",
  "8b2443 e5416a ff924e ffe691",
  "4a2e82 9b76ff 3a78c6 f7d8ff",
  "92225a f4447e ff89c3 ffe0c6",
  "115275 39fbd7 334dea e4fff4",
  "1b183e 384e71 67d8c6 aedafa",
  "381687 7658ff 46bdff f8f5ff",
  "852734 ff7138 ffcb41 ffffaa",
  "9b496f ffb3cd 812759 fffffe",
].map((s) => s.split(" ").map((v) => "#" + v));
type Paint = string | CanvasGradient;
export const ink = "#081a3a",
  shine = "#fffef0";
export function brush(
  c: CanvasRenderingContext2D,
  f: Fish,
  id: number,
  rare: boolean,
) {
  const [d, b, a, h] = rare ? morphs[id - 12] : additions[id - 12].colors;
  const w = f.beat,
    l = f.finBeat,
    t = f.clock;
  function fill(color: Paint, border: number) {
    c.fillStyle = color;
    c.fill();
    if (border) {
      c.lineWidth = border;
      c.strokeStyle = ink;
      c.stroke();
    }
  }
  function oval(
    x: number,
    y: number,
    rx: number,
    ry: number,
    color: Paint,
    ang = 0,
    border = 0,
  ) {
    c.beginPath();
    c.ellipse(x, y, Math.abs(rx), Math.abs(ry), ang, 0, 2 * PI);
    fill(color, border);
  }
  function path(p: number[]) {
    c.beginPath();
    for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  }
  function poly(color: Paint, p: number[], border = 0.85) {
    path(p);
    c.closePath();
    fill(color, border);
  }
  function line(color: Paint, width: number, ...p: number[]) {
    path(p);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function dot(x: number, y: number, r: number, color: Paint) {
    oval(x, y, r, r, color);
  }
  function grad(y: number, end: number, x = b, top = h, low = d) {
    const g = c.createLinearGradient(0, y, 0, end);
    g.addColorStop(0, top);
    g.addColorStop(0.38, x);
    g.addColorStop(1, low);
    return g;
  }
  function eye(x: number, y: number, r = 2) {
    dot(x, y, r + 0.6, ink);
    dot(x, y, r, h);
    dot(x + 0.16 * r, y, 0.78 * r, ink);
    dot(x - 0.16 * r, y - 0.35 * r, 0.29 * r, shine);
  }
  function fin(
    x: number,
    y: number,
    u: number,
    v: number,
    width: number,
    col = a,
    shear = 0,
  ) {
    const len = Math.hypot(u, v) || 1,
      m = (-v / len) * width,
      n = (u / len) * width;
    poly(
      col + "dc",
      [
        x,
        y,
        x + 0.46 * u + m * 0.6,
        y + 0.46 * v + n * 0.6,
        x + u + m,
        y + v + n,
        x + u * 1.14 + shear,
        y + v * 1.14,
        x + u - m,
        y + v - n,
        x + 0.4 * u - m * 0.6,
        y + 0.4 * v - n * 0.6,
      ],
      0.68,
    );
    for (let i = -2; i <= 2; i++)
      line(
        i === 2 ? h : d + "a0",
        0.48,
        x,
        y,
        x + u + (m * i) / 2,
        y + v + (n * i) / 2,
      );
  }
  return {
    c,
    f,
    id,
    d,
    b,
    a,
    h,
    w,
    l,
    t,
    oval,
    poly,
    line,
    dot,
    grad,
    eye,
    fin,
  };
}
export type Pen = ReturnType<typeof brush>;
