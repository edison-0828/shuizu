import { cashier } from "./visitors";
type C = CanvasRenderingContext2D;
const navy = "#081634",
  gold = "#edab42",
  sun = "#fff3aa",
  cream = "#fff2d3";
const { sin, cos, PI } = Math;
function rect(c: C, x: number, y: number, w: number, h: number, col: string) {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
}
function panel(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  n = 2,
) {
  rect(c, x + n, y, w - 2 * n, h, color);
  rect(c, x, y + n, n, h - 2 * n, color);
  rect(c, x + w - n, y + n, n, h - 2 * n, color);
}
function line(c: C, color: string, w: number, ...p: number[]) {
  c.strokeStyle = color;
  c.lineWidth = w;
  c.beginPath();
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.stroke();
}
function poly(c: C, color: string, ...p: number[]) {
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
  c.fill();
}
function label(
  c: C,
  s: string,
  x: number,
  y: number,
  size: number,
  col: string,
) {
  c.font = "bold " + size + 'px "Microsoft YaHei",sans-serif';
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = col;
  c.fillText(s, x, y);
}
function glow(c: C, x: number, y: number, r: number, col: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, col.slice(0, 7) + "00");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
function diamond(c: C, x: number, y: number, r: number, col: string) {
  poly(c, col, x - r, y, x, y - r, x + r, y, x, y + r);
}
function bolt(c: C, x: number, y: number) {
  rect(c, x - 1.5, y - 1.5, 3, 3, "#7e4529");
  rect(c, x - 1.5, y - 1.5, 2.5, 2.5, gold);
  rect(c, x - 1.5, y - 1.5, 1.25, 1.25, sun);
}
function plaque(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
) {
  panel(c, x, y + 2, w, h, navy, 4);
  panel(c, x, y, w, h, navy, 4);
  panel(c, x + 1.5, y + 1.5, w - 3, h - 3, "#aa6029", 3);
  panel(c, x + 1.5, y + 1.5, w - 3, h - 5, gold, 3);
  panel(c, x + 3, y + 3, w - 6, h - 7, fill);
  rect(c, x + 5, y + 1.5, w - 10, 1, sun);
}
export function kiosk(c: C, t: number, selling: number) {
  c.save();
  c.translate(23, 453);
  const b = (x: number, y: number, w: number, h: number, col: string) =>
    rect(c, x, y, w, h, col);
  panel(c, -4, 82, 107, 16, "#09143677", 5);
  panel(c, 0, 7, 97, 86, navy, 4);
  b(3, 14, 91, 75, "#9e482a");
  b(6, 19, 86, 47, "#382037");
  b(9, 24, 79, 35, "#122144");
  for (let x = 12; x < 88; x += 7) b(x, 24, 2, 33, "#293055");
  glow(c, 50, 38, 47, "#ff913d85");
  for (let x of [4, 84]) {
    b(x, 16, 9, 66, "#673038");
    b(x + 1, 17, 5, 56, "#bd5e30");
    b(x + 1, 17, 2, 56, "#ffb957");
    for (let y of [26, 48, 78]) {
      b(x - 1, y, 11, 5, "#702f28");
      b(x - 1, y, 11, 3, gold);
      b(x, y, 7, 1, sun);
    }
  }
  // Shelves, luminous fare board and a till.
  b(15, 26, 14, 21, navy);
  b(16, 27, 12, 18, "#fff4c5");
  b(17, 28, 10, 4, "#ef6748");
  for (let j = 0; j < 3; j++) {
    b(18, 34 + 3 * j, 5, 1.5, "#8c5762");
    b(24, 34 + j * 3, 2, 1.5, "#b75f50");
  }
  b(66, 32, 16, 14, "#43263c");
  b(66, 32, 16, 2, gold);
  for (let i = 0; i < 4; i++) {
    b(
      67 + i * 3.6,
      26 - (i % 2) * 2,
      3,
      6 + (i % 2) * 2,
      i % 2 ? "#94fbdb" : "#f69546",
    );
  }
  c.save();
  c.translate(47 + selling * 2, 64);
  c.scale(0.88, 0.88);
  cashier(c, t);
  c.restore();
  b(1, 57, 95, 34, navy);
  b(4, 58, 89, 30, "#83402e");
  for (let j = 0; j < 11; j++) {
    b(5 + 8 * j, 63, 7, 23, j % 2 ? "#ae5331" : "#ca6c3c");
    b(5 + 8 * j, 63, 1, 22, "#eda050");
  }
  b(1, 54, 95, 9, navy);
  b(2, 54, 93, 6, "#d48542");
  b(3, 54, 91, 3, "#ffe78e");
  b(4, 54, 88, 1, "#fff9c4");
  b(1, 85, 95, 4, "#4c2833");
  b(3, 85, 91, 1.5, gold);
  plaque(c, 17, 61, 63, 23, "#183852");
  label(c, "入  场", 47, 72, 11, cream);
  line(c, gold, 1.5, 69, 69, 72, 72, 69, 75);
  for (let x of [10, 86]) {
    diamond(c, x, 72, 4, "#853730");
    diamond(c, x, 72, 2.6, sun);
  }
  b(64, 45, 15, 9, navy);
  b(66, 46, 11, 4, "#45cec7");
  b(67, 47, 6, 1, sun);
  b(62, 51, 19, 3, "#3f6178");
  for (let i = 0; i < 3; i++) {
    b(15 + i, 52 - i * 2, 14, 2, i % 2 ? "#fa6e49" : cream);
  }
  b(79 + selling * 5, 53 - selling * 3, 11, 3, cream);
  b(84 + selling * 5, 53 - selling * 3, 2, 3, "#ff6b5b");
  // Scalloped canvas, shaded folds and warm marquee bulbs.
  poly(c, navy, -5, 16, 3, 0, 93, 0, 102, 16, 102, 22, -5, 22);
  for (let i = 0; i < 9; i++) {
    const x = -3 + i * 11.5,
      top = 4 + i * 9.9;
    poly(
      c,
      i % 2 ? "#fff1bd" : "#e74839",
      top,
      2,
      top + 10,
      2,
      x + 11.6,
      15,
      x,
      15,
    );
    poly(
      c,
      i % 2 ? "#fffce7" : "#ff8060",
      top + 1,
      3,
      top + 4,
      3,
      x + 5,
      14,
      x + 1,
      14,
    );
    panel(c, x, 14, 11.6, 9, "#42243a");
    panel(c, x + 0.4, 14, 10.7, 7, i % 2 ? "#edba75" : "#ae3036");
    b(x + 0.6, 14, 10.4, 2, i % 2 ? cream : "#ff8b4c");
    if (i % 2 === 0) {
      glow(c, x + 5, 21, 10, "#ffc4508a");
      b(x + 4, 20, 3, 3, sun);
    }
  }
  plaque(c, 10, -15, 77, 25, "#a1352e");
  label(c, "售票处", 48, -2, 13, cream);
  for (let x of [18, 78]) {
    diamond(c, x, -3, 3, gold);
    b(x - 1, -4, 2, 2, sun);
  }
  c.restore();
}
// Maritime compass set into the floor, made from alternating enamel facets.
function compass(c: C, x: number, y: number) {
  c.save();
  c.translate(x, y);
  c.scale(1, 0.83);
  c.fillStyle = "#102c567e";
  c.beginPath();
  c.arc(0, 0, 53, 0, PI * 2);
  c.fill();
  for (let r of [52, 49, 41, 15]) {
    c.beginPath();
    c.arc(0, 0, r, 0, PI * 2);
    c.strokeStyle = r === 49 ? "#77dbc983" : "#ecbd7287";
    c.lineWidth = r === 52 ? 1.6 : 0.85;
    c.stroke();
  }
  c.rotate(-PI / 16);
  for (let i = 0; i < 32; i++) {
    c.rotate(PI / 16);
    rect(c, -0.6, -48, 1.2, i % 4 ? 2 : 5, "#fee09690");
    if (i % 4 === 0) {
      const length = i % 8 ? 27 : 43;
      poly(c, "#123965", -7, -7, 0, -length, 7, -7, 0, 0);
      poly(c, i % 8 ? "#54d6d19e" : "#ffda899e", -6, -7, 0, -length, 0, 0);
      poly(c, "#92d8d979", 0, -length, 6, -7, 0, 0);
    }
  }
  c.rotate(PI / 16);
  diamond(c, 0, 0, 8, "#11365d");
  diamond(c, 0, 0, 5, "#f1c876bd");
  c.restore();
}
export function floor(c: C, t: number) {
  // Thin brass grouting and four-point inlays on the existing blue stone.
  c.save();
  c.beginPath();
  c.rect(26, 199, 352, 396);
  c.clip();
  for (let j = 0; j < 16; j++)
    for (let i = 0; i < 14; i++) {
      const x = 13 + i * 26.1,
        y = 199 + j * 30.4;
      if (i % 2 === 1 && j % 2 === 1) {
        diamond(c, x, y, 3.9, "#102d56");
        diamond(c, x, y, 2.45, "#71bdca9c");
        diamond(c, x, y, 1.3, "#ffd886c4");
      }
      rect(c, x + 1, y + 1, 23, 1, "#92cfff28");
    }
  compass(c, 202, 363);
  // Reflections drift over the tiles, below the actors and cabinets.
  c.globalCompositeOperation = "screen";
  for (let i = 0; i < 14; i++) {
    const x = 34 + i * 26,
      y = 200 + 11 * sin(t * 0.75 + i);
    const a = 0.5 + 0.5 * sin(i * 2 + t * 0.86);
    const fade = c.createLinearGradient(x, y, x, y + 165);
    fade.addColorStop(0, "#52faff33");
    fade.addColorStop(1, "#1178af00");
    c.globalAlpha = 0.18 + 0.61 * a;
    c.fillStyle = fade;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + 11, y);
    c.lineTo(x + 61 + 13 * a, y + 174);
    c.lineTo(x + 20, y + 174);
    c.fill();
  }
  c.restore();
  for (const x of [22, 383])
    for (const y of [204, 357, 520]) glow(c, x, y, 46, "#ffad3b29");
  for (let i = 0; i < 13; i++) {
    const x = 34 + i * 28;
    const w = 7 + 5 * sin(i * 3 + t * 0.85);
    for (let j = 0; j < 3; j++)
      rect(
        c,
        x + 4 * sin(t + i + j),
        202 + j * 4,
        w + j * 3,
        1.35,
        "#5cffff33",
      );
  }
  for (let i = 0; i < 2; i++) {
    const x = i ? 306 : 141;
    panel(c, x - 18, 484, 36, 148, "#091e4299", 5);
    panel(c, x - 16, 486, 32, 144, i ? "#1986a26e" : "#9e38496b", 5);
    for (const d of [-1, 1]) {
      rect(c, x + d * 14, 491, 1, 130, i ? "#75ead7aa" : "#ffd288bb");
      for (let j = 0; j < 5; j++)
        diamond(c, x + d * 14, 493 + j * 29, 2.1, i ? "#99f5ee" : "#ffca6b");
    }
    for (let j = 0; j < 4; j++) {
      const y = 502 + j * 27;
      line(
        c,
        i ? "#9afaf4be" : "#ffe699bf",
        2,
        x - 5,
        y,
        x,
        y + (i ? 4 : -4),
        x + 5,
        y,
      );
    }
  }
  plaque(c, 329, 546, 50, 24, "#124b59");
  label(c, "出口", 354, 557.5, 11, cream);
}
export function frame(c: C, l: number, i: number, t: number, draw: () => void) {
  const b = (x: number, y: number, w: number, h: number, col: string) =>
    rect(c, x, y, w, h, col);
  const trim = ["", "#8ec8d7", "#f9bd55", "#dfafff"][l],
    lit = ["#62faff", "#c7b1ff", "#70ffbf"][i % 3];
  glow(c, 0, -16, 77, lit + "42");
  panel(c, -48, -5, 100, 15, "#04153585", 5);
  for (let d of [-1, 1]) {
    panel(c, d * 34 - 9, -5, 18, 11, navy);
    b(d * 34 - 7, 0, 14, 3, "#548095");
    b(d * 34 - 6, 1, 11, 1, trim);
  }
  panel(c, -49, -88, 98, 90, navy, 6);
  panel(c, -46, -85, 92, 83, "#264468", 4);
  b(-45, -81, 90, 64, trim);
  b(-42, -80, 84, 66, navy);
  draw();
  // Glints are composited over the water.
  b(-40, -78, 80, 1.5, "#f3ffffbb");
  b(-40, -76, 1.6, 58, "#f1ffff9e");
  b(37, -77, 2, 58, "#7ae8ff94");
  poly(c, "#c5f9ff31", -37, -75, -25, -75, -38, -46, -38, -66);
  poly(c, "#ffffff23", -21, -76, -17, -76, -36, -35, -38, -39);
  b(-40, -20, 80, 4, "#083c647c");
  b(-39, -17, 78, 1, lit);
  for (let d of [-1, 1]) {
    const x = d * 44;
    b(x - 2, -77, 4, 59, "#183557");
    b(x - 1.5, -75, 2, 54, trim);
    for (const y of [-78, -23]) {
      b(x - 3, y, 6, 6, navy);
      b(x - 2.5, y + 1, 5, 4, gold);
      bolt(c, x, y + 3);
    }
  }
  panel(c, -50, -90, 100, 12, navy, 4);
  panel(c, -48, -88, 96, 8, "#336083");
  b(-44, -88, 88, 1.5, trim);
  b(-38, -85, 76, 3, navy);
  b(-36, -84, 72, 1.5, lit);
  for (let j = 0; j < 3; j++) {
    b(-32 + 29 * j, -79, 6, 1, sun);
    glow(c, -29 + 29 * j, -78, 10, lit + "6a");
  }
  panel(c, -49, -17, 98, 18, navy, 3);
  panel(c, -47, -15, 94, 13, "#244569");
  b(-45, -15, 90, 1.5, trim);
  b(-43, -4, 86, 1, "#578da9");
  for (let d of [-1, 1]) {
    const x = d * 29;
    for (let j = -3; j <= 3; j++) {
      b(x + j * 3, -12, 2, 6, "#0b213f");
      b(x + j * 3, -6, 2, 0.8, trim);
    }
    bolt(c, d * 43, -9);
  }
  c.save();
  c.translate(-25, 0);
  panel(c, -17, -16, 34, 15, "#b77932", 3);
  panel(c, -16, -15, 32, 13, navy, 3);
  label(c, "★".repeat(l), 0, -8, 9.4, "#ffda63");
  c.restore();
  for (let d of [-1, 1]) {
    diamond(c, d * 4, -9, 2.5, trim);
    diamond(c, d * 4, -9, 1, sun);
  }
  for (let j = 0; j < 4; j++)
    b(-39 + j * 19 + sin(t + j) * 3, 6 + (j % 2) * 2, 14, 1.2, lit + "51");
}

export function mainWindow(c: C) {
  for (const d of [-1, 1]) {
    c.save();
    c.translate(d < 0 ? 24 : 381, 0);
    c.scale(-d, 1);
    rect(c, -1, 65, 2, 121, "#edb34b");
    rect(c, 2, 67, 1.5, 118, "#8ff3ff96");
    for (const y of [71, 180]) {
      panel(c, -3, y - 4, 7, 8, navy);
      bolt(c, 0.5, y);
    }
    poly(c, "#d3ffff24", 4, 62, 13, 50, 28, 50, 4, 108);
    c.restore();
  }
  rect(c, 26, 187, 353, 1.5, "#ffc961");
  rect(c, 30, 185, 345, 1, "#68dcf3cc");
}
