import { baseId, total } from "./catalog";

const { sin, cos, abs } = Math;
// dorsal colour, flank, belly, fin, body height, length
export const species = [
  ["#cc351c", "#ff791b", "#ffcb64", "#ff7224", 10, 1],
  ["#1141b4", "#1765ef", "#42dcff", "#ffdc27", 11, 1.06],
  ["#fb9912", "#ffe32a", "#fff6a0", "#ffb91a", 13, 0.94],
  ["#6b2bc9", "#aa44ec", "#ffabf4", "#ffac20", 7.6, 1.04],
  ["#0d779c", "#5ce4ef", "#f2ffff", "#41b6e7", 6, 1.21],
  ["#cf2350", "#ff545d", "#ffd481", "#ff994b", 8, 0.96],
  ["#344576", "#fff8d9", "#fae3ad", "#ffcf39", 13, 0.91],
  ["#996237", "#f4c26c", "#fff7c7", "#f59038", 12, 0.81],
  ["#841934", "#e96540", "#ffb95f", "#ff6034", 11, 1.06],
  ["#0a8098", "#18c7a4", "#96f2ca", "#7870ee", 10, 1.13],
  ["#304e77", "#8dc8e4", "#edfbff", "#3b8cbc", 5, 1.45],
  ["#b01844", "#fa5032", "#ffaf38", "#294894", 12, 0.94],
] as const;
export const rare = [
  ["#3870be", "#9ce1ff", "#ffffff", "#ff9140"],
  ["#5940da", "#09dec4", "#ffbcfb", "#ff70ce"],
  ["#7978aa", "#fff5e6", "#aaddff", "#98f9ff"],
  ["#c12e83", "#ff9329", "#ffec87", "#c44580"],
  ["#342176", "#835cff", "#e9f2ff", "#34deed"],
  ["#c6488e", "#ff97be", "#fff1f9", "#ffe093"],
  ["#a54808", "#ffc637", "#fff1c1", "#ff7622"],
  ["#b95102", "#ff9731", "#ffdc7a", "#ffe542"],
  ["#3d50af", "#75d5ff", "#ddf8ff", "#b992ff"],
  ["#07587b", "#0ba88d", "#f4eb77", "#e3fa58"],
  ["#412a93", "#4675dd", "#6cf9ee", "#ab64fc"],
  ["#6531b5", "#148bdc", "#96fff1", "#ed70e4"],
];
export const ink = "#0c173a";

// Three texels per unit. The knots describe the silhouette from peduncle to lips.
const knots = [-14, -11, -7, -2, 3, 7, 11, 14, 16, 18];
const outlines = [
  [0.23, 0.39, 0.7, 0.93, 1, 0.96, 0.82, 0.6, 0.41, 0.15],
  [0.16, 0.36, 0.73, 0.94, 1, 0.96, 0.78, 0.56, 0.31, 0.1],
  [0.21, 0.53, 0.82, 1, 0.97, 0.8, 0.53, 0.26, 0.14, 0.09],
  [0.29, 0.47, 0.72, 0.91, 1, 0.99, 0.8, 0.6, 0.4, 0.1],
  [0.23, 0.38, 0.53, 0.75, 0.93, 1, 0.94, 0.67, 0.46, 0.14],
  [0.21, 0.37, 0.66, 0.95, 1, 0.9, 0.72, 0.53, 0.28, 0.09],
  [0.17, 0.47, 0.74, 1, 0.96, 0.77, 0.51, 0.29, 0.16, 0.08],
  [0.14, 0.28, 0.68, 0.94, 1, 0.97, 0.83, 0.61, 0.41, 0.19],
  [0.22, 0.5, 0.73, 0.91, 1, 0.9, 0.69, 0.58, 0.36, 0.15],
  [0.24, 0.43, 0.7, 0.91, 1, 0.98, 0.88, 0.68, 0.41, 0.12],
  [0.24, 0.48, 0.7, 0.87, 1, 0.93, 0.71, 0.41, 0.28, 0.13],
  [0.19, 0.51, 0.82, 0.96, 1, 0.94, 0.77, 0.55, 0.33, 0.1],
];
// Integer colour arithmetic keeps procedural texture generation off the frame loop.
function rgb(hex: string) {
  return parseInt(hex.slice(1), 16);
}
function mix(a: number, b: number, t: number) {
  const u = 1 - t;
  return (
    ((u * (a >> 16) + t * (b >> 16)) << 16) |
    ((u * ((a >> 8) & 255) + t * ((b >> 8) & 255)) << 8) |
    ((u * (a & 255) + t * (b & 255)) | 0)
  );
}
export const density = 3;
const skins = new Map<number, HTMLCanvasElement>();
export function skin(k: number, front = false) {
  const key = front ? ~k : k;
  const cached = skins.get(key);
  if (cached) return cached;
  const id = baseId(k),
    alt = k >= total,
    h = species[id][4];
  const [dark, base, light, fin] = (alt ? rare[id] : species[id])
    .slice(0, 4)
    .map((v) => rgb(String(v)));
  const sheet = document.createElement("canvas");
  const W = (sheet.width = 36 * density),
    H = (sheet.height = 30 * density);
  const c = sheet.getContext("2d")!;
  const image = c.createImageData(W, H),
    pixels = image.data;
  const pearl = alt ? 0xfffdf1 : 0xfff9e6,
    shadow = alt ? 0x261947 : 0x0c193c;
  const line = mix(shadow, dark, 0.42),
    rows = outlines[id];
  const frost = alt ? 0xfff3c7 : 0xc2faff;
  function pigment(x: number, y: number, q: number) {
    let col =
      q < -0.72
        ? dark
        : q < -0.39
          ? mix(dark, base, 0.56)
          : q < -0.19
            ? mix(dark, base, 0.83)
            : q > 0.54
              ? light
              : q > 0.35
                ? mix(base, light, 0.66)
                : q > 0.17
                  ? mix(base, light, 0.28)
                  : base;
    if (front) {
      const width = abs(x - 2);
      if (id === 0 && width > 10) return pearl;
      if (id === 6 && width < 3) return shadow;
      if (id === 7 && q < -0.48 && abs(width - 5) < 1.6) return line;
      if (id === 8 && abs(width - 3 + y * 0.24) < 1.1) return pearl;
      if (id === 2 && width > 9) return shadow;
      return col;
    }
    const u = x + 0.024 * y * y;
    switch (id) {
      case 0: {
        const d = Math.min(
          abs(x + 11 - 0.1 * y) - 1.1,
          abs(u + 1) - 1.55 - Math.max(0, 1 - abs(y) / 3) * 1.6,
          abs(x - 7.1 - 0.13 * y - 0.018 * y * y) - 1.35,
        );
        if (d < 1.04)
          return d < 0
            ? q > 0.38
              ? 0xbdddf5
              : pearl
            : alt
              ? 0x315185
              : shadow;
        if (alt && x < 6 && abs(q) < 0.2) return 0xeffeff;
        if (alt && x > 9) return q > 0.48 ? light : fin;
        break;
      }
      case 1:
        if (alt && abs(y - 3.1 + sin(x * 0.38) * 1.6) < 0.51) return 0xfff5b2;
        if (x < -9 && abs(y) < (-x - 8) * 0.68) return fin;
        if (
          (x + 2) ** 2 / 32 + (y + 2.6) ** 2 / 4.4 > 1 &&
          ((y + 3 + 0.02 * (x - 1) ** 2) ** 2 / 21 + (x - 2) ** 2 / 109 < 1 ||
            (x < 1 && abs(y + 1 + 0.18 * x) < 1.6))
        )
          return shadow;
        if (alt && abs(y - 3 + cos(x * 0.46) * 1.4) < 0.8) return light;
        break;
      case 2: {
        let r = Math.hypot(x + 6, y + 5);
        if (r < 3.65)
          return r < 2.36 ? shadow : r < 2.98 ? pearl : alt ? fin : 0xf88810;
        if (abs(x - 11.4 - y * 0.27) < 2.6)
          return abs(x - 11.4 - y * 0.27) < 1.65 ? shadow : pearl;
        if (x < 7 && abs(((x + 0.55 * abs(y - 1) + 24) % 3.6) - 1.8) < 0.48)
          return alt ? dark : 0xf49a1a;
        break;
      }
      case 3:
        if (abs(y + 1.5 + 0.024 * x * x) < 0.35 && x > 0)
          return alt ? 0xffe295 : 0x75eaff;
        if (x < -3 + 1.3 * sin(y * 0.6) + 0.23 * y)
          return q < -0.4
            ? mix(fin, dark, 0.33)
            : q > 0.4
              ? mix(fin, pearl, 0.43)
              : fin;
        if (abs(y + 2.7 + 0.02 * (x - 6) ** 2) < 0.78 && x > 2) return shadow;
        if (alt && q < -0.24 && x < 10) return 0xe93f7c;
        break;
      case 4:
        if (y > 1 && y < 2 && x < 10) return alt ? 0xa2abff : 0x9affff;
        if (abs(y + 0.4 + 0.009 * x * x) < 0.65) return pearl;
        if (y < 0 && y > -2.1 - 0.009 * x * x) return shadow;
        if (alt && y < 0 && cos(x * 2.1 + y * 1.2) > 0.85) return light;
        break;
      case 5:
        if (x < 6 && abs(y + 0.026 * x * x) < 0.38 && cos(2 * x) > 0.06)
          return 0xfff4b0;
        if (abs(y - 2 + 0.53 * (x - 6)) < 0.8 && x > 2)
          return alt ? 0xea549b : 0xbb2867;
        if (x < 7 && abs(y + 2 + 0.022 * x * x) < 0.72)
          return alt ? pearl : 0xffbb4a;
        if (alt && q < -0.52) return 0xea669a;
        break;
      case 6:
        col = alt ? col : pearl;
        if (abs(x + 6 - 0.34 * y) < 2.17 && alt) return 0xbd5227;
        if (abs(x - 8 - 0.32 * y) < 1.72 && alt) return 0xb8511a;
        if (!alt && x < -6 && q < -0.58) return fin;
        if (abs(x + 6 - 0.34 * y) < 3.2 || abs(x - 8 - 0.32 * y) < 2.7)
          return alt ? 0x84312d : shadow;
        if (x < -7 && y > 1) return fin;
        if (alt && abs(x - 0.32 * y) < 1) return pearl;
        break;
      case 7: {
        if (q > 0.08 + 0.09 * cos(x * 0.64)) return light;
        const r = Math.hypot(
          ((x + 24 + (Math.floor((y + 15) / 4) % 2) * 2.6) % 5.2) - 2.6,
          ((y + 15) % 4) - 2,
        );
        if (r < 1.5)
          return r > 1.22
            ? 0xffde80
            : alt
              ? r < 0.84
                ? pearl
                : dark
              : r < 0.85
                ? shadow
                : line;
        break;
      }
      case 8: {
        const s = (x + 24 - y * 0.39 + sin(y * 0.65 + x * 0.3) * 0.62) % 5.2;
        return s < 0.85 || s > 4.7
          ? pearl
          : s > 2.35 && s < 2.81
            ? light
            : s < 1.56 || s > 3.72
              ? dark
              : col;
      }
      case 9: {
        if (x > 15) return y < 0.6 ? pearl : 0x97dbdc;
        if (x > 8 && abs(y - 3 + 0.19 * x) < 0.41) return 0xffc669;
        if (x > 7) {
          if (
            abs(y - 2.2 * sin((x - 7) * 0.7)) < 0.72 ||
            abs(y + 5 - 0.39 * (x - 9)) < 0.6
          )
            return fin;
        } else {
          const dy = ((y + 16) % 4) - 2,
            dx = (x + 28 + (Math.floor((y + 16) / 4) % 2) * 2.1) % 4.2;
          if (abs(dx - 1 - 0.42 * dy * dy) < 0.68) return dark;
          if (abs(dx - 2 - 0.42 * dy * dy) < 0.57)
            return alt ? light : 0x6fffd6;
        }
        break;
      }
      case 10:
        if (x < 10 && abs(y - 0.63) < 0.38) return 0xf4ffff;
        if (x < 9 && abs(y + 0.7 + 0.004 * x * x) < 0.72) return shadow;
        if (y < 0 && x < 8 && (x + 26 - y * 0.45) % 3.3 < 1.22) return line;
        if (x > 10 && abs(y - 0.7) < 0.36) return shadow;
        break;
      case 11:
        if (
          x < 9 &&
          q < 0.47 &&
          abs(((x + 23 - y * 0.16) % 4.75) - 2.37) < 1.05 - 0.74 * q &&
          y < 3 + 2 * sin(x * 1.3)
        )
          return alt ? 0x412379 : shadow;
        if (x < -7 && abs(y) > 3.7 && cos(x * 2.5 + y) > 0.25)
          return alt ? 0xffd7ff : 0x75dcff;
        if (x < -8 && abs(y) > 2) return fin;
        if (abs(x - 1) < 7 && abs(q) < 0.38) return alt ? 0x48f6eb : 0xff9327;
    }
    return col;
  }
  // Light rolls over the shoulder and cools toward the ventral edge.
  function set(i: number, j: number, col: number) {
    const idx = 4 * (j * W + i);
    pixels[idx] = col >> 16;
    pixels[idx + 1] = (col >> 8) & 255;
    pixels[idx + 2] = col & 255;
    pixels[idx + 3] = 255;
  }
  const mask = new Uint8Array(W * H);
  for (let i = 0; i < W; i++) {
    const x = (i + 0.5) / density - 16;
    if (x < -14 || x > 18) continue;
    const n = knots.findIndex((v) => v >= x),
      t = (x - knots[n - 1]) / (knots[n] - knots[n - 1]);
    const lo = rows[n - 1],
      hi = rows[n];
    // Hermite interpolation rounds the forehead while retaining a narrow tail stock.
    const a = (hi - (rows[n - 2] ?? lo)) * 0.5,
      b = ((rows[n + 1] ?? hi) - lo) * 0.5;
    const r =
      h *
      (front
        ? Math.sqrt(1 - ((x - 2) / 16) ** 2)
        : lo +
          (hi - lo) * t * t * (3 - 2 * t) +
          t * (1 - t) * (a * (1 - t) - b * t));
    const axis = front
      ? 0
      : (id === 7 ? 0.25 : id === 10 ? 0.48 : id === 6 || id === 2 ? 1.58 : 1) *
        Math.max(0, (x - 9) / 9);
    for (let j = 0; j < H; j++) {
      const y = (j + 0.5) / density - 15,
        q = (y - axis) / r;
      if (abs(q) > 1) continue;
      let col = pigment(x, y, q);
      const depth = front ? abs(x - 2) / 16 : Math.abs(x - 3) / 19;
      const falloff = q * 0.73 + depth * 0.32;
      if (falloff > 0.35)
        col = mix(
          col,
          0x272056,
          falloff > 0.74 ? 0.4 : falloff > 0.56 ? 0.24 : 0.115,
        );
      if (q > 0.89) col = mix(col, 0x76ceff, 0.39);
      if (q < -0.79) col = mix(col, 0x81dfff, q < -0.92 ? 0.61 : 0.26);
      if (!front && abs(q) < 0.74 && x < 6 && id !== 7 && id !== 9) {
        const v = y + 0.016 * (x - 1) ** 2,
          row = Math.floor((v + 30) / 2);
        const dy = ((v + 30) % 2) - 1,
          dx = (x + 30 + 1.24 * (row % 2)) % 2.48;
        const k = dx - 0.78 * dy * dy;
        const glint = sin(
          row * 7 + Math.floor((x + 30 + 1.24 * (row % 2)) / 2.48) * 4.3,
        );
        if (k > 0.13 && k < 0.49) col = mix(col, line, 0.135);
        else if (k > 0.54 && k < 1.16 && dy < 0.15 && dy > -0.65)
          col = mix(col, frost, glint > 0.78 ? 0.41 : glint > 0 ? 0.19 : 0.085);
      }
      if (!front && x > 5 && x < 12 && abs(y) < h * 0.56) {
        const slit = x - 6.1 - 0.08 * (y + 0.65) ** 2;
        if (abs(slit) < 0.32) col = mix(col, line, 0.6);
        else if (slit > 0.32 && slit < 0.96) col = mix(col, pearl, 0.52);
        if ((x - 10) ** 2 / 5 + (y - 1.6) ** 2 / 1.4 < 1 && id !== 10)
          col = mix(col, alt ? 0xffafdf : 0xff8878, 0.37);
        if (abs(x - 10 + 0.48 * y) < 1.82 && abs(y - 1) < 0.3)
          col = mix(col, pearl, 0.65);
      }
      const sheen = q + 0.64 + 0.003 * (x - 2) ** 2;
      if (abs(sheen) < 0.12 && x > -8 && x < 12 && q < -0.26)
        col = mix(col, frost, abs(sheen) < 0.058 ? 0.37 : 0.14);
      if (q < -0.84 && x > -3 && x < 10) col = mix(col, 0xffffff, 0.39);
      if (
        !front &&
        alt &&
        x < 6 &&
        abs(q) < 0.68 &&
        (i * 17 + j * 37) % 197 === 0
      )
        col = 0xfff8ac;
      set(i, j, col);
      mask[j * W + i] = 1;
    }
  }
  // A dark outside keyline and a coloured inner rim keep fins distinct in a small tank.
  for (let j = 2; j < H - 2; j++)
    for (let i = 2; i < W - 2; i++) {
      const p = j * W + i;
      if (mask[p]) continue;
      if (mask[p + 1] || mask[p - 1] || mask[p + W] || mask[p - W])
        set(i, j, mix(shadow, dark, j < H / 2 ? 0.52 : 0.29));
      else if (
        mask[p + 2] ||
        mask[p - 2] ||
        mask[p + W * 2] ||
        mask[p - W * 2] ||
        mask[p + 1 + W] ||
        mask[p + 1 - W] ||
        mask[p - 1 + W] ||
        mask[p - 1 - W]
      )
        set(i, j, shadow);
    }
  c.putImageData(image, 0, 0);
  skins.set(key, sheet);
  return sheet;
}
