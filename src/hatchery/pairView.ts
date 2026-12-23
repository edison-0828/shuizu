import { type C, box, cream, ink, label, step, brass } from "../fishing/pixels";
import {
  morphs,
  accents,
  baseId,
  entries,
  morphName,
  morphOf,
} from "../catalog";
import { locations } from "../life/individuals";
import type { Game } from "../game";
import { aqua, button, muted, navy, numberTag, panel, swim } from "./art";
import { colourChances } from "./genetics";
import { glint } from "./eggArt";
export function pairView(c: C, g: Game, bg: HTMLImageElement) {
  const n = g.nursery,
    t = g.time,
    slots = locations(g.save);
  panel(c, 0, 109, 533, 562, "#69b8bd", navy);
  panel(c, 549, 109, 551, 562, "#69b8bd", navy);
  label(c, "亲本配对", 266, 139, 23, cream);
  const pair = n.pair;
  for (let i = 0; i < 2; i++) {
    const x = 21 + i * 253,
      k = pair[i],
      on = i === n.slot;
    panel(
      c,
      x,
      169,
      237,
      231,
      on ? brass : "#386785",
      on ? "#18496a" : "#123350",
    );
    if (k == null) continue;
    c.drawImage(bg, x + 6, 175, 225, 144);
    step(c, x + 10, 180, 92, 29, navy, 4);
    label(
      c,
      (i ? "B  " : "A  ") + numberTag(n.ids[i]),
      x + 56,
      195,
      16,
      on ? brass : cream,
    );
    swim(
      c,
      i,
      k,
      x + 118,
      255 + 6 * Math.sin(t * 1.9 + i),
      t,
      2.48,
      i ? -1 : 1,
    );
    label(c, entries[baseId(k)].name, x + 118, 343, 22, cream);
    label(c, morphName(k), x + 118, 376, 18, accents[morphOf(k)]);
  }
  step(c, 243, 237, 48, 46, navy, 6);
  label(c, "♥", 267, 261, 28 + Math.sin(t * 3) * 2, "#ff8e9d");
  label(c, "每枚卵独立抽取   ·   48 种生物均有机会", 266, 438, 20, cream);
  const rates = colourChances(pair);
  rates.forEach((rate, i) => {
    const x = 84 + 121 * i;
    step(c, x - 55, 468, 110, 69, "#103351", 4);
    label(c, morphs[i], x, 488, 17, accents[i]);
    label(c, rate / 10 + "%", x, 516, 20, cream);
  });
  label(
    c,
    "亲本保留   ·   20% 抽取亲本物种，80% 抽取全图鉴",
    266,
    560,
    17,
    muted,
  );
  button(c, 22, 582, 489, 63, "开始繁育   ·   3 枚卵   ·   68 秒", true);
  label(
    c,
    "选择亲本 " + (n.slot ? "B" : "A") + "    ·    点击左侧卡片切换",
    823,
    141,
    21,
    aqua,
  );
  n.visible.forEach((a, i) => {
    const x = 565 + (i % 2) * 261,
      y = 172 + Math.floor(i / 2) * 132,
      k = a.kind,
      slot = n.ids.indexOf(a.uid),
      selected = slot >= 0;
    panel(
      c,
      x,
      y,
      253,
      121,
      selected ? brass : "#2d6382",
      selected ? "#1b506b" : "#103556",
    );
    if (selected) {
      step(c, x + 8, y + 8, 30, 27, brass, 4);
      label(c, slot ? "B" : "A", x + 23, y + 22, 18, ink);
    }
    swim(c, 2 + i, k, x + 55, y + 65, t, 1.34);
    label(c, numberTag(a.uid), x + 172, y + 21, 16, muted);
    label(c, entries[baseId(k)].name, x + 172, y + 49, 20, cream);
    label(c, morphName(k), x + 172, y + 76, 16, accents[morphOf(k)]);
    label(
      c,
      slots.has(a.uid) ? "展缸 " + (slots.get(a.uid)! + 1) : "暂养箱",
      x + 172,
      y + 100,
      15,
      aqua,
    );
  });
  button(c, 567, 588, 131, 56, "‹ 上一页");
  button(c, 935, 588, 145, 56, "下一页 ›");
  label(c, n.page + 1 + " / " + n.pages, 819, 616, 20, cream);
  glint(c, 177, 138, 8, brass);
  glint(c, 355, 138, 8, brass);
}
