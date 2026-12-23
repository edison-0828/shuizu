import type { Game } from "../game";
import { type C, box, step, label, brass, cream, ink } from "../fishing/pixels";
import {
  accents,
  baseId,
  entries,
  kinds,
  morphOf,
  morphName,
  seas,
  total,
} from "../catalog";
import { screenFit } from "../viewport";
import { sampleSwim } from "../swim";
import { paintFish } from "../fishArt";
import { quality, ranks } from "../fishing/prize";
import { bottomDweller } from "./registry";
import { light } from "../ocean";
const blue = "#103757",
  mint = "#89ebdf",
  muted = "#97bcd3";
const serial = (id: number) => "#" + String(id).padStart(4, "0");
function date(ms: number) {
  const d = new Date(ms);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join(".");
}
export function archiveView(c: C, g: Game, bg: HTMLImageElement) {
  const a = g.atlas.archive,
    t = g.time,
    item = a.selected;
  const location = (uid: number) =>
    a.slots.has(uid) ? "展缸 " + (a.slots.get(uid)! + 1) : "暂养箱";
  c.save();
  c.translate(screenFit.width / 2 - 540, 0);
  function plate(
    x: number,
    y: number,
    w: number,
    h: number,
    fill: string,
    border: string,
  ) {
    step(c, x, y, w, h, border, 7);
    step(c, x + 2, y + 2, w - 4, h - 4, fill, 5);
  }
  function button(x: number, y: number, w: number, str: string, on = false) {
    plate(x, y, w, 48, on ? brass : blue, on ? "#fff0b2" : "#427697");
    label(c, str, x + w / 2, y + 24, 19, on ? ink : cream);
  }
  plate(0, 26, 1080, 650, "#061e3b", brass);
  button(23, 48, 132, "‹ 图鉴");
  label(c, "个体档案", 540, 72, 30, cream);
  label(
    c,
    "馆藏  " + (g.save.individuals?.length ?? 0) + "  只",
    966,
    72,
    20,
    mint,
  );
  ["全部", "本物种", "在展", "暂养"].forEach((name, j) => {
    if (j === 1 && g.atlas.index === total) return;
    button(536 + j * 129, 123, 122, name, j === a.filter);
  });
  a.items.slice(a.page * 6, a.page * 6 + 6).forEach((b, i) => {
    const y = 188 + i * 68,
      active = i === a.row,
      tone = accents[morphOf(b.kind)];
    plate(
      536,
      y,
      510,
      60,
      active ? "#205471" : "#102f4d",
      active ? brass : "#214969",
    );
    box(c, 546, y + 12, 4, 36, tone);
    label(c, serial(b.uid), 590, y + 30, 17, muted);
    label(c, entries[baseId(b.kind)].name, 714, y + 20, 18, cream);
    label(c, morphName(b.kind), 714, y + 42, 15, tone);
    label(
      c,
      b.score ? b.score + " 分" : "未评级",
      857,
      y + 30,
      18,
      b.score ? brass : muted,
    );
    label(c, location(b.uid), 978, y + 30, 18, mint);
  });
  button(536, 604, 144, "‹ 上一页");
  button(902, 604, 144, "下一页 ›");
  label(
    c,
    a.page + 1 + " / " + a.pages + "   ·   " + a.items.length + " 只",
    791,
    628,
    18,
    cream,
  );
  if (!item) {
    label(c, "暂无符合条件的个体", 791, 365, 21, muted);
    label(c, "钓获后选择带回，或领取繁育幼体", 266, 361, 21, cream);
    label(c, "放生只保留图鉴和最高分记录", 266, 402, 18, mint);
    c.restore();
    return;
  }
  const k = item.kind,
    tone = accents[morphOf(k)],
    id = baseId(k),
    p = item.prize;
  plate(24, 122, 486, 463, blue, tone);
  c.save();
  c.beginPath();
  c.rect(30, 128, 474, 222);
  c.clip();
  c.drawImage(bg, 30, 128, 474, 222);
  c.translate(30, 128);
  light(c, t, 474, 222);
  sampleSwim(a.model, t, 1, item.uid * 0.8);
  const bed = bottomDweller(id);
  paintFish(
    c,
    a.model,
    237 + (bed ? 0 : 15 * Math.sin(t)),
    bed ? 152 : 118 + 4 * Math.sin(t * 1.7),
    id === 6 ? 2.95 : 3.5,
  );
  c.restore();
  step(c, 41, 139, 105, 34, "#062040df", 4);
  label(c, serial(item.uid), 93, 156, 20, cream);
  step(c, 386, 139, 100, 34, "#062040df", 4);
  label(c, morphName(k), 436, 156, 19, tone);
  label(c, kinds[k], 267, 379, 25, tone);
  label(
    c,
    location(item.uid) +
      "    ·    " +
      (item.score
        ? ranks[quality(item.score)] + "   " + item.score + " / 1000"
        : "未评级"),
    267,
    416,
    20,
    cream,
  );
  box(c, 50, 442, 434, 2, "#35607c");
  label(
    c,
    item.source + (p?.zone != null ? " · " + seas[p.zone] : ""),
    155,
    471,
    18,
    mint,
  );
  label(
    c,
    item.at
      ? date(item.at)
      : item.source === "开馆赠送"
        ? "开馆首日"
        : "日期未知",
    392,
    471,
    18,
    muted,
  );
  if (p) {
    ["物种", "花色", "品相", "钓技"].forEach((name, j) => {
      label(c, name, 105 + j * 108, 512, 16, muted);
      label(
        c,
        String([p.species, p.colour, p.form, p.skill][j]),
        105 + j * 108,
        547,
        22,
        cream,
      );
    });
  } else if (item.parents) {
    label(
      c,
      item.parentUids
        ? item.parents
            .map(
              (k, i) =>
                serial(item.parentUids![i]) + " " + entries[baseId(k)].name,
            )
            .join(" × ")
        : "亲本花色   " + item.parents.map(morphName).join(" × "),
      267,
      517,
      18,
      cream,
    );
    label(c, item.origin ?? "", 267, 551, 17, tone);
  } else
    label(
      c,
      item.source === "开馆赠送"
        ? "开馆伙伴   ·   不计入图鉴进度"
        : "早期记录未保存来源和评分明细",
      267,
      530,
      18,
      muted,
    );
  button(24, 604, 486, "查看该花色图鉴  ›", true);
  c.restore();
}
