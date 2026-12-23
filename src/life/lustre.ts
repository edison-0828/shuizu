import type { Fish } from "../shoal";
import { baseId, morphOf } from "../catalog";
import { bottomDweller } from "./registry";
import { halo, type C } from "../fishing/pixels";
const { sin, cos, abs } = Math;
const colors = [
  "#ff648f",
  "#ffbc58",
  "#fbff97",
  "#42ffd0",
  "#52cdff",
  "#8971ff",
  "#ee74ff",
];
const metals = ["#ffbc47", "#62deff", "#ff9269", "#7df3ce"];
function buffer() {
  const a = document.createElement("canvas");
  a.width = 192;
  a.height = 160;
  return a.getContext("2d")!;
}
let mask: C, tint: C;
function star(c: C, x: number, y: number, r: number, col: string) {
  if (r < 0.38) return;
  halo(c, x, y, r * 2.7, col + "74");
  c.fillStyle = col;
  c.fillRect(x - 0.38, y - r, 0.76, 2 * r);
  c.fillRect(x - r * 0.78, y - 0.38, r * 1.56, 0.76);
  c.fillStyle = "#ffffed";
  c.fillRect(x - 0.57, y - 0.57, 1.14, 1.14);
}
// Keep the artist's luminance and the original alpha, including translucent fins.
function film(c: C, t: number, id: number, prism: boolean, bank: number) {
  const h = t * 0.86 + id * 0.48,
    dx = sin(h) * 7;
  tint ??= buffer();
  tint.save();
  tint.translate(96, 80);
  tint.scale(2, 2);
  const dy = 9 + 5 * sin(h * 0.83);
  const field = prism
    ? tint.createLinearGradient(-75 + dx, -27 - dy, 75 + dx, 2 * dy + 9)
    : tint.createLinearGradient(-25 + dx, -9, 25 + dx, dy);
  if (prism) {
    const phase = (t * 0.23) % 1;
    for (let i = -21; i <= 21; i++) {
      const u = (1 + i / 7 + phase) / 3;
      if (u >= 0 && u <= 1) field.addColorStop(u, colors[(i + 21) % 7]);
    }
  } else {
    const metal = metals[id % 4];
    ["#563998", metal, "#fff6c5", metal, "#8562bf", "#feebaf", metal].forEach(
      (col, j) => field.addColorStop(j / 6, col),
    );
  }
  tint.fillStyle = field;
  tint.fillRect(-48, -40, 96, 80);
  tint.globalCompositeOperation = "luminosity";
  tint.drawImage(c.canvas, -48, -40, 96, 80);
  tint.restore();
  c.globalCompositeOperation = "source-atop";
  c.globalAlpha = prism ? 0.91 : 0.82;
  c.drawImage(tint.canvas, -48, -40, 96, 80);
  c.globalAlpha = 1;
  const pos = sin(h * 1.48) * 29 + bank * 4;
  const gleam = c.createLinearGradient(pos - 9, -4, pos + 9, 4);
  const stops: [number, string][] = [
    [0, "#ffe3a300"],
    [0.27, "#fff4c42e"],
    [0.42, "#fff4c483"],
    [0.48, "#ffffefce"],
    [0.53, "#fffff580"],
    [0.66, "#a4faff00"],
    [0.76, "#b6fcff7e"],
    [0.82, "#adfaff00"],
    [1, "#ffffff00"],
  ];
  for (const [u, col] of stops) gleam.addColorStop(u, col);
  c.fillStyle = gleam;
  c.globalAlpha = prism ? 0.56 : 0.86;
  c.fillRect(-48, -40, 96, 80);
  // Subpixel waves get quantised to the same half-unit grid as the silhouette.
  for (let j = 0; j < (prism ? 3 : 1); j++) {
    c.fillStyle = prism ? ["#95ffff", "#fff8e2", "#ffb9f5"][j] : "#fff4c0";
    for (let x = -29; x < 29; x++) {
      c.globalAlpha = 0.14 + 0.28 * (0.5 + 0.5 * cos(x * 0.32 - h * 4 + j));
      const y =
        -5 + j * 5 + sin(x * 0.19 - h * 2 + j * 0.75) * 2 + bank * x * 0.08;
      c.fillRect(x, y, 1, 0.78);
    }
  }
  c.globalAlpha = 1;
}
export function lustre(
  c: C,
  f: Fish,
  x: number,
  y: number,
  scale: number,
  paint: (c: C, f: Fish, x: number, y: number, scale: number) => void,
) {
  const k = f.k,
    id = baseId(k),
    prism = morphOf(k) === 3,
    t = f.clock,
    s = f.size * scale;
  if (s <= 0) return;
  mask ??= buffer();
  mask.clearRect(0, 0, 192, 160);
  mask.save();
  mask.setTransform(2, 0, 0, 2, 96, 80);
  const size = f.size;
  try {
    f.k = id;
    f.size = 1;
    paint(mask, f, 0, 0, 1);
  } finally {
    f.k = k;
    f.size = size;
  }
  film(mask, t, id, prism, f.turn);
  mask.restore();
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.imageSmoothingEnabled = false;
  if (s > 1) halo(c, 0, 0, 29, prism ? "#87aaff54" : "#ffe69938");
  if (prism && s > 1) {
    const fixed = bottomDweller(id),
      jelly = id >= 33 && id <= 35;
    for (let j = 0; j < 13; j++) {
      const age = (t * 0.68 + j * 0.383) % 1,
        phase = j * 17.41;
      const u =
        fixed || jelly
          ? sin(phase) * 15 + 3 * sin(age * 4)
          : -(13 + age * 23) * f.trunk;
      const v = fixed
        ? -age * 19
        : jelly
          ? 7 + age * 15
          : sin(phase) * 4 + 3 * sin(age * 5 - f.beat * 0.52) - age * 4;
      const r = sin(age * Math.PI);
      c.fillStyle = colors[j % 7] + "bf";
      c.fillRect(u, v, r * 1.3, r * 1.3);
      if (j % 4 === 0) star(c, u, v, r * 1.6, colors[j % 7]);
    }
  }
  c.drawImage(mask.canvas, -48, -40, 96, 80);
  for (let j = 0; j < (s > 1 ? 7 : 2); j++) {
    const a = t * (1.9 + j * 0.09) + j * 13.71 + id;
    const r = Math.max(0, sin(a)) ** 5;
    const u = sin(j * 3.84 + id) * (10 + 9 * abs(f.trunk));
    star(
      c,
      u,
      cos(j * 4.53 + id) * 10 - 2 * r,
      r * (j % 2 ? 2.7 : 1.85),
      prism ? colors[j % 7] : "#ffed9b",
    );
  }
  c.restore();
}
