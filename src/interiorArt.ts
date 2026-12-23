import {
  box,
  step,
  disk,
  label,
  halo,
  brass,
  cream,
  ink,
  type C,
} from "./fishing/pixels";
import { tile } from "./interior";
import { wings } from "./ranks";
import type { Game } from "./game";
import { emblem } from "./growthArt";
const palettes = [
  ["#205180", "#215485", "#4b88b0"],
  ["#885135", "#975d3a", "#cd9456"],
  ["#82a5b9", "#b1ced3", "#f4ffff"],
  ["#0f555a", "#257b76", "#56cfa9"],
  ["#382e60", "#514f8a", "#b997e9"],
  ["#9b4855", "#b4515b", "#ffcb7d"],
];
export function paving(
  c: C,
  x: number,
  y: number,
  k: number,
  wing: number,
  n: number,
) {
  const p = palettes[k],
    w = wings[wing];
  box(c, x, y, 26, 26, k === 1 ? "#63351f" : "#193552");
  box(c, x, y, 25, 25, p[((n % 2) + 2) % 2]);
  box(c, x, y, 25, 1, p[2]);
  box(c, x, y + 1, 1, 23, p[2] + "6c");
  if (k === 0) {
    box(c, x + 2, y + 1, 21, 1, "#aef5ff35");
    box(c, x + 2, y + 22, 22, 2, "#0a294028");
    box(c, x + 5, y + 6, 8, 1, "#96cffe17");
  }
  if (k === 0 && wing) box(c, x, y, 25, 25, w.dark + "94");
  if (k === 1)
    for (let j = 0; j < 3; j++) {
      box(c, x, y + j * 8, 26, 1, "#573c34");
      box(c, x + 2 + ((n + j) % 6), y + j * 8 + 3, 13, 1, "#ffca8166");
      box(c, x + 3, y + 2 + j * 8, 1, 1, cream);
    }
  else if (k > 2 || (!k && n % 7 === 0)) {
    const col = k ? p[2] : w.light;
    for (let i = -3; i <= 3; i++)
      box(c, x + 10 + Math.abs(i), y + 13 + i, 7 - 2 * Math.abs(i), 1, col);
    if (k === 5)
      for (const a of [3, 19])
        for (const b of [3, 19]) step(c, x + a, y + b, 4, 4, cream, 1);
  } else box(c, x + 2, y + 2, 2, 2, p[2]);
}
export function objectArt(
  c: C,
  k: number,
  x: number,
  y: number,
  t: number,
  w: number,
) {
  const theme = wings[w];
  c.save();
  c.translate(Math.round(x), Math.round(y));
  c.scale(2, 2);
  const b = (x: number, y: number, a: number, h: number, col: string) =>
    box(c, x, y, a, h, col);
  step(
    c,
    k < 3 || k > 5 ? -8 : -18,
    -2,
    k < 3 || k > 5 ? 16 : 36,
    5,
    "#06173577",
  );
  if (k < 3) {
    for (let j = 0; j < 9; j++) {
      const a = (j - 4) * 0.38 + Math.sin(t * 1.9 + j) * 0.07;
      for (let m = 0; m < 9; m++) {
        const X = Math.round(Math.sin(a) * m * (k === 0 ? 1.32 : 1)),
          Y =
            -7 -
            Math.round(
              (k === 0 ? 2.5 : 1.88) * m +
                (1 - Math.cos(a)) * -12 -
                m * m * 0.034,
            );
        b(X - 2, Y, 4, 3, "#094348");
        b(X - 1, Y, 3, 2, j % 2 ? "#169472" : "#32bb81");
        b(X, Y, 1, 1, "#bded76");
      }
    }
    if (k === 1)
      for (const [a, d] of [
        [-5, -13],
        [4, -12],
        [0, -17],
      ]) {
        disk(c, a, d, 4, "#823b73");
        disk(c, a, d - 1, 3, theme.light);
        b(a - 2, d - 2, 2, 2, cream);
        b(a + 1, d, 2, 1, brass);
      }
    step(c, -6, -8, 12, 9, ink);
    b(-4, -6, 8, 6, "#b96539");
    b(-3, -5, 2, 4, brass);
    b(-6, -8, 12, 2, cream);
    b(-6, -6, 12, 1, "#f2a345");
  } else if (k < 6) {
    for (const a of [-15, 12]) {
      b(a, -9, 3, 10, ink);
      b(a, -5, 2, 5, brass);
    }
    step(c, -18, -14, 36, 12, ink);
    for (let j = 0; j < 3; j++) {
      b(-16, -13 + j * 3, 32, 2, k === 4 ? theme.dark : "#b15e38");
      b(-16, -13 + j * 3, 32, 1, k === 4 ? theme.light : "#ffbc6e");
    }
    b(-18, -6, 36, 4, "#603e38");
    b(-16, -6, 32, 2, k === 3 ? "#ffba65" : theme.light);
    for (const a of [-17, 14]) {
      b(a, -8, 3, 5, ink);
      b(a, -9, 3, 2, brass);
      if (k === 5) disk(c, a + 1, -12, 3, "#5bca72");
    }
  } else {
    const tint = [brass, "#ffa0ec", theme.light][k - 6];
    step(c, -5, -3, 10, 4, ink, 1);
    b(-3, -3, 6, 1, brass);
    b(-1, -19, 3, 16, ink);
    b(0, -19, 1, 15, brass);
    halo(c, 0, -21, 27, tint + "68");
    disk(c, 0, -21, 7, ink);
    disk(c, 0, -21, 6, tint);
    disk(c, -1, -22, 4, cream);
    if (k === 6) {
      b(-7, -27, 14, 2, ink);
      b(-3, -29, 6, 2, brass);
      b(-4, -26, 1, 11, "#b66d36");
      b(3, -26, 1, 11, "#b66d36");
    }
    if (k === 7)
      for (let j = -2; j <= 2; j++)
        b(j * 2, -17, 1, 5 + Math.round(2 * Math.sin(t * 3 + j)), tint);
    if (k === 8) emblem(c, w, 0, -21, 0.9);
    halo(c, 0, -21, 15 + Math.sin(t * 2), tint + "77");
  }
  c.restore();
}
export function interior(c: C, g: Game, bg: HTMLImageElement) {
  const h = g.hall,
    room = g.designer.room,
    w = wings[h.wing],
    t = g.time;
  for (let y = 0; y < 638 + h.extra; y += 300)
    for (const side of [0, 1])
      c.drawImage(
        bg,
        side ? bg.width * 0.92 : 0,
        bg.height * 0.29,
        bg.width * 0.08,
        bg.height * 0.4,
        side ? 788 : 0,
        y,
        33,
        300,
      );
  for (let j = 0; j < h.lastRow + 7; j++) {
    const y = 209 + j * 26;
    if (
      !h.camera.overview &&
      (y + 26 < h.camera.offset || y > 640 + h.camera.offset)
    )
      continue;
    for (let i = 0; i < 29; i++)
      paving(
        c,
        33 + i * 26,
        y,
        room.tiles[tile(i, j)] ?? room.base,
        h.wing,
        i + 5 * j,
      );
  }
  for (let x = 33; x < 787; x += 52) {
    const wave = 6 * Math.sin(t + x);
    box(c, x, 204 + wave, 42, 3, "#78faff4a");
    halo(c, x, 212 + wave, 69, "#58f5ff34");
  }
  for (const x of [30, 788]) {
    box(c, x, 191, 3, 450 + h.extra, brass);
    box(c, x, 193, 1, 450 + h.extra, cream);
  }
  for (let j = 0; j <= h.extra / 130; j++) {
    const y = 361 + j * 130;
    if (!room.base && j === 0 && !Object.keys(room.tiles).length) {
      disk(c, 410, y, 42, "#08275299");
      disk(c, 410, y, 39, w.light + "88");
      disk(c, 410, y, 37, w.dark);
      disk(c, 410, y, 31, "#112c50");
      emblem(c, h.wing, 410, y, 4);
    }
  }
  for (const x of [349, 514]) {
    step(c, x - 21, 482 + h.extra, 42, 161, ink, 5);
    box(c, x - 18, 486 + h.extra, 36, 154, x === 349 ? "#8a3652" : "#136a71");
    for (const a of [-15, 15]) box(c, x + a, 487 + h.extra, 1, 152, brass);
    label(c, x === 349 ? "入" : "出", x, 558 + h.extra, 18, cream);
  }
  for (const x of [65, 149, 650, 745]) {
    objectArt(c, (h.wing + x) % 3, x, 573 + h.extra, t, h.wing);
  }
  for (const x of [105, 695])
    objectArt(c, 6 + (h.wing % 3), x, 565 + h.extra, t, h.wing);
  for (let x = 27; x <= 805; x += 13) box(c, x, 195, 7, 2, brass);
  if (g.designer.open)
    for (let j = 0; j < h.lastRow; j++)
      for (let i = 0; i < 29; i++)
        box(c, 33 + i * 26, 209 + j * 26, 24, 24, "#bef9fa1a");
}
