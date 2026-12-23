import type { Game } from "./game";
import { kinds } from "./catalog";
import { Fish } from "./shoal";
import { frame, portrait, spark } from "./fishing/cardArt";
import {
  box,
  step,
  shape,
  line,
  halo,
  label,
  cream,
  ink,
  type C,
} from "./fishing/pixels";
const gold = "#ffd166",
  aqua = "#71f6d6",
  navy = "#0a2446";
const models = kinds.map((k, i) => new Fish(i, 0, 0, 1));
export function stars(g: Game) {
  return g.hall.rep.display.tanks
    .flatMap((tank, i) =>
      tank.fish.filter((v) => v.points).map((v) => ({ ...v, tank: i })),
    )
    .sort((a, b) => b.points - a.points || b.score - a.score);
}
export function crest(c: C, x: number, y: number, t: number) {
  c.save();
  c.translate(x, y);
  shape(c, gold, [-8, -4, -4, -1, 0, -7, 4, -1, 8, -4, 6, 4, -6, 4], 1.4);
  box(c, -6, 2, 12, 1, cream);
  box(c, -5, 4, 10, 1, "#d66b25");
  box(c, -1, -2, 3, 3, "#ed614d");
  spark(c, 4, -4, 2 + 2 * Math.sin(t * 4), cream);
  c.restore();
}
export function placard(c: C, value: number, t: number) {
  halo(c, 0, -91, 44, "#ffca5546");
  step(c, -34, -108, 68, 24, ink, 4);
  step(c, -32, -106, 64, 19, gold, 3);
  step(c, -31, -105, 62, 17, "#70304c", 3);
  crest(c, -19, -96, t);
  label(c, "+" + value, 9, -96, 13, cream);
  const x = 38 * Math.sin(t * 1.14);
  spark(c, x, -84, 4, gold);
}

export function publicity(c: C, g: Game) {
  for (const f of g.hall.flashes) {
    const q = Math.min(1, f.age),
      x = f.x + (67 - f.x) * q * q,
      y = (f.y - g.hall.camera.offset) * (1 - q) + 29 * q - 72 * q * (1 - q);
    c.save();
    c.globalAlpha = Math.min(1, f.age * 10, (1 - q) * 7);
    for (let i = 1; i <= 3; i++)
      spark(c, x + 6 * Math.sin(i + q * 6), y + i * 7, 5 - i, gold);
    if (f.gain) {
      step(c, x - 16, y - 10, 36, 20, ink, 4);
      step(c, x - 14, y - 8, 32, 16, "#9b3654", 3);
      label(c, "+" + f.gain, x + 3, y, 13, cream);
    } else spark(c, x, y, 7, cream);
    c.restore();
  }
}
export function showReport(c: C, g: Game) {
  const h = g.hall,
    r = h.rep,
    s = g.save,
    t = g.time;
  c.save();
  box(c, 0, 0, 405, 720, "#05142bc9");
  frame(c, 13, 30, 379, 653, gold, "#103559");
  label(c, "我的水族世界", 202, 70, 23, cream);
  step(c, 314, 53, 57, 33, navy, 4);
  label(c, "关闭", 343, 70, 14, aqua);
  step(c, 31, 99, 343, 116, navy, 5);
  crest(c, 55, 124, t);
  label(c, "人气", 87, 124, 16, cream);
  label(c, "" + r.value, 140, 122, 25, gold);
  label(
    c,
    "客流速度 +" + Math.round((r.flow - 1) * 100) + "%",
    297,
    124,
    15,
    aqua,
  );
  for (let i = 0; i < 25; i++) {
    const x = 47 + i * 12.5;
    box(c, x, 147, 10, 11, "#254c6b");
    const w = Math.min(1, Math.max(0, (r.value - i * 4) / 4)) * 10;
    box(c, x, 147, w, 11, i < 15 ? "#29d8b6" : "#ffbb43");
    box(c, x, 147, w, 3, cream);
  }
  label(
    c,
    "展鱼 " +
      r.display.appeal +
      "  ·  装修 " +
      r.decor.popularity +
      "  ·  热度 " +
      (r.buzz + r.decorHeat) +
      "  ·  上限 100",
    202,
    185,
    14,
    cream,
  );
  label(c, "门票 " + h.price + " 金", 97, 241, 19, gold);
  label(
    c,
    "基础 " + r.base + " + 装修 " + r.decor.fee + " + 人气 " + r.premium,
    263,
    241,
    13,
    cream,
  );
  step(c, 31, 266, 343, 61, navy, 4);
  const watching = g.halls
    .flatMap((a) => a.guests)
    .filter((v) => v.phase === "watch" || v.phase === "photo").length;
  [
    [watching, "围观中"],
    [s.starPhotos, "明星照"],
    [s.premium + " 金", "累计人气加成"],
  ].forEach(([value, title], i) => {
    const x = [82, 186, 303][i];
    label(c, String(value), x, 286, 17, i === 2 ? gold : aqua);
    label(c, String(title), x, 310, 12, cream);
  });
  label(c, "明星鱼榜", 202, 354, 18, gold);
  for (const d of [-1, 1]) {
    line(c, "#67c1bf", 1, 202 + 55 * d, 354, 202 + 133 * d, 354);
    spark(c, 202 + 134 * d, 354, 5, gold);
  }
  const top = stars(g).slice(0, 3);
  for (const [i, v] of top.entries()) {
    const y = 377 + i * 75;
    step(c, 31, y, 343, 69, navy, 5);
    step(c, 34, y + 2, 337, 64, i ? "#17476b" : "#305077", 4);
    portrait(
      c,
      models[v.id],
      v.id,
      t + i,
      79,
      y + 34,
      v.id % 12 === 6 ? 1.07 : 1.29,
    );
    label(
      c,
      kinds[v.id] + (v.score ? "  " + v.score + "分" : ""),
      211,
      y + 21,
      14,
      cream,
    );
    const reasons = [
      v.species ? "珍稀 +12" : "",
      v.colour ? "花色 +16" : "",
      v.grade ? "评分 +" + v.grade : "",
    ].filter(Boolean);
    label(
      c,
      reasons.join("  "),
      210,
      y + 47,
      reasons.length === 3 ? 11 : 12,
      aqua,
    );
    label(c, "+" + v.points, 337, y + 21, 17, gold);
    label(c, v.tank + 1 + " 缸 ›", 337, y + 47, 12, cream);
  }
  if (!top.length) {
    halo(c, 202, 416, 61, "#28cde876");
    portrait(c, models[13], 13, t, 212, 412 + Math.sin(t * 1.7) * 4, 1.73);
    spark(c, 152, 397, 6, gold);
    spark(c, 258, 421, 5, aqua);
  }
  if (top.length < 3) {
    const y = [468, 503, 540][top.length];
    label(c, "展出稀有物种、稀有花色或 640 分以上的鱼", 202, y + 8, 14, cream);
    label(
      c,
      "稀有物种 +12  ·  稀有花色 +16  ·  评分 +6 至 24",
      202,
      y + 33,
      13,
      aqua,
    );
    if (top.length < 2)
      label(
        c,
        "每满 20 人气，门票加 1 金，最多加 5 金",
        202,
        y + 62,
        12,
        cream,
      );
  }
  label(c, "明星照每张 +2 热度，上限 15，每 8 秒减 1", 202, 625, 13, cream);
  label(c, "在展物种、数量和有鱼的展缸等级共同提升票价", 202, 649, 12, aqua);
  c.restore();
}
