import { type C, halo, box, disk, step, shape, cream, line } from "./pixels";
const { sin, cos, abs, floor, round, sqrt, max } = Math;
export function wash(c: C, y: number, h: number, colors: string[]) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
  c.fillStyle = g;
  c.fillRect(-c.canvas.width, y, 3 * c.canvas.width, h);
}
export function randomStream(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function sunset(c: C, pad: number) {
  const rand = randomStream(653);
  wash(c, 0, 181, ["#5238ae", "#b768d3", "#ff8d9c", "#ffcf87", "#ffeaa6"]);
  for (let i = 0; i < 52 + pad / 4; i++) {
    const x = floor(rand() * (452 + pad * 2)) - 24 - pad,
      y = floor(53 + rand() * 105),
      w = floor(rand() * 56) + 10;
    box(c, x, y, w, 1, rand() > 0.5 ? "#ffead59e" : "#e36fa695");
  }
  // Concentric pixel arcs behind the cloud bank.
  for (let x = 0; x < 270; x++) {
    const r = 137,
      dx = x - 132;
    const y = round(197 - sqrt(r * r - dx * dx));
    [
      "#ff515b",
      "#ffad41",
      "#fff988",
      "#6effb5",
      "#60ddff",
      "#9786ff",
      "#f1a4ff",
    ].forEach((col, i) => {
      c.globalAlpha = 0.79 * Math.min(1, (245 - x) / 42 + 0.01);
      if (x > 245) return;
      box(c, x, y + i * 3, 1, 3, col);
    });
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 39 + pad / 5; i++) {
    const x = round(rand() * (460 + pad * 2)) - 36 - pad,
      y = round(rand() * 39) + 110,
      w = round(6 + rand() * 18);
    if (abs(x - 246) < 42) continue;
    for (let j = 0; j < 5; j++) {
      const u = x + j * 9,
        r = round(w * (0.4 + rand() * 0.62));
      for (let h = 0; h < r; h += 2) {
        const a = floor(sqrt(r * r - h * h));
        box(
          c,
          u - a,
          y - h,
          2 * a + 1,
          2,
          h > r - 4
            ? "#fff2bf"
            : h > r * 0.6
              ? "#ffcb9e"
              : h > r * 0.25
                ? "#fc97a1"
                : "#dc7ca7",
        );
      }
    }
    box(c, x - w, y + 2, w * 2 + 49, 2, "#ffba9a");
  }
  halo(c, 246, 137, 72, "#fff697de");
  disk(c, 246, 137, 23, "#fff4ad");
  disk(c, 246, 136, 21, "#fffbd5");
  for (let i = 0; i < 4; i++)
    box(c, 209 + i * 5, 145 + i * 4, 63, 1, "#ffaf72bb");
  for (let x = -pad; x < 405 + pad; x += 2) {
    const h = max(
      1,
      10 +
        9 * sin(x * 0.047) +
        3 * cos(x * 0.173) +
        2 * rand() -
        max(0, 28 - abs(x - 246)),
    );
    box(c, x, 181 - floor(h), 2, h, "#d97696");
  }
  // Sea arch carved from columns, each ledge catches light from the west.
  for (let x = -100; x < 115; x++) {
    const top = round(
      126 + abs(x - 30) * 0.49 + 3 * sin(x * 0.14) + rand() * 2,
    );
    const gap =
      abs(x - 56) < 22 ? round(33 * sqrt(1 - ((x - 56) / 22) ** 2)) : 0;
    for (let y = top; y < 181 - gap; y++) {
      const band =
        sin(y * 0.74 + x * 0.15) + sin(x * 0.18 + y * 0.06) + rand() * 0.55;
      box(
        c,
        x,
        y,
        1,
        1,
        y < top + 2
          ? "#ffc385"
          : y < top + 6
            ? "#bf587d"
            : band > 1.65
              ? "#985179"
              : band > 0.5
                ? "#763969"
                : "#4b3268",
      );
    }
  }
  for (let x = 323; x < 416; x++) {
    const y = round(150 + abs(x - 367) * 0.67 + sin(x * 0.46) * 3 + rand() * 3);
    if (y > 180) continue;
    box(c, x, y, 1, 181 - y, "#5c3569");
    box(c, x, y, 1, 5, "#b65272");
    box(c, x, y, 1, 2, "#ffb668");
  }
  for (let i = 0; i < 15; i++) {
    const x = 338 + floor(rand() * 64);
    disk(
      c,
      x,
      round(149 + abs(x - 367) * 0.67),
      floor(2 + rand() * 6),
      "#7d376b",
    );
  }
  // Striped lighthouse and tiled keeper's cottage.
  shape(c, "#ffe9b6", [352, 156, 357, 111, 367, 111, 372, 156], 2);
  for (let j = 0; j < 3; j++) {
    const x = 356 - j * 1.4;
    box(c, x, 116 + 14 * j, 12 + j * 2.8, 7, "#eb4a52");
    box(c, x + 9 + j * 2.8, 116 + 14 * j, 3, 14, "#73305a96");
    box(c, 359, 124 + 14 * j, 3, 4, "#412552");
  }
  box(c, 351, 109, 22, 4, "#402553");
  box(c, 355, 98, 14, 11, "#4a2955");
  box(c, 357, 99, 10, 9, "#fffab4");
  shape(c, "#b73751", [351, 98, 361, 89, 372, 98], 1.5);
  box(c, 361, 85, 1, 7, "#4e3057");

  for (let j = 0; j < 3; j++) {
    box(c, 352 + j * 7, 108, 1, 4, "#f8dcc4");
    box(c, 373 + j * 6, 141, 4, 1, "#ffbb57");
  }
  for (let j = 0; j < 18; j++) {
    const x = round(341 + rand() * 64),
      y = round(145 + abs(x - 366) * 0.7);
    for (let i = 0; i < 3; i++) {
      const r = 2 + rand() * 4;
      disk(c, x + i * 2, y - i, r, ["#452658", "#90386e", "#da5773"][i]);
      box(c, x + i * 2 - 1, y - i - r, 3, 1, "#ffb469");
    }
  }
  halo(c, 362, 104, 18, "#ffe17fa9");
  box(c, 372, 140, 19, 16, "#ffce91");
  shape(c, "#e54952", [369, 141, 380, 132, 394, 141], 2);
  box(c, 377, 146, 5, 10, "#73345d");
}
function fjord(c: C, pad: number) {
  const rand = randomStream(719);
  wash(c, 0, 181, ["#0c153d", "#1f3470", "#156791", "#48aaa5", "#9fedc2"]);
  for (let x = -pad; x < 405 + pad; x++) {
    const y = 74 + 19 * sin(x * 0.021) + 9 * sin(x * 0.045) + 3 * cos(x * 0.1);
    const h = 44 + 12 * sin(x * 0.05) + rand() * 12;
    for (let j = 0; j < h; j += 2) {
      c.globalAlpha = (1 - j / h) ** 2 * (0.26 + 0.18 * sin(x * 0.034));
      box(c, x, round(y - j), 1, 2, j < 5 ? "#5bffd7" : "#46e7cd");
    }
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 141 + pad / 2; i++) {
    const x = floor(rand() * (405 + pad * 2)) - pad,
      y = floor(rand() * 131);
    box(c, x, y, 1, 1, "#ddffff");
    if (i % 13 === 0) {
      box(c, x - 2, y, 5, 1, cream);
      box(c, x, y - 2, 1, 5, cream);
    }
  }
  halo(c, 246, 97, 65, "#b6fffdb0");
  disk(c, 246, 97, 20, "#bcf9ee");
  disk(c, 246, 96, 18, "#fcffde");
  for (let i = 0; i < 9; i++)
    disk(
      c,
      246 + round(rand() * 21) - 10,
      97 + round(rand() * 20) - 10,
      1 + (i % 3),
      "#dff5da",
    );
  for (let layer = 0; layer < 3; layer++) {
    for (let x = -pad; x < 405 + pad; x += 2) {
      const h = round(
        11 +
          Math.min(283, abs(x - 212)) * (0.31 - layer * 0.055) +
          19 * sin(x * 0.035 + layer * 4) +
          6 * sin(x * 0.11) +
          rand() * 3 -
          layer * 8,
      );
      if (h <= 0) continue;
      box(c, x, 181 - h, 2, h, ["#40769a", "#235878", "#143e59"][layer]);
      if (!layer && h > 68)
        box(c, x, 181 - h, 2, (h - 64) * (0.21 + rand() * 0.56), "#bddcf1");
    }
  }
  for (let layer = 0; layer < 3; layer++)
    for (let x = -pad; x < 405 + pad; x += 3) {
      const d = Math.min(170, abs(x - 214) - 68);
      if (d < 0) continue;
      const y = round(180 - d * (0.29 - 0.11 * layer) + sin(x * 0.06) * 4),
        h = round((10 + rand() * 29) * (d / 130 + 0.12));
      const color = ["#19516a", "#0a374e", "#082a40"][layer];
      box(c, x, y, 4, 182 - y, color);
      for (let j = 0; j < h; j += 2) {
        const w = round((j + 2) * 0.16 + sin(j) * 1.5);
        box(c, x - w, y - h + j, 2 * w + 1, 3, color);
        if (rand() > 0.52) box(c, x + w, y - h + j, 2, 1, "#359689");
      }
    }
  for (let i = 0; i < 6; i++) {
    const x = 312 + i * 16,
      y = 169 + round(3 * sin(i));
    box(c, x, y, 13, 9, "#1c2b4a");
    shape(c, "#213952", [x - 2, y, x + 6, y - 7, x + 15, y]);
    box(c, x + 2, y + 2, 3, 4, "#ffd475");
    box(c, x + 8, y + 2, 2, 3, "#ff9d40");
    halo(c, x + 5, y + 4, 12, "#ffcb614f");
  }
}
const skies: HTMLCanvasElement[] = [];
export function horizon(z: number, width = 405) {
  const pad = (width - 405) / 2;
  const key = z + (width === 405 ? 0 : 3);
  if (skies[key]?.width !== width) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = 268;
    const c = canvas.getContext("2d")!;
    c.translate(pad, 0);
    if (z === 1) sunset(c, pad);
    else fjord(c, pad);
    wash(
      c,
      181,
      87,
      z === 1
        ? ["#ef7999", "#b25292", "#844694", "#533f9c", "#207dc7"]
        : ["#226886", "#13355a", "#124565", "#08616e"],
    );
    skies[key] = canvas;
  }
  return skies[key];
}
export function ambience(c: C, t: number, z: number) {
  const night = z === 2;
  if (night) {
    for (let i = 0; i < 40; i++) {
      const x = 314 + (i % 6) * 16 + sin(t * 1.5 + i) * 2,
        y = 182 + (i % 7) * 2;
      box(c, x, y, 3, 1, "#ffda757a");
    }
    for (let i = 0; i < 46; i++) {
      const x = (i * 127) % 405,
        y = (i * 73) % 128;
      c.globalAlpha = 0.5 + 0.5 * sin(i + t * 2);
      box(c, x - 1, y, 3, 1, cream);
      box(c, x, y - 1, 1, 3, cream);
    }
    c.globalAlpha = 1;
  } else {
    c.save();
    c.translate(362, 104);
    c.scale(0.38 + 0.62 * abs(sin(t * 0.52)), 1);
    shape(c, "#fff9c22c", [0, 0, -171, -14, -175, 9]);
    c.restore();
  }
  for (let i = 0; i < 116; i++) {
    const x = round(246 + sin(i * 2.2 + t * 0.55) * (6 + i * 0.33)),
      y = 182 + floor((i * 11.31 + t * 3) % 83);
    box(c, x, y, round(1 + i * 0.1), 1, night ? "#c5fedea8" : "#ffb953dc");
    if (i % 3 === 0) box(c, x + 3, y, 5, 1, cream);
  }
}
