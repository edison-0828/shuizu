import { bed } from "./biomes";
import {
  type C,
  box,
  disk,
  step,
  line,
  shape,
  ink,
  cream,
  halo,
  label,
} from "./pixels";
import { type Prize, quality, ranks } from "./prize";
import { type Fish } from "../shoal";
import { paintFish } from "../fishArt";
import { sampleSwim } from "../swim";
import { baseId, entries, total, morphName, kinds } from "../catalog";
import { ornament } from "../reefArt";
import { ease } from "./duel";
const { sin, cos, PI } = Math;
const sea = new Image();
sea.src = "assets/panorama.png";
export const hues = ["#bde6f1", "#56ffcd", "#59cfff", "#e2a1ff", "#ffcd54"];
const enamel = ["#154566", "#075259", "#103f87", "#48247a", "#52294a"];
const gold = "#ffcc65",
  navy = "#092346";
export function spark(c: C, x: number, y: number, r: number, color: string) {
  x = Math.round(x);
  y = Math.round(y);
  r = Math.round(r);
  if (r < 1) return;
  box(c, x - 1, y - r, 2, 2 * r, color);
  box(c, x - r * 0.7, y - 1, r * 1.4, 2, color);
  if (r > 4) box(c, x - 2, y - 2, 4, 4, cream);
}
function jewel(c: C, x: number, y: number, r: number, col: string) {
  shape(c, col, [x, y - r, x + r, y, x, y + r, x - r, y], 1.5);
  shape(c, "#ffffff97", [x - r + 1, y, x, y - r + 1, x, y]);
  shape(c, "#0e194556", [x, y, x + r - 1, y, x, y + r - 1]);
  box(c, x - 1, y - 2, 2, 2, cream);
}
export function frame(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  col: string,
  fill: string,
) {
  for (const [i, s] of [ink, "#ac6939", cream, col, ink, fill].entries()) {
    const d = [0, 2, 4, 5, 7, 9][i];
    step(c, x + d, y + d, w - 2 * d, h - 2 * d, s, Math.max(2, 11 - d));
  }
  for (const u of [-1, 1])
    for (const v of [-1, 1]) {
      c.save();
      c.translate(u === 1 ? x : x + w, v === 1 ? y : y + h);
      c.scale(u, v);
      line(c, gold, 2, 5, 37, 15, 27, 15, 15, 27, 15, 37, 5);
      jewel(c, 14, 14, 7, col);
      box(c, 5, 35, 3, 15, cream);
      box(c, 35, 5, 15, 3, cream);
      c.restore();
    }
}
export function reverse(c: C, t: number) {
  frame(c, 52, 100, 301, 452, gold, "#0e4163");
  c.save();
  c.translate(202, 322);
  for (let j = -8; j <= 8; j++)
    for (let i = -5; i <= 5; i++) {
      const x = i * 24 + (j % 2) * 12,
        y = j * 24;
      if (Math.abs(x) > 128) continue;
      line(
        c,
        "#1b5770",
        1,
        x - 11,
        y,
        x,
        y - 10,
        x + 11,
        y,
        x,
        y + 10,
        x - 11,
        y,
      );
      disk(c, x, y, 1, "#25849a");
    }
  for (const r of [110, 103, 87, 82]) {
    c.beginPath();
    c.arc(0, 0, r, 0, PI * 2);
    c.strokeStyle = r % 2 ? gold : "#63d4ce";
    c.lineWidth = 2;
    c.stroke();
  }
  for (let i = 0; i < 32; i++) {
    const a = (i * PI) / 16 + t * 0.39;
    jewel(
      c,
      95 * cos(a),
      95 * sin(a),
      i % 4 === 0 ? 8 : 3,
      i % 4 === 0 ? gold : "#53e2ed",
    );
  }
  halo(c, 0, 0, 88, "#3fe7eeab");
  // Scallop with fluted ribs around a rising pearl.
  for (let i = -5; i <= 5; i++) {
    c.save();
    c.translate(0, 36);
    c.rotate(i * 0.2);
    step(c, -10, -94 + Math.abs(i) * 4, 20, 93 - Math.abs(i) * 4, "#9d5a36", 6);
    step(c, -8, -93 + Math.abs(i) * 4, 16, 91 - Math.abs(i) * 4, gold, 5);
    box(c, -6, -86 + Math.abs(i) * 4, 4, 53, cream);
    c.restore();
  }
  disk(c, 0, 4, 24, navy);
  disk(c, 0, 4, 21, "#51bcd1");
  disk(c, 0, 0, 17, "#ccfff5");
  disk(c, -6, -6, 6, "white");
  spark(c, 12, -11, 8, cream);
  for (const v of [-1, 1]) {
    jewel(c, 0, 149 * v, 12, gold);
    for (const u of [-1, 1]) line(c, gold, 2, u * 16, 149 * v, u * 72, 149 * v);
  }
  c.restore();
}
export function portrait(
  c: C,
  f: Fish,
  id: number,
  t: number,
  x: number,
  y: number,
  size: number,
) {
  f.k = id;
  f.pitch = 0.045 * sin(t * 1.87);
  f.effort = 0.38;
  sampleSwim(f, t, 1, 2);
  paintFish(c, f, x, y, size);
}
export function face(
  c: C,
  p: Prize,
  f: Fish,
  t: number,
  a: number,
  record: boolean,
  first: boolean,
) {
  const rank = quality(p.score),
    col = hues[rank],
    rare = p.id >= total,
    k = baseId(p.id),
    e = entries[k];
  const bloom = rare ? ease((a - 0.33) / 0.38) : 1;
  frame(c, 52, 100, 301, 452, col, enamel[rank]);
  // Foil is clipped to the enamel. Staggered facets catch a moving band of light.
  if (rank >= 2) {
    c.save();
    c.beginPath();
    c.rect(62, 110, 281, 432);
    c.clip();
    const glaze = c.createLinearGradient(64, 540, 340, 114);
    glaze.addColorStop(0, "#080f37cc");
    glaze.addColorStop(0.36, col + "33");
    glaze.addColorStop(0.59, "#050d37aa");
    glaze.addColorStop(1, col + "4f");
    c.fillStyle = glaze;
    c.fillRect(62, 110, 281, 432);
    for (let i = 0; i < 13; i++) {
      const x = 62 + i * 23;
      shape(c, i % 2 ? "#ffffff0b" : "#0008321c", [
        x,
        110,
        x + 23,
        110,
        x + 11,
        151,
      ]);
      shape(c, i % 2 ? "#ffffff0b" : "#0008321c", [
        x,
        350,
        x + 23,
        350,
        x + 11,
        396,
      ]);
    }
    const u = ((t * 88) % 580) - 90;
    for (const j of [0, 15, 24])
      shape(c, j ? "#fff6c129" : "#fff6c143", [
        u + j,
        110,
        u + j + 7,
        110,
        u + j - 95,
        542,
        u + j - 102,
        542,
      ]);
    c.restore();
    for (const v of [-1, 1]) {
      c.save();
      c.translate(202, 372);
      c.scale(v, 1);
      for (let j = 0; j < 4; j++) {
        const x = 91 + 10 * j;
        line(c, col, 1.4, x, -4, x + 4, 0, x, 4);
      }
      jewel(c, 135, 0, 5, col);
      for (const y of [-152, -118, -82]) jewel(c, 144, y, 4, col);
      const q = (t * 0.25 + (v === 1 ? 0.5 : 0)) % 1;
      spark(c, 145, -251 + 405 * q, 7, cream);
      c.restore();
    }
  }
  step(c, 65, 152, 275, 197, ink, 4);
  c.save();
  c.beginPath();
  c.rect(68, 155, 269, 191);
  c.clip();
  if (p.zone) c.drawImage(bed(p.zone), 0, 0, 405, 389, 68, 155, 269, 191);
  else if (sea.naturalWidth) c.drawImage(sea, 68, 155, 269, 191);
  box(c, 68, 155, 269, 191, "#00194345");
  halo(c, 202, 247, 144, col + "87");
  for (let i = 0; i < 9; i++) {
    const x = 36 + 43 * i + 14 * sin(i + t * 0.64);
    shape(c, "#ddfff523", [x, 155, x + 7, 155, x - 22, 346, x - 48, 346]);
  }
  for (const s of [-1, 1]) {
    const x = 202 + s * 122;
    ornament(c, 1, x, 357, 0.88, t);
    ornament(c, p.zone === 2 ? 4 : 0, x - s * 15, 354, 0.64, t);
    ornament(c, 2, x - s * 36, 360, 0.7, t);
  }
  for (let i = 0; i < 23; i++) {
    const x = 73 + ((i * 87) % 254) + 4 * sin(i + t),
      y = 350 - ((i * 31 + t * 18) % 202);
    c.beginPath();
    c.arc(x, y, 1 + (i % 3), 0, 2 * PI);
    c.strokeStyle = "#cafaff9a";
    c.lineWidth = 1;
    c.stroke();
  }
  // A travelling wipe reveals the actual colour morph over the original skin.
  const draw = (id: number) =>
    portrait(
      c,
      f,
      id,
      t,
      212 + 7 * sin(t * 1.4),
      245 + 6 * sin(t * 2),
      k >= 12
        ? 3.53
        : k === 6
          ? 3.08
          : k === 8
            ? 3.2
            : k === 10
              ? 3.35
              : k === 4
                ? 3.58
                : 4.05,
    );
  if (bloom < 1) draw(k);
  if (bloom > 0) {
    c.save();
    c.beginPath();
    c.rect(68, 155, 269 * bloom, 191);
    c.clip();
    draw(p.id);
    c.restore();
  }
  if (rare && bloom > 0 && bloom < 1) {
    const x = 68 + bloom * 269;
    halo(c, x, 241, 99, "#fff2a4e6");
    box(c, x, 155, 3, 191, cream);
  }
  if (rare || p.species >= 350) {
    for (let i = 0; i < 14; i++)
      spark(
        c,
        85 + ((i * 71) % 232),
        172 + ((i * 41) % 148),
        3 + 4 * sin(t * 4 + i * 14),
        rare ? gold : cream,
      );
  }
  c.restore();
  for (let i = 0; i < rank + 1; i++)
    jewel(c, 202 + 20 * (i - rank / 2), 155, 7, col);
  label(c, ranks[rank], 202, 129, 20, col);
  for (let u of [-1, 1]) {
    line(c, col, 1.5, 202 + u * 36, 128, 202 + u * 91, 128);
    jewel(c, 202 + u * 98, 128, 5, gold);
  }
  if (p.species >= 350) {
    step(c, 76, 165, 70, 22, navy);
    label(c, "稀有物种", 111, 177, 13, gold);
  }
  if (rare && bloom > 0.55) {
    step(c, 247, 165, 82, 22, "#632166");
    label(c, morphName(p.id), 288, 177, 14, "#fff1ac");
  }
  const name = rare && bloom > 0.55 ? kinds[p.id] : e.name;
  label(c, name, 202, 372, 23, cream);
  step(c, 71, 395, 263, 118, "#061d40", 5);
  const n = Math.round(ease((a - (rare ? 0.58 : 0.12)) / 0.84) * p.score);
  label(c, "评分", 117, 424, 15, "#b2dbec");
  label(c, String(n), 199, 423, 36, col);
  label(c, "/ 1000", 279, 426, 16, cream);
  box(c, 84, 448, 237, 5, "#274262");
  box(c, 84, 448, (237 * n) / 1000, 5, col);
  [p.species, p.colour, p.form, p.skill].forEach((v, i) => {
    const x = 113 + 60 * i;
    label(c, ["物种", "花色", "品相", "钓技"][i], x, 471, 13, "#a5d1e7");
    label(c, String(v), x, 494, 17, cream);
  });
  label(
    c,
    first ? "图鉴新收录" : record ? "刷新最高分" : "图鉴已收录",
    202,
    527,
    14,
    cream,
  );
  for (const u of [-1, 1]) spark(c, 202 + u * 69, 527, 6, col);
}
