import { baseId, total } from "./catalog";
import { ink, rare, species } from "./fishSkin";
// Leading to trailing edges, distances measured from the centreline.
const sails = [
  [
    [10, 5, 6, 11, 3, 12, -1, 11, -3, 10, -6, 12, -9, 12, -12, 10, -13, 5],
    [4, 7, -5, 11, -9, 10, -12, 7, -12, 3],
  ],
  [
    [11, 6, 7, 10, 2, 12, -5, 13, -10, 12, -13, 8, -14, 4],
    [9, 5, 4, 10, -4, 12, -10, 11, -13, 8, -13, 3],
  ],
  [
    [9, 6, 4, 13, 0, 16, -5, 18, -9, 17, -12, 14, -13, 9, -13, 4],
    [7, 6, 0, 13, -6, 15, -11, 13, -13, 8, -13, 4],
  ],
  [
    [10, 4, 5, 8, -1, 9, -6, 10, -12, 10, -10, 7, -13, 4],
    [4, 4, -3, 9, -11, 10, -10, 6, -12, 3],
  ],
  [
    [-3, 3, -7, 7, -10, 9, -14, 9, -12, 6, -13, 2],
    [-5, 2, -10, 6, -14, 7, -12, 4, -12, 1],
  ],
  [
    [9, 4, 6, 9, 4, 10, 2, 14, 1, 16, 0, 11, -3, 9, -8, 10, -12, 9, -12, 4],
    [4, 4, -2, 9, -9, 12, -12, 13, -10, 8, -12, 3],
  ],
  [
    [9, 5, 3, 12, -2, 16, -6, 18, -10, 16, -13, 11, -14, 4],
    [6, 6, 0, 14, -6, 16, -10, 14, -12, 10, -12, 4],
  ],
  [
    [-5, 5, -8, 11, -11, 13, -14, 12, -12, 8, -11, 3],
    [-6, 4, -9, 8, -12, 9, -11, 3],
  ],
  [
    [12, 3, 11, 10, 7, 11, 4, 14, 0, 13, -5, 15, -11, 13, -14, 10, -13, 4],
    [7, 4, 1, 11, -6, 15, -11, 16, -14, 12, -12, 4],
  ],
  [
    [11, 4, 8, 9, 4, 12, -3, 13, -9, 13, -13, 12, -12, 7, -14, 3],
    [6, 4, 0, 10, -7, 11, -13, 10, -12, 3],
  ],
  [
    [-4, 2, -7, 6, -11, 7, -14, 7, -11, 2],
    [-4, 2, -10, 7, -14, 7, -12, 3],
  ],
  [
    [11, 4, 8, 11, 4, 14, -2, 15, -7, 15, -11, 14, -13, 11, -14, 6, -13, 3],
    [8, 5, 3, 12, -3, 14, -8, 14, -12, 12, -13, 7, -13, 3],
  ],
];
const cache = new Map<number, HTMLCanvasElement>();
export function crest(k: number) {
  const old = cache.get(k);
  if (old) return old;
  const id = baseId(k),
    alt = k >= total;
  const [dark, base, light, fin] = alt ? rare[id] : species[id];
  const rim = [0, 1, 2, 6, 9, 11].includes(id);
  const dye = [0, 1, 2, 9].includes(id) ? base : fin;
  const accent =
    id === 11 || id === 9 || id === 1
      ? alt
        ? "#ffbdf6"
        : "#57efff"
      : id === 0
        ? "#ffedcf"
        : light;
  const sheet = document.createElement("canvas");
  sheet.width = 102;
  sheet.height = 126;
  const c = sheet.getContext("2d")!;
  c.translate(51, 63);
  c.scale(3, 3);
  function vane(p: number[], sign: number) {
    c.save();
    c.scale(1, sign);
    const path = new Path2D();
    path.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) path.lineTo(p[i], p[i + 1]);
    // Extend the root under the moving flank, including the thin tail stock.
    path.lineTo(p[p.length - 2] + 1.55, 0.55);
    path.lineTo(p[0] - 0.45, 0.55);
    path.closePath();
    const peak = Math.max(...p.filter((_, i) => i % 2));
    const g = c.createLinearGradient(-2, peak * 0.38, -2, peak);
    g.addColorStop(0, ink);
    g.addColorStop(0.38, dark);
    g.addColorStop(0.81, dye);
    g.addColorStop(1, accent);
    c.fillStyle = g;
    c.fill(path);
    c.lineJoin = "round";
    c.strokeStyle = ink;
    c.lineWidth = 1.34;
    c.stroke(path);
    c.clip(path);
    for (let i = -15; i <= 11; i += 1.62) {
      c.beginPath();
      c.moveTo(i + 6, 2);
      c.quadraticCurveTo(i + 1, peak * 0.8, i, peak + 1);
      c.lineWidth = 0.38;
      c.strokeStyle = light + "b8";
      c.stroke();
      c.translate(0.48, 0);
      c.strokeStyle = ink + "55";
      c.stroke();
      c.translate(-0.48, 0);
    }
    if (id === 11 || id === 9 || id === 8 || id === 2) {
      c.fillStyle = accent;
      for (let j = 0; j < 7; j++)
        c.fillRect(-12 + j * 2, peak - 2.4 - (j - 4) ** 2 * 0.175, 0.74, 0.74);
    }
    if (rim) {
      c.lineWidth = 2.15;
      c.strokeStyle = id === 9 ? fin : ink;
      c.stroke(path);
    }
    c.strokeStyle = accent;
    c.lineWidth = rim ? 0.84 : 1.16;
    c.stroke(path);
    if (sign > 0) {
      c.fillStyle = "#15165142";
      c.fillRect(-17, 0, 34, 20);
    }
    c.restore();
  }
  vane(sails[id][0], -1);
  vane(sails[id][1], 1);
  if (id === 10) vane([6, 3, 2, 8, -2, 10, 0, 7, -2, 3], -1);
  cache.set(k, sheet);
  return sheet;
}
// Gem-like iris with an occluded upper edge, a reflected lower crescent and two glints.
const eyes = new Map<number, HTMLCanvasElement>();
export function iris(k: number) {
  const old = eyes.get(k);
  if (old) return old;
  const id = baseId(k),
    alt = k >= total;
  const hue = alt
    ? "#59ffef"
    : [
        "#ffb02c",
        "#ffce6f",
        "#ffb031",
        "#63e9ff",
        "#9affff",
        "#ffb344",
        "#ffc72b",
        "#47ecff",
        "#ffab38",
        "#ff7750",
        "#ffde79",
        "#57cbff",
      ][id];
  const e = document.createElement("canvas");
  e.width = e.height = 20;
  const c = e.getContext("2d")!;
  for (let j = 0; j < 20; j++)
    for (let i = 0; i < 20; i++) {
      const x = i - 9.5,
        y = j - 9.5,
        r = Math.hypot(x, y);
      if (r > 9.7) continue;
      const pupil = Math.hypot(x - 0.75, y + 0.4);
      let color =
        r > 8.58
          ? ink
          : r > 7.64
            ? y < 0
              ? "#713854"
              : "#fff3ce"
            : y < -3
              ? "#584266"
              : y > 4
                ? "#ffeb99"
                : hue;
      if (pupil < 6.05) color = y > 3 ? "#193970" : "#04122f";
      if (pupil < 6.2 && y > 3.8 && x < 1) color = "#377db1";
      if (Math.hypot(x + 2.25, y + 3.25) < 2.75) color = "#ffffff";
      if (Math.hypot(x - 3.4, y - 2.6) < 1.26) color = "#92faff";
      c.fillStyle = color;
      c.fillRect(i, j, 1, 1);
    }
  eyes.set(k, e);
  return e;
}
