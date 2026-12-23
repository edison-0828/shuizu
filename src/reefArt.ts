// Ornament sprites use one pixel per tank unit. All roots share the same anchor.
type C = CanvasRenderingContext2D;
const { sin, cos, abs, round, PI } = Math;
const W = 152,
  H = 170,
  X = W / 2,
  Y = 157;
function sheet() {
  const el = document.createElement("canvas");
  el.width = W;
  el.height = H;
  return el.getContext("2d")!;
}
function randomStream(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function poly(c: C, col: string, p: number[]) {
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
  c.fill();
}
function dot(c: C, x: number, y: number, w: number, h: number, col: string) {
  c.fillStyle = col;
  c.fillRect(round(x), round(y), w, h);
}
function rock(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  warm: boolean,
  seed: number,
) {
  const r = randomStream(seed + 342);
  const pal = warm
    ? [
        "#492e54",
        "#793951",
        "#a45959",
        "#cc795a",
        "#e89a61",
        "#ffcb80",
        "#fff2bd",
      ]
    : [
        "#0a234b",
        "#143663",
        "#205083",
        "#326ba0",
        "#4a95b4",
        "#77cbd3",
        "#c3f8df",
      ];
  c.save();
  c.translate(x, y);
  if (warm) {
    // Rounded banded sandstone, with light wrapping over the top.
    for (let j = 0; j < h; j++) {
      const u = j / h,
        span = w * Math.sqrt(1 - (2 * u - 1) ** 2);
      const left = -span + 0.18 * w * u;
      for (let i = 0; i <= 2 * span; i++) {
        const v = i / (span * 2 || 1),
          n = u - 0.22 * v + 0.07 * sin(v * 4 + seed) + 0.025 * sin(i * 0.52);
        const band =
          n < 0.02
            ? 0
            : n < 0.14
              ? 1
              : n < 0.35
                ? 2
                : n < 0.54
                  ? 3
                  : n < 0.72
                    ? 4
                    : 5;
        const streak = sin(n * 32 + v * 3) > 0.92 && v < 0.76 && u > 0.25;
        dot(
          c,
          left + i,
          -j,
          1,
          1,
          pal[
            i < 1 || i > span * 2 - 1
              ? 0
              : Math.min(6, band + (streak || r() > 0.984 ? 1 : 0))
          ],
        );
      }
    }
  } else {
    // Distinct facets, shadow fissures and a mineral lip.
    c.scale(w / 30, h / 48);
    const a = r() * 9 - 5,
      b = r() * 9 - 5;
    poly(c, pal[0], [
      -31,
      -6,
      -26,
      -31,
      -13,
      -46,
      6 + a,
      -48,
      23,
      -36,
      31,
      -12,
      25,
      0,
      -22,
      1,
    ]);
    poly(
      c,
      pal[1],
      [-28, -6, -24, -31, 7, -45, 22, -35, 29, -13, 22, -3, -18, -2],
    );
    poly(c, pal[2], [3, -40, 21, -34, 18, -20, 25, -10, 8, -6, -2, -17]);
    poly(c, pal[3], [
      -28,
      -7,
      -24,
      -30,
      -13,
      -44,
      6 + a,
      -44,
      10,
      -33,
      -1,
      -19,
      -6,
      -20,
      -13,
      -6,
    ]);
    poly(c, pal[4], [
      -24,
      -29,
      -13,
      -44,
      6 + a,
      -46,
      17,
      -36,
      4,
      -33,
      -7,
      -25,
      -11,
      -13,
      -20,
      -12,
    ]);
    poly(c, pal[5], [
      -24,
      -30,
      -12,
      -45,
      6 + a,
      -46,
      14,
      -39,
      -1,
      -39,
      -13,
      -34,
    ]);
    poly(c, pal[6], [-19, -36, -11, -45, 5 + a, -46, -8, -42]);
    poly(c, pal[1], [b, -40, -7, -30, -3, -27, -13, -16, -6, -27, -9, -30]);
    poly(c, pal[0], [23, -29, 15, -22, 19, -14, 10, -8, 17, -15, 12, -23]);
    poly(c, pal[4], [12, -22, 16, -15, 9, -10, 13, -16]);
    for (let j = 0; j < 47; j++) {
      const i = r() * 36 - 19,
        v = -r() * 23 - 9;
      dot(c, i, v, 1 + ~~(r() * 3), 1, r() > 0.6 ? "#b2fcff64" : "#00174669");
    }
    if (w > 14)
      for (let j = 0; j < 36; j++) {
        const i = r() * 25 - 18,
          v = -41 + abs(i + 6) * 0.47 + r() * 3;
        dot(c, i, v, 3, 3, "#0b5e71");
        dot(c, i, v - 1, 2, 2, j % 3 ? "#3bc58e" : "#a2e984");
      }
  }
  c.restore();
}
function coral(c: C, purple: boolean) {
  const rand = randomStream(purple ? 783 : 351);
  const palette = purple
    ? [
        "#27184e",
        "#562479",
        "#922db7",
        "#ca50ed",
        "#f293ff",
        "#ffdbfd",
        "#fff8cf",
      ]
    : [
        "#521840",
        "#922245",
        "#d82d46",
        "#ff5552",
        "#ff9160",
        "#ffcd88",
        "#fff6c9",
      ];
  // Merge the nodules with a depth buffer so a fork has a single lit surface.
  const plate = c.createImageData(W, H),
    pixels = new Uint32Array(plate.data.buffer);
  const zBuffer = new Float32Array(W * H);
  const colors = palette.map(
    (s) =>
      0xff000000 | parseInt(s.slice(5) + s.slice(3, 5) + s.slice(1, 3), 16),
  );
  function node(x: number, y: number, r: number, depth: number, bud = false) {
    const n = Math.ceil(r + 1);
    for (let j = -n; j <= n; j++)
      for (let i = -n; i <= n; i++) {
        const ax = round(x) + X + i,
          ay = round(y) + Y + j;
        if (ax < 0 || ax >= W || ay < 0 || ay >= H) continue;
        const k = ax + ay * W;
        const dx = ax - X - x,
          dy = ay - Y - y,
          d2 = dx * dx + dy * dy;
        if (d2 > (r + 0.86) ** 2) continue;
        const z = Math.sqrt(Math.max(0, r * r - d2));
        const height = 3 + depth * 12 + z + (bud ? 1 : 0);
        if (zBuffer[k] > height) continue;
        zBuffer[k] = height;
        const light = (z * 0.73 - dx * 0.55 - dy * 0.66) / r;
        const band =
          light < -0.1
            ? 0
            : light < 0.31
              ? 1
              : light < 0.65
                ? 2
                : light < 0.92
                  ? 3
                  : 4;
        const tone =
          z === 0
            ? 0
            : bud
              ? dy < -0.48
                ? 6
                : dy < 0.8
                  ? 5
                  : 4
              : Math.min(5, band + (depth === 0 ? -1 : depth - 1));
        pixels[k] = colors[Math.max(0, tone)];
      }
  }
  function fork(
    x: number,
    y: number,
    l: number,
    angle: number,
    n: number,
    depth: number,
  ) {
    const bend = (rand() - 0.5) * 0.88;
    const side = rand() > 0.5 ? 1 : -1;
    let bx = x,
      by = y;
    const steps = Math.ceil(l);
    for (let i = 0; i < steps; i++) {
      const u = i / steps,
        a = Math.max(
          -1.33,
          Math.min(1.33, angle + bend * u + 0.16 * sin(u * 5 + n)),
        );
      x += sin(a);
      y -= cos(a);
      const radius = (purple ? 1.14 : 1.51) * (1.51 + n * 0.99 - 0.55 * u);
      node(x, y, radius, depth);
      if (n > 0 && i % 9 === 5)
        node(x - radius * 0.51, y - 1, 1.1, depth, true);
      if (i === round(steps * 0.53)) {
        bx = x;
        by = y;
      }
    }
    if (n === 0) {
      node(x, y, purple ? 1.94 : 2.54, depth, true);
      return;
    }
    fork(
      bx,
      by,
      l * (0.62 + rand() * 0.28),
      angle * 0.55 + side * (0.55 + rand() * 0.6),
      n - 1,
      depth,
    );
    fork(
      x,
      y,
      l * (0.67 + rand() * 0.22),
      angle * 0.81 + bend * 0.7 - side * 0.23,
      n - 1,
      depth,
    );
    if (n === 1 && rand() > 0.34)
      fork(x, y, l * 0.62, angle * 0.36 - side * 0.72, 0, depth);
  }
  for (let i = -2; i <= 2; i++)
    fork(
      i * 3,
      -2,
      (purple ? 29 : 32) - abs(i) * 3.2,
      i * (purple ? 0.54 : 0.43),
      purple ? 4 : 3,
      0,
    );
  for (let i = -2; i <= 2; i++)
    fork(i * 4, -2, 23 - abs(i) * 2, i * 0.55 + (rand() - 0.5) * 0.22, 3, 1);
  for (let i = -1; i <= 1; i++) fork(i * 6, 0, 16, i * 0.94, 2, 2);
  c.putImageData(plate, 0, 0);
  // The colony grows from a broken outcrop, with small cup polyps at its edges.
  rock(c, -12, 3, 16, 10, false, 311);
  rock(c, 9, 4, 18, 8, false, 485);
  for (let i = 0; i < 5; i++) {
    const x = [-22, -16, -11, 12, 17][i] * (purple ? -1 : 1);
    const y = -[9, 17, 11, 8, 13][i],
      tilt = x * 0.24;
    c.save();
    c.translate(x, 0);
    poly(c, purple ? "#672c98" : "#b24431", [
      -3,
      1,
      tilt - 4,
      y,
      tilt + 4,
      y,
      3,
      1,
    ]);
    poly(c, purple ? "#c557e3" : "#ff8937", [
      -2,
      0,
      tilt - 3,
      y,
      tilt + 1,
      y,
      1,
      0,
    ]);
    dot(c, tilt - 4, y, 8, 3, purple ? "#ffa5ff" : "#ffdb78");
    dot(c, tilt - 2, y, 5, 2, purple ? "#632280" : "#963127");
    dot(c, tilt - 3, y, 2, 1, "#fff0aa");
    c.restore();
  }
  rock(c, -3, 5, 12, 6, false, 371);
}
const staticArt = new Map<number, HTMLCanvasElement>();
function sprite(k: number) {
  const cached = staticArt.get(k);
  if (cached) return cached;
  const c = sheet();
  c.translate(X, Y);
  if (k === 0 || k === 3) coral(c, k === 3);
  if (k === 2 || k === 5) {
    rock(c, 9, 1, 32, k === 2 ? 53 : 35, k === 5, 862);
    rock(c, -22, 3, 22, k === 2 ? 31 : 23, k === 5, 772);
    rock(c, 32, 4, 18, k === 2 ? 19 : 16, k === 5, 223);
    rock(c, -5, 5, 11, 10, k === 5, 517);
  }
  const r = randomStream(456 + k);
  for (let j = 0; j < 15; j++) {
    const x = (r() - 0.5) * (k % 3 === 2 ? 91 : 53),
      y = 1 + round(r() * 6);
    const radius = 1 + round(r() * 4);
    dot(c, x - radius, y, 2 * radius, 2, "#10345891");
    dot(
      c,
      x - radius + 1,
      y - 1,
      radius * 2 - 1,
      2,
      j % 3 ? "#376f88" : "#ae8066",
    );
    dot(c, x - radius + 1, y - 1, radius, 1, j % 3 ? "#84d9cd" : "#ffdda2");
  }
  staticArt.set(k, c.canvas);
  return c.canvas;
}
// Each stem has an independent delayed response to a common oscillating current.
// Reuse the scan buffer. Sway changes continuously without storing animation frames.
const leaf = sheet(),
  LW = (leaf.canvas.width = W * 2),
  LH = (leaf.canvas.height = H * 2),
  data = leaf.createImageData(LW, LH),
  buf = new Uint32Array(data.data.buffer);
const palettes = [
  [
    "062b4b",
    "064558",
    "04615d",
    "008463",
    "00ac6d",
    "37cd73",
    "7de764",
    "bbfa71",
    "efffae",
  ],
  [
    "092455",
    "083a68",
    "065b7e",
    "007d91",
    "009f9a",
    "0bc4aa",
    "38e7ba",
    "8dffcc",
    "dbfff4",
  ],
].map((p) =>
  p.map(
    (s) =>
      0xff000000 | parseInt(s.slice(4) + s.slice(2, 4) + s.slice(0, 2), 16),
  ),
);
function grass(k: number, time: number, phase: number) {
  buf.fill(0);
  const kelp = k === 4,
    p = palettes[kelp ? 1 : 0];
  const current = time * 1.46 + phase;
  const count = kelp ? 9 : 15;
  for (let n = 0; n < count; n++) {
    const d = n % 2 ? 1 : -1,
      idx = n >> 1,
      s = sin(n * 37.15),
      lateral = d * (0.5 + 0.5 * s);
    const h = round(
      (kelp ? 143 : 139) -
        idx * (kelp ? 14 : 10) -
        abs(lateral) * 16 +
        9 * cos(n * 7),
    );
    const spread = d * (8 + idx * (kelp ? 6 : 4) + s * 7);
    const shade = n < 4 ? 0 : n < 9 ? 1 : 2;
    const curl = n * 2.9;
    // Sample at half-unit intervals so the tips move smoothly even when enlarged.
    for (let j = 0; j < 2 * h; j++) {
      const u = j / (2 * h),
        y = 2 * Y - j;
      const flow =
        sin(current - 1.72 * u + n * 0.13) +
        0.34 * sin(time * 2.26 + phase * 0.56 - 3 * u + curl);
      const x = round(
        2 *
          (X +
            d * (idx * 1.6 + 1) +
            spread * u ** 1.74 +
            u *
              (h * 0.103 * flow +
                (kelp ? 4 : 7) * sin(j * 0.0435 + curl + current * 0.47))),
      );
      const twist = cos(j * 0.042 + curl + 0.69 * flow);
      const r = kelp
        ? 2
        : Math.max(
            1,
            round(
              (4.6 + 6.3 * abs(twist)) * sin(PI * (0.07 + 0.93 * u)) ** 0.64,
            ),
          );
      const level = shade + Math.floor(u * 1.95);
      if (kelp && j > 8 && (j + n * 7) % 17 === 0) {
        const side = (j + n * 7) % 34 === 0 ? 1 : -1;
        const len = (24 + 7 * cos(j * 0.03 + curl)) * Math.min(1, (1 - u) * 6);
        for (let a = 0; a <= len; a++) {
          const v = a / len,
            ax = x + side * a;
          if (ax < 0 || ax >= LW) continue;
          const ay =
            y -
            round(
              a * (0.93 + 0.21 * flow + 0.23 * side * twist) - 4 * sin(PI * v),
            );
          const radius = round(5.4 * sin(v * PI) ** 0.71);
          for (let b = -radius; b <= radius; b++) {
            if (ay + b < 0 || ay + b >= LH) continue;
            const tone =
              b === -radius
                ? 5
                : b === 0
                  ? 4
                  : b === radius
                    ? 0
                    : b < 0
                      ? 3
                      : 2;
            buf[(ay + b) * LW + ax] = p[level + tone];
          }
        }
      }
      for (let a = -r; a <= r; a++) {
        if (x + a < 0 || x + a >= LW) continue;
        const v = a / r;
        const tone = kelp
          ? a === -2
            ? 4
            : a === 0
              ? 3
              : 1
          : a === r
            ? 0
            : a === -r
              ? 4
              : abs(v + 0.27 * twist) < 0.1
                ? 5
                : v < -0.56
                  ? 4
                  : v < 0
                    ? 3
                    : v < 0.58
                      ? 2
                      : 1;
        buf[y * LW + x + a] = p[level + tone];
      }
    }
  }
  leaf.putImageData(data, 0, 0);
  return leaf.canvas;
}
export function ornament(
  c: C,
  k: number,
  x: number,
  y: number,
  size: number,
  t: number,
  phase = 0,
) {
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  c.imageSmoothingEnabled = false;
  const w = k % 3 === 2 ? 47 : 34;
  for (let j = 0; j < 3; j++) {
    c.fillStyle = ["#083f701e", "#09336134", "#0a274969"][j];
    c.beginPath();
    c.ellipse(8 - j * 3, 3, w * (1.37 - j * 0.33), 9 - j * 2, 0, 0, 2 * PI);
    c.fill();
  }
  if (k % 3 === 1) c.drawImage(grass(k, t, phase), -X, -Y, W, H);
  c.drawImage(sprite(k), -X, -Y);
  c.restore();
}
