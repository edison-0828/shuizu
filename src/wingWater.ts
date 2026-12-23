import { wings } from "./ranks";
import { type C, box, halo, step } from "./fishing/pixels";
import { ornament } from "./reefArt";

// The silhouettes live behind the editable sand bed and never draw over fish.
export function wingWater(
  c: C,
  i: number,
  t: number,
  width: number,
  height: number,
  mini: boolean,
) {
  const w = wings[i],
    sin = Math.sin;
  c.save();
  const tint = c.createLinearGradient(0, 0, 0, height);
  tint.addColorStop(0, w.light + "42");
  tint.addColorStop(0.48, w.dark + "65");
  tint.addColorStop(1, w.dark + "28");
  c.fillStyle = tint;
  c.fillRect(0, 0, width, height);
  c.scale(width / 405, height / 720);
  if (i === 1 || i === 2) {
    c.globalAlpha = 0.58;
    for (const [j, x] of [9, 57, 320, 384, 355, 33].entries()) {
      ornament(
        c,
        i === 1 ? (j % 2 ? 0 : 3) : j % 2 ? 1 : 4,
        x,
        462 + 23 * (j % 3),
        1.46 + sin(j * 4) * 0.48,
        t,
        j,
      );
    }
  }
  if (i === 3) {
    for (let j = 0; j < 6; j++) {
      const phase = t * 2.15 + j * 7,
        x = 44 + j * 63 + sin(phase * 0.35) * 17,
        y = 118 + ((j * 137) % 306) + sin(phase * 0.47) * 21 + sin(phase) * 4;
      c.save();
      c.translate(x, y);
      const k = 0.55 + (j % 3) * 0.32;
      c.scale(k, k);
      halo(c, 0, 5, 56, "#db9bff66");
      for (let b = -2; b <= 2; b++)
        for (let m = 0; m < 14 + 3 * sin(b); m++) {
          const d = b * 6 + sin(m * 0.48 - phase * 0.7 + b) * m * 0.34;
          box(c, Math.round(d), 4 * m, 2, 4, m % 4 ? "#eac4ff81" : "#fff1ffbb");
        }
      for (let n = 0; n <= 9; n++) {
        const a = Math.round(
          Math.sqrt(100 - n * n) * (2.05 + 0.24 * sin(phase)),
        );
        box(
          c,
          -a,
          -n * 2,
          a * 2,
          2,
          n === 9 ? "#fffaffdd" : n === 0 ? "#ffcfefed" : "#bc95ffb0",
        );
        box(c, -a + 3, -n * 2, 3, 2, "#fff2ffcc");
      }
      for (let n = -2; n <= 2; n++) step(c, n * 7 - 3, 0, 6, 5, "#ffbff0");
      c.restore();
    }
  }
  if (i === 4) {
    for (const [j, x] of [17, 83, 287, 360].entries()) {
      const y = 147 + ((j * 101) % 198);
      for (let n = 0; n < 12; n++) {
        const Y = y + n * 28;
        if (Y > 466) break;
        step(c, x, Y, 37, 28, "#1b3859ab");
        box(c, x + 2, Y, 32, 2, "#eece8d80");
        for (let a = 0; a < 4; a++)
          box(c, x + 4 + a * 8, Y + 2, 4, 24, "#d7aa6647");
      }
      step(c, x - 7, y - 12, 51, 13, "#493f4da6");
      box(c, x - 6, y - 11, 49, 3, "#ffcd79a4");
      for (let n = 0; n < 6; n++)
        box(c, x + n * 7, y - 9, 3, 10 + 17 * sin(n + j) ** 2, "#2a806eb5");
    }
  }
  if (i === 5) {
    c.globalCompositeOperation = "screen";
    for (let n = 0; n < 405; n += mini ? 9 : 3) {
      const y =
        104 + sin(n * 0.017 + t * 0.4) * 29 + sin(n * 0.024 + t * 0.35) * 23;
      for (let a = 0; a < 12; a++)
        box(
          c,
          n,
          y + a * 9,
          mini ? 9 : 3,
          9,
          a < 5 ? "#91a2ff22" : a === 10 ? "#56ffcb72" : "#6fffdc36",
        );
    }
    for (let n = 0; n < 24; n++) {
      const x = (n * 53) % 405,
        y = 82 + ((n * 73) % 346);
      const l = 2 + sin(t * 2 + n) * 2;
      box(c, x - l, y, l * 2, 1, "#dbffffbb");
      box(c, x, y - l, 1, l * 2, "#ffffffcc");
    }
  }
  c.restore();
}
