import { sceneryHeatLimit } from "./economy";
import type { Game } from "./game";
import { interiors } from "./ambienceScore";
import { screenFit } from "./viewport";
import { type C, step, box, label, cream, brass, ink } from "./fishing/pixels";
import { wings } from "./ranks";
const mint = "#8ff4df";
function board(c: C, x: number, y: number, w: number, h: number) {
  step(c, x, y, w, h, ink, 6);
  step(c, x + 2, y + 2, w - 4, h - 4, "#56adc2", 5);
  step(c, x + 4, y + 4, w - 8, h - 8, "#0b2c4af5", 4);
}
export function previewScore(c: C, g: Game) {
  const d = interiors(g.save),
    r = d.rooms[g.hall.wing],
    mid = screenFit.width / 2;
  board(c, mid - 314, 66, 628, 67);
  label(c, "本厅美观 " + r.score + " / 100", mid - 207, 88, 19, brass);
  label(c, "全馆装修人气 +" + d.popularity, mid, 88, 18, mint);
  label(c, "全馆票价 +" + d.fee + " 金", mid + 207, 88, 18, cream);
  label(
    c,
    "地板 " +
      r.flooring +
      "    绿植 " +
      r.greenery +
      "    座椅 " +
      r.comfort +
      "    灯光 " +
      r.lighting +
      "    搭配 " +
      r.harmony +
      "    ·    植物旁放灯可加分",
    mid,
    115,
    15,
    cream,
  );
}
export function interiorReport(c: C, g: Game) {
  const h = g.hall,
    rep = h.rep,
    s = g.save,
    mid = screenFit.width / 2,
    r = rep.decor.rooms[h.wing];
  const x = mid - 562,
    b = mid + 224;
  board(c, x, 102, 338, 514);
  board(c, b, 102, 338, 514);
  label(c, wings[h.wing].name + " · 装修", x + 169, 145, 24, cream);
  label(c, "美观  " + r.score + " / 100", x + 169, 197, 25, brass);
  const values = [r.flooring, r.greenery, r.comfort, r.lighting, r.harmony];
  ["地板", "绿植", "座椅", "灯光", "搭配"].forEach((name, i) => {
    const y = 253 + 46 * i,
      cap = [16, 18, 18, 18, 30][i];
    label(c, name, x + 51, y, 18, cream);
    step(c, x + 84, y - 7, 147, 14, ink);
    box(c, x + 86, y - 5, (143 * values[i]) / cap, 10, i === 4 ? brass : mint);
    label(c, values[i] + " / " + cap, x + 278, y, 16, mint);
  });
  label(
    c,
    "全馆美观 " + rep.decor.points + " · 80 分起加价",
    x + 169,
    498,
    18,
    brass,
  );
  label(c, "80 / 200 / 400 / 600 分各加 1 金", x + 169, 544, 16, cream);
  label(c, "搭配多种款式，留出座椅前方通道", x + 169, 578, 16, cream);
  label(c, "全馆 · 装修收益", b + 169, 145, 24, cream);
  const counts = g.halls.reduce(
    (sum, a) => sum + a.guests.filter((v) => v.phase === "rest").length,
    0,
  );
  [
    ["休息中", counts + " 人"],
    ["累计休息", s.rests + " 人次"],
    ["造景照片", s.scenePhotos + " 张"],
    ["造景热度", rep.decorHeat + " / " + sceneryHeatLimit],
    ["装修票价", "+" + rep.decor.fee + " 金"],
    ["含人气加成", "+" + rep.decorExtra + " 金 / 票"],
  ].forEach(([name, value], i) => {
    const y = 202 + i * 44;
    label(c, name, b + 81, y, 18, cream);
    label(c, value, b + 244, y, 18, mint);
  });
  step(c, b + 22, 458, 294, 87, ink, 5);
  label(c, "装修累计增收", b + 169, 481, 17, cream);
  label(c, s.decorIncome + " 金", b + 169, 516, 24, brass);
  label(c, "造景照热度 +1，每 10 秒减 1", b + 169, 578, 16, cream);
}
