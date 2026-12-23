import { type C, disk, box, halo, line, shape } from "./pixels";
import { ornament } from "../reefArt";
import { wash, randomStream } from "./horizon";
const { sin, cos, abs, round, floor } = Math;
const beds: HTMLCanvasElement[] = [];
export function bed(z: number, width = 405) {
  if (beds[z]?.width === width) return beds[z];
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = 458;
  const c = canvas.getContext("2d")!,
    rand = randomStream(5384),
    forest = z === 2;
  wash(
    c,
    0,
    458,
    forest
      ? ["#2ee0b1", "#118386", "#095869", "#063f51", "#092e40", "#085a65"]
      : ["#ff989e", "#9b69c3", "#504399", "#272869", "#352066", "#4f4688"],
  );
  halo(c, 259, 0, 244, forest ? "#7fffd278" : "#ffdcbd7a");
  // Distant columns fade into the current before the foreground canopy.
  for (let j = 0; j < 3; j++)
    for (let x = 0; x < width; x += 2) {
      const d = abs(x - width * 0.53) / (width * 0.51);
      const h = round(
        99 +
          125 * d +
          20 * sin(x * 0.043 + 4 * j) +
          6 * sin(x * 0.17) +
          rand() * 12 -
          31 * j,
      );
      box(
        c,
        x,
        458 - h,
        2,
        h,
        (forest ? "#002c3f" : "#1c1154") + ["40", "62", "a4"][j],
      );
      if (forest && rand() < 0.15) {
        const len = round(38 + rand() * 175);
        for (let i = 0; i < len; i += 3) {
          const w = round(2 + 1.2 * sin(i * 0.19));
          box(
            c,
            round(x + 8 * sin(i * 0.044 + x)),
            458 - h - i,
            w,
            4,
            "#0534405a",
          );
        }
      }
    }
  for (let y = 334; y < 458; y++) {
    const v = y - 334,
      x = width / 2 + 20 * sin(v * 0.072),
      w = 12 + 0.87 * v + 9 * sin(y * 0.18) + rand() * 8;
    box(c, x - w, y, 2 * w, 1, forest ? "#217577" : "#86639d");
    for (let i = 0; i < w * 0.48; i++) {
      const a = rand() * 2 - 1;
      box(
        c,
        x + w * a,
        y,
        1 + rand() * 6,
        1,
        abs(a) > 0.77 ? "#17193a66" : rand() < 0.5 ? "#fff0ce55" : "#7cdfea4a",
      );
    }
  }
  for (const side of [0, width]) {
    const sign = side ? -1 : 1;
    for (let j = 0; j < 8; j++) {
      const x = side + sign * (j * 12 + floor(rand() * 24)),
        y = 228 + 31 * j + round(rand() * 26) + 13 * sin(j * 2 + side);
      ornament(c, j % 3 === 0 ? 2 : 5, x, y, 1 + rand() * 0.55, 0);
      if (!forest) {
        // Overlapping, ridged tables of orange, rose and purple stony coral.
        for (let i = 0; i < 9; i++) {
          const a = round(x + rand() * 80 - 40),
            b = round(y - rand() * 47),
            r = round(12 + rand() * 23);
          const pal = [
            ["#782651", "#ed533e", "#ffb258", "#fff49b"],
            ["#731263", "#dd399b", "#ff84a6", "#ffe5b7"],
            ["#36246a", "#884cd3", "#d595ff", "#fbd8ff"],
          ][(i + j) % 3];
          for (let k = -r; k <= r; k++) {
            const h = round(6 * (1 - (k / r) ** 2) + rand() * 2);
            box(c, a + k, b - h, 1, h * 2 + 5, pal[0]);
            box(c, a + k, b - h, 1, h + 4, pal[1]);
            box(c, a + k, b - h, 1, h, pal[2]);
            box(c, a + k, b + h - 3, 1, 2, pal[3]);
            if (rand() > 0.57) box(c, a + k, b - h, 1, 1, pal[3]);
          }
        }
        ornament(
          c,
          j % 2 ? 3 : 0,
          x + sign * 9,
          y - 12,
          (j % 3 === 0 ? 0.84 : 0.34) + rand() * 0.29,
          0,
        );
      } else {
        for (let i = 0; i < 26; i++) {
          const a = x + rand() * 77 - 36,
            b = y - 15 + rand() * 14;
          disk(c, a, b, 1 + rand() * 3, rand() > 0.6 ? "#3d9e68" : "#186266");
        }
      }
    }
  }

  if (forest) {
    // Map the warm stone highlights to the same blue-green moonlight as the canopy.
    const p = c.getImageData(0, 0, width, 458),
      d = p.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i],
        g = d[i + 1],
        b = d[i + 2];
      if (r > g && r > b) {
        d[i] = r * 0.16;
        d[i + 1] = r * 0.45;
        d[i + 2] = g * 0.42 + 35;
      }
    }
    c.putImageData(p, 0, 0);
    for (let j = 0; j < 18; j++) {
      const x = (j % 2 ? width : 0) + (j % 2 ? -1 : 1) * (16 + rand() * 96),
        y = round(341 + rand() * 114);
      ornament(c, j % 2 ? 1 : 4, x, y, 0.45 + rand() * 0.44, 0, j);
    }
  } else {
    wash(c, 0, 458, ["#a9497400", "#5a397304", "#561f6023", "#38174537"]);
    for (let j = 0; j < 10; j++)
      ornament(
        c,
        j % 3 ? 1 : 4,
        j % 2 ? 381 - rand() * 57 : rand() * 78,
        356 + j * 14,
        0.68 + rand() * 0.5,
        0,
        j,
      );
  }
  return (beds[z] = canvas);
}
const blades = new Map<string, HTMLCanvasElement>();
function frond(
  colors: string[],
  palette: number,
  length: number,
  bend: number,
) {
  const key = palette + ":" + length + ":" + bend;
  const found = blades.get(key);
  if (found) return found;
  const cv = document.createElement("canvas");
  cv.width = 45;
  cv.height = 38;
  const b = cv.getContext("2d")!;
  for (let j = 0; j < length; j++) {
    const v = j / length,
      w = round(5 * sin(v * Math.PI) ** 0.82);
    const x = round(7 + v * 20 + bend * v * v + 3 * sin(v * 5) * v),
      y = 36 - j;
    box(b, x - w, y, w * 2 + 1, 2, colors[0]);
    box(b, x - w + 1, y, 2 * w, 1, colors[1]);
    box(b, x, y, w, 1, colors[2]);
    box(b, x + w, y, 1, 1, colors[3]);
  }
  blades.set(key, cv);
  return cv;
}
function kelp(c: C, x: number, y: number, h: number, t: number, i: number) {
  const phase = i * 1.85 + t * 0.94;
  const stem = (v: number) =>
    round(x + sin(phase - v * 6) * (2 + v * 10) + v * 14 * sin(phase * 0.61));
  const leaves = [
    ["#093c42", "#087765", "#36b886", "#83dea1"],
    ["#063f50", "#006359", "#1e9b70", "#bada6a"],
    ["#073d49", "#006e74", "#26b5a6", "#86e7ae"],
  ][i % 3];
  for (let j = 0; j < h; j += 3) {
    const u = stem(j / h);
    box(c, u - 1, y - j, 4, 5, leaves[0]);
    box(c, u, y - j, 2, 4, leaves[2]);
    if (j % 15) continue;
    const s = j % 30 ? 1 : -1,
      len = 26 + 8 * sin(j + i),
      bend = sin(phase - j * 0.03);

    c.save();
    c.translate(u, y - j);
    c.scale(s, 1);
    c.drawImage(
      frond(leaves, i % 3, round(len / 3) * 3, round(8 * bend * s)),
      -7,
      -36,
    );
    c.restore();
    if (j % 36 === 0) {
      disk(c, u + 3, y - j, 2, "#a6b546");
      disk(c, u + 2, y - j - 1, 1, "#ffe78a");
    }
  }
}
function jelly(c: C, t: number, i: number) {
  const x = 67 + i * 57 + 15 * sin(0.51 * t + i),
    y = 367 + i * 49 + 18 * sin(0.92 * t + i);
  c.save();
  c.translate(x, y);
  c.scale(0.72 - i * 0.09, 0.72 - i * 0.09);
  const q = sin(t * 2.9 + i);
  halo(c, 0, 0, 40, "#ffb2ff70");
  for (let j = -3; j <= 3; j++)
    for (let k = 0; k < 37; k += 2)
      box(
        c,
        round(j * 3 + sin(t * 2 - k * 0.16 + j) * k * 0.14),
        k,
        1.6,
        2.4,
        "#ffe4f5aa",
      );
  for (let k = -12; k <= 2; k++) {
    const w = round((15 + q * 2) * Math.sqrt(1 - (k / 13) ** 2));
    box(c, -w, k, w * 2, 1, k < -8 ? "#ffe6f6" : "#ff9ad6c9");
    for (let j = -2; j <= 2; j++)
      box(c, round(j * w * 0.4), k, 1, 1, "#ffcdf6");
  }
  for (let j = -3; j <= 3; j++) disk(c, j * 4, 2, 2, "#fff1e0");
  c.restore();
}
export function habitat(c: C, z: number, t: number, width = 405) {
  c.drawImage(bed(z, width), 0, 262, width, 458);
  if (z === 2) {
    for (let i = 0; i < 12; i++) {
      const x = i < 6 ? i * 15 : width - (i - 6) * 14;
      kelp(
        c,
        x,
        582 + (i % 6) * 25,
        220 + 35 * sin(i * 7) - (i % 6) * 20,
        t,
        i,
      );
    }
    for (let i = 0; i < 49; i++) {
      const x = ((i * 61) % width) + 7 * sin(t + i),
        y = 645 - ((i * 37 + t * 6) % 346);
      c.globalAlpha = 0.55 + 0.43 * sin(t * 2 + i);
      halo(c, x, y, 9, "#8effbf87");
      disk(c, x, y, 1, "#c8ffae");
    }
    c.globalAlpha = 1;
  } else
    for (let i = 0; i < 3; i++) {
      c.save();
      c.translate(((width - 405) * (i + 0.5)) / 3, 0);
      jelly(c, t, i);
      c.restore();
    }
}
