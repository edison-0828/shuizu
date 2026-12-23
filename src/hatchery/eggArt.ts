import { type C, box, halo, line, shape } from "../fishing/pixels";
import { smooth } from "./timeline";
const { cos, sin, PI } = Math;
const tau = 2 * PI;
export function glint(c: C, x: number, y: number, r: number, col: string) {
  if (r < 0.5) return;
  halo(c, x, y, r * 2.3, col + "58");
  box(c, x - r * 0.7, y - 1, 1.4 * r, 2, col);
  box(c, x - 1, y - r, 2, 2 * r, col);
  box(c, x - 2, y - 2, 4, 4, "#fffdea");
}
// Scanline pearl with stepped rings, nacre bands and a translucent inner yolk.
function pearl() {
  const buf = document.createElement("canvas");
  buf.width = 52;
  buf.height = 60;
  const c = buf.getContext("2d")!;
  for (let y = -29; y < 30; y++)
    for (let x = -25; x < 26; x++) {
      const u = x / (24 + y * 0.126),
        v = y / 28,
        r = Math.hypot(u, v);
      if (r > 1) continue;
      const d = Math.hypot(u + 0.21, v + 0.34) + 0.023 * ((x + y) & 1);
      const col =
        r > 0.953
          ? "#102449"
          : r > 0.899
            ? "#fff4b9"
            : r > 0.824
              ? v < -0.24
                ? "#a6fff5"
                : "#43a7ce"
              : r > 0.745
                ? "#235589"
                : r > 0.68
                  ? "#78eada"
                  : d < 0.4
                    ? "#fffbd3"
                    : d < 0.63
                      ? "#ffe17c"
                      : d < 0.83
                        ? "#ffa761"
                        : d < 1
                          ? "#d85b75"
                          : "#724997";
      box(c, x + 26, y + 30, 1, 1, col);
    }
  for (const d of [-1, 1])
    for (let j = 0; j < 5; j++) {
      const x = 26 + d * (12 + j * 2),
        y = 30 + Math.floor(13 * cos(j * 1.9));
      box(c, x, y, 2, 2, "#fff9c7");
    }
  return buf;
}
let sprite: HTMLCanvasElement;
export function egg(c: C, age: number, t: number, until: number, tone: string) {
  const charge = smooth(1 - until / 1.55),
    pulse = 0.5 + 0.5 * sin(t * 4);
  halo(c, 0, 0, 95 + charge * 40, tone + "75");
  c.save();
  c.translate(charge * 4 * sin(t * 42), -charge * 15);
  c.rotate(0.045 * sin(t * 2) + charge * 0.088 * sin(t * 31));
  const scale =
    (0.68 + 0.32 * smooth(age / 5)) * (1 + 0.024 * pulse + 0.16 * charge);
  c.scale(scale, scale);
  c.imageSmoothingEnabled = false;
  sprite ??= pearl();
  c.drawImage(sprite, -78, -90, 156, 180);
  if (age > 2) {
    c.save();
    c.globalAlpha *= smooth((age - 2) / 3) * 0.74;
    c.rotate(0.3 * sin(t * 2.5));
    for (let j = 0; j < 19; j++) {
      const a = j * 0.24 + sin(t * 3) * 0.1,
        r = 19 + j * 0.27,
        w = 4 + j * 0.47;
      box(
        c,
        Math.round(cos(a) * r - w / 2),
        Math.round(sin(a) * r - w / 2),
        w,
        w,
        "#923465",
      );
    }
    box(c, -9, -31, 13, 14, "#492552");
    box(c, -6, -29, 5, 5, "#ffebae");
    c.restore();
  }
  box(c, -38, -47, 15, 9, "#ffffff");
  box(c, -44, -38, 9, 14, "#ffffe2");
  glint(c, -31, -46, 10 + pulse * 5, "#fffddd");
  if (charge > 0) {
    const path = [
      -27, -69, -12, -48, -21, -35, 6, -21, -6, 0, 17, 14, 5, 33, 20, 51, 15,
      77,
    ];
    const points = path.slice(0, 4 + Math.floor(charge * 7) * 2);
    line(c, "#653256", 7, ...points);
    line(c, "#fffeb8", 3, ...points);
    if (charge > 0.48) line(c, "#ffffcf", 3, 6, -21, 24, -28, 33, -17, 56, -22);
    halo(
      c,
      0,
      0,
      104,
      "#fff3b9" +
        Math.round(205 * charge)
          .toString(16)
          .padStart(2, "0"),
    );
  }
  c.restore();
}
export function burst(c: C, a: number, t: number, col: string, rare: boolean) {
  const n = rare ? 36 : 16;
  c.save();
  const fade = 1 - smooth(a / 1.7);
  // Two scalloped shell halves separate before the smaller splinters disperse.
  if (a < 0.85)
    for (const d of [-1, 1]) {
      const drift = 1 - (1 - a / 0.85) ** 3;
      c.save();
      c.globalAlpha *= 1 - smooth(a / 0.85);
      c.translate(102 * d * drift, -15 - 15 * sin(drift * PI) + 96 * a * a);
      c.scale(d * (1 - drift * 0.51), 1 - drift * 0.51);
      c.rotate(drift * 1.34);
      shape(
        c,
        "#fff1bb",
        [
          -12, -81, 15, -81, 40, -66, 60, -37, 69, 3, 64, 38, 45, 65, 21, 81,
          12, 81, 1, 53, 14, 32, -6, 8, 14, -16, -8, -35, 4, -52,
        ],
        3,
      );
      shape(
        c,
        "#57c3ce",
        [
          2, -73, 17, -73, 39, -57, 54, -32, 61, 5, 53, 37, 38, 58, 20, 69, 12,
          54, 24, 30, 5, 8, 25, -15, 1, -34, 14, -51,
        ],
      );
      shape(
        c,
        "#246997",
        [23, -57, 45, -26, 51, 9, 41, 40, 26, 53, 31, 30, 17, 8, 34, -16],
      );
      box(c, 39, -19, 7, 16, "#fff6cc");
      c.restore();
    }

  if (a < 1.7) {
    c.globalAlpha *= fade;
    for (let j = 0; j < n; j++) {
      const q = j * 2.4,
        r = 15 + (1 - (1 - Math.min(1, a / 1.6)) ** 3) * (63 + ((j * 73) % 98));
      c.save();
      c.translate(cos(q) * r, sin(q) * r + a * a * 50);
      c.rotate(q + a * ((j % 7) - 3));
      const k = (j % 3) + 1;
      c.scale(k, k);
      shape(
        c,
        j % 2 ? "#fff1b4" : "#6ee8ec",
        [-3, -4, 1, -2, 4, -4, 3, 2, -1, 4, -3, 1],
      );
      box(c, -2, 1, 4, 1, "#ed9169");
      c.restore();
    }
    c.strokeStyle = col;
    c.lineWidth = 3;
    c.beginPath();
    c.arc(0, 0, 18 + 145 * smooth(a / 0.84), 0, tau);
    c.stroke();
    halo(
      c,
      0,
      0,
      165,
      "#fff8cb" +
        Math.round(255 * (1 - smooth(a / 0.57)))
          .toString(16)
          .padStart(2, "0"),
    );
  }
  c.restore();
  if (rare)
    for (let j = 0; j < 19; j++) {
      const angle = t * 0.33 + j * 2.4,
        r = 87 + (j % 4) * 16;
      glint(
        c,
        cos(angle) * r,
        sin(angle) * r * 0.83,
        3 + 6 * sin(j * 3.8 + t * 3),
        j % 3 ? col : "#fffcdb",
      );
    }
}
export function rays(c: C, t: number, col: string, power: number) {
  c.save();
  c.rotate(t * 0.16);
  for (let j = 0; j < 18; j++) {
    c.rotate(tau / 18);
    c.globalAlpha = 0.07 * power * (1.5 + sin(t * 2 + j));
    shape(c, col, [0, 0, 185, -5 - (j % 4) * 5, 185, 12 + (j % 5) * 4]);
  }
  c.restore();
}

export function filigree(c: C, t: number, tone: string, power: number) {
  c.save();
  c.globalAlpha *= power;
  for (const d of [-1, 1]) {
    c.save();
    c.scale(d, 1);
    for (const v of [-1, 1]) {
      c.save();
      c.scale(1, v);
      line(
        c,
        "#ffd07a",
        3,
        95,
        194,
        135,
        194,
        135,
        184,
        149,
        184,
        149,
        169,
        160,
        169,
        160,
        136,
      );
      for (let j = 0; j < 4; j++)
        box(c, 151 - j * 6, 189 - j * 6, 5, 5, "#fff2b5");
      glint(c, 155, 189, 7 + 3 * sin(t * 3 + d + v), tone);
      c.restore();
    }
    for (let j = 0; j < 7; j++) {
      const y = (j - 3) * 23,
        r = 2 + 2 * (1 + sin(j + t * 4));
      shape(c, j % 2 ? tone : "#fff3ab", [
        161 - r,
        y,
        161,
        y - r * 1.7,
        161 + r,
        y,
        161,
        y + r * 1.7,
      ]);
    }
    c.restore();
  }
  c.restore();
}
export function orbit(c: C, t: number, tone: string, power: number) {
  c.save();
  c.globalAlpha *= power;
  for (let j = 0; j < 48; j++) {
    const a = (j * PI) / 24 + t * 0.36;
    const x = 111 * cos(a),
      y = 95 * sin(a);
    if (j % 6 === 0) glint(c, x, y, 6 + 3 * cos(t * 3 + j), tone);
    else box(c, x, y, 3, 3, j % 2 ? "#fff1bc" : tone);
  }
  c.restore();
}
