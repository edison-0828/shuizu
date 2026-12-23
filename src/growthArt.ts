import { expansionCost } from "./economy";
import { milestones, slots, extensions } from "./expansion";
import type { Game } from "./game";
import {
  type C,
  box,
  step,
  disk,
  halo,
  label,
  ink,
  cream,
  brass,
} from "./fishing/pixels";
import { wings, wingOf, threshold, prize, maxRank, rankBonus } from "./ranks";
const mint = "#86f8ed",
  sea = "#10355a";
const motifs = [
  [
    "....o....",
    "...o.o...",
    "....o....",
    ".........",
    "o..###..o",
    ".#######.",
    "..#####..",
    "...###...",
    "....#....",
  ],
  [
    "....#....",
    ".#..#..#.",
    ".#.##..#.",
    "##..#.##.",
    "..###.#.#",
    "....####.",
    "..#.#....",
    "...##....",
    "..####...",
  ],
  [
    "......##.",
    ".##..##..",
    "..##.#...",
    "....##.##",
    "##..#.##.",
    ".##.##...",
    "..###.##.",
    "....###..",
    "...##....",
  ],
  [
    "...###...",
    "..#####..",
    ".##oo###.",
    "#########",
    ".##.#.##.",
    ".#..#..#.",
    "..#..#.#.",
    ".#..#...#",
    "....#....",
  ],
  [
    "....o....",
    "..#####..",
    ".#######.",
    "#########",
    ".........",
    ".#..#..#.",
    ".#..#..#.",
    ".#..#..#.",
    "#########",
  ],
  [
    "....o....",
    "....#....",
    ".o.###.o.",
    "..#####..",
    "###ooo###",
    "..#####..",
    ".o.###.o.",
    "....#....",
    "....o....",
  ],
];
export function emblem(c: C, i: number, x: number, y: number, k: number) {
  const w = wings[i];
  motifs[i].forEach((row, j) =>
    [...row].forEach((v, a) => {
      if (v === ".") return;
      const X = x + (a - 4.5) * k,
        Y = y + (j - 4.5) * k;
      box(c, X, Y + k * 0.55, k, k, w.dark);
      box(c, X, Y, k, k, v === "o" ? cream : w.light);
      box(c, X, Y, k, 0.28 * k, "#ffffff99");
    }),
  );
}
function panel(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  fill = sea,
  rim = "#4986a2",
) {
  step(c, x, y + 3, w, h, ink, 5);
  step(c, x, y, w, h, ink, 5);
  step(c, x + 2, y + 2, w - 4, h - 4, rim, 4);
  step(c, x + 4, y + 4, w - 8, h - 8, fill, 3);
  box(c, x + 8, y + 2, w - 16, 1, "#fffcdc73");
}
function sparkle(c: C, x: number, y: number, r: number, col: string) {
  box(c, x - r, y - 1, r * 2, 2, col);
  box(c, x - 1, y - r, 2, r * 2, col);
  box(c, x - 1.5, y - 1.5, 3, 3, cream);
}
export function crest(c: C, i: number, t: number) {
  const w = wings[i];
  for (const d of [-1, 1]) {
    const x = d * 44;
    box(c, x - 2, -74, 4, 50, w.dark);
    box(c, x - 1, -74, 2, 50, w.light);
    for (let j = 0; j < 3; j++) step(c, x - 3, -72 + 19 * j, 6, 6, w.light, 2);
  }
  step(c, -43, -89, 86, 7, w.dark);
  box(c, -41, -89, 82, 2, w.light);
  for (let j = -3; j <= 3; j++) box(c, j * 11 - 2, -86, 5, 2, cream);
  disk(c, 0, -87, 10, ink);
  disk(c, 0, -87, 8, brass);
  disk(c, 0, -87, 7, sea);
  emblem(c, i, 0, -87, 1.25);
  halo(c, 0, -86, 20, w.light + "49");
  sparkle(c, 7, -91, 3 + Math.sin(t * 3), cream);
}
function meter(c: C, x: number, y: number, w: number, p: number) {
  step(c, x, y, w, 8, ink);
  if (p <= 0) return;
  const width = Math.ceil(w * p);
  box(c, x, y + 1, width, 6, "#16beae");
  box(c, x, y + 1, width, 2, mint);
  for (let n = 8; n < width; n += 10) box(c, x + n, y + 1, 1, 6, "#0636596a");
}
export function growthView(c: C, g: Game) {
  const a = g.growth,
    r = a.rank,
    t = g.time,
    w = g.hall.wing,
    ready = a.due && !a.shortage;
  if (!a.open) return;
  box(c, 0, 0, 405, 720, "#041128cc");
  const active = a.count - 1;
  if (a.celebrate >= 0) {
    const u = a.celebrate,
      b = wings[active],
      newHall = b.at === r;
    const rise = 1 - Math.exp(-6 * u) * Math.cos(u * 10);
    c.save();
    c.translate(202, 276);
    for (let n = 0; n < 20; n++) {
      c.rotate(Math.PI / 10);
      c.save();
      c.rotate(u * 0.16);
      for (let j = 1; j <= 10; j++)
        box(c, -j * 1.4, -j * 20, 2.8 * j, 20, "#ffe78212");
      c.restore();
    }
    halo(c, 0, 0, 200, "#ffc14280");
    c.scale(rise, rise);
    for (const d of [-1, 1])
      for (let j = 0; j < 4; j++) {
        const x = d * (70 + j * 10);
        step(c, x - 22, -20 - j * 13, 44, 14, j % 2 ? brass : "#ffdc81", 4);
      }
    for (const [rad, col] of [
      [85, ink],
      [81, "#bc6825"],
      [77, brass],
      [72, cream],
      [69, b.dark],
      [63, sea],
    ] as const)
      disk(c, 0, 0, rad, col);
    for (let n = 0; n < 24; n++)
      disk(
        c,
        73 * Math.cos((n * Math.PI) / 12),
        73 * Math.sin((n * Math.PI) / 12),
        2,
        cream,
      );
    emblem(c, active, 0, -22, 5);
    label(c, "Lv." + r, 0, 28, 32, cream);
    c.restore();
    for (let n = 0; n < 64; n++) {
      const x = (n * 127 + 8 * Math.sin(u * 4 + n)) % 405,
        y = (n * 79 + u * (68 + (n % 7) * 11)) % 720;
      box(c, x, y, 3 + (n % 5), 3, [brass, b.light, cream, "#ff8499"][n % 4]);
    }
    label(
      c,
      milestones.includes(r) ? "水族馆扩建完成" : "水族馆升级",
      202,
      136,
      29,
      cream,
    );
    panel(c, 39, 385, 327, 197, sea, brass);
    label(
      c,
      milestones.includes(r) ? "每厅 +7 缸位 · 每缸 +1 尾" : b.title,
      202,
      419,
      19,
      b.light,
    );
    label(
      c,
      (expansionCost(r) ? "扩建完成" : "金币 +" + prize(r)) +
        "   ·   等级票价 +" +
        rankBonus(r),
      202,
      456,
      15,
      cream,
    );
    label(
      c,
      newHall
        ? b.name + "  ·  获赠" + b.tank
        : milestones.includes(r)
          ? "全馆客流 +2.5%"
          : "下一座展厅  Lv." +
            wings[active + 1]?.at +
            " " +
            wings[active + 1]?.name,
      202,
      490,
      16,
      brass,
    );
    panel(c, 83, 515, 239, 47, brass, "#fff7b2");
    label(
      c,
      milestones.includes(r) ? "查看扩建全景  ›" : "继续经营  ›",
      202,
      539,
      17,
      ink,
    );
    return;
  }
  panel(c, 20, 46, 365, 621, "#0b2546", brass);
  label(c, "展厅与成长", 202, 75, 22, cream);
  label(c, "×", 354, 74, 24, mint);
  panel(c, 34, 98, 337, 105, sea);
  label(c, "Lv." + r + "  " + wings[active].title, 136, 124, 17, cream);
  label(
    c,
    r === maxRank
      ? "已满级"
      : a.due && !ready
        ? "待筹资"
        : ready
          ? "可升级 · " + a.xp + " XP"
          : a.xp + " / " + threshold(r + 1) + " XP",
    300,
    124,
    12,
    mint,
  );
  meter(c, 51, 145, 303, a.progress);
  label(c, "售票 +2 · 拍照 +1 · 新鱼卡 +24 · 育成每尾 +8", 202, 177, 12, cream);
  wings.forEach((b, i) => {
    const y = 222 + i * 55,
      on = i === w,
      unlocked = i < a.count;
    panel(
      c,
      34,
      y,
      337,
      50,
      on ? b.dark : unlocked ? sea : "#112744",
      on ? brass : unlocked ? b.light : "#32516b",
    );
    emblem(c, i, 62, y + 24, 2.8);
    label(c, b.name, 144, y + 17, 15, unlocked ? cream : "#bdd1db");
    label(c, b.tank, 144, y + 35, 11, b.light);
    const count = g.save.tanks.filter((v) => wingOf(v) === i).length;
    label(
      c,
      unlocked
        ? count + "/" + slots(r) + " 缸   " + (on ? "当前" : "进入 ›")
        : "Lv." + b.at + " 开放",
      300,
      y + 25,
      14,
      on ? cream : unlocked ? mint : "#9eb4ca",
    );
  });
  label(
    c,
    "单缸 " +
      (3 + extensions(r)) +
      "–" +
      (5 + extensions(r)) +
      " 尾  ·  " +
      (r === 30
        ? "全馆扩建完成"
        : "Lv." + milestones[extensions(r)] + " 扩建 +7 缸位 / 每缸 +1 尾"),
    202,
    565,
    13,
    mint,
  );
  panel(c, 48, 586, 309, 48, ready ? brass : sea, ready ? cream : mint);
  label(
    c,
    ready
      ? a.cost
        ? "支付 " + a.cost + " 金 · 扩建至 Lv." + (r + 1)
        : "升至 Lv." + (r + 1) + "   领取 " + prize(r + 1) + " 金"
      : r === maxRank
        ? "已满级 · 返回展厅"
        : a.due
          ? "返回经营 · 还差 " + a.shortage + " 金"
          : "继续经营 · 还差 " + (threshold(r + 1) - a.xp) + " XP",
    202,
    610,
    16,
    ready ? ink : cream,
  );
  label(
    c,
    r === maxRank
      ? "建缸 +18 XP  ·  展缸升级 +12 XP"
      : "Lv." +
          milestones[extensions(r)] +
          " 扩建需 " +
          expansionCost(milestones[extensions(r)]) +
          " 金  ·  持有 " +
          g.save.coins +
          " 金",
    202,
    650,
    11,
    "#b4d1da",
  );
}
