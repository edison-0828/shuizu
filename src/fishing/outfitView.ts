import type { Game } from "../game";
import {
  type C,
  cream,
  brass,
  ink,
  disk,
  box,
  line,
  label,
  step,
  shape,
  halo,
} from "./pixels";
import { frame, portrait } from "./cardArt";
import { categories, items, description, price, colors } from "./gear";
import { grounds } from "./grounds";
import { entries, seas } from "../catalog";
import { Fish } from "../shoal";
import { horizon } from "./horizon";
const mint = "#6bffe6",
  blue = "#164c74",
  navy = "#092444";
const school = entries.map((e, i) => new Fish(i, 0, 0, 1));
const clear = new Image();
clear.src = "assets/reef.png";
function button(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  fill = blue,
  n = 16,
) {
  step(c, x, y, w, h, ink, 5);
  step(c, x + 2, y + 2, w - 4, h - 6, fill, 4);
  box(c, x + 6, y + 3, w - 12, 2, "#ffffff70");
  label(
    c,
    title,
    x + w / 2,
    y + h / 2 - 1,
    n,
    fill === blue || fill === navy ? cream : ink,
  );
}
function icon(c: C, tab: number, i: number, x: number, y: number) {
  const col = colors[tab][i];
  c.save();
  c.translate(x, y);
  halo(c, 0, 0, 32, col + "4a");
  if (tab === 0) {
    line(c, ink, 6, -22, 20, -6, 2, 8, -10, 21, -16);
    line(c, col, 3, -22, 20, -6, 2, 8, -10, 21, -16);
    line(c, "#cd6044", 5, -22, 20, -15, 12);
    for (let j = 0; j < 3; j++) disk(c, 7 * j + 7, -7 - j * 3, 1.6, cream);
    disk(c, -5, 11, 7, ink);
    disk(c, -5, 11, 5, brass);
    disk(c, -5, 11, 3, blue);
    line(c, cream, 1, 22, -14, 22, 10);
    step(c, 19, 9, 7, 10, "#f55838");
    box(c, 19, 12, 7, 3, cream);
  } else if (tab === 1) {
    c.rotate(0.25);
    for (let j = -1; j <= 1; j += 2) {
      step(c, -20, j * 15 - 4, 40, 9, ink);
      step(c, -18, j * 15 - 2, 36, 5, brass);
    }
    box(c, -13, -12, 26, 25, ink);
    for (let j = -10; j <= 11; j += 3) {
      box(c, -12, j, 24, 2.3, col);
      box(c, -8, j, 5, 1.5, "#ffffffa8");
    }
    line(c, col, 1.5, 9, 5, 22, 9, 22, 16, 28, 18);
  } else {
    line(c, cream, 2, 4, -22, 4, 13, 0, 19, -9, 19, -14, 13, -14, 7, -10, 10);
    for (let j = 0; j < 7; j++) {
      const a = Math.cos(j * 1.28) * 6,
        b = -13 + j * 3.5;
      disk(c, a, b, 6, ink);
      disk(c, a, b, 5, col);
      disk(c, a - 2, b - 2, 1.5, cream);
    }
  }
  c.restore();
}
function map(c: C, g: Game) {
  label(c, "选择海域", 202, 62, 22, cream);
  for (let z = 0; z < 3; z++) {
    const y = 105 + 173 * z,
      active = z === g.zone;
    step(c, 25, y, 355, 160, active ? brass : ink, 6);
    step(c, 28, y + 3, 349, 154, navy, 4);
    if (z) c.drawImage(horizon(z), 0, 44, 405, 180, 31, y + 6, 343, 88);
    else if (clear.naturalWidth)
      c.drawImage(
        clear,
        0,
        0,
        clear.width,
        clear.height * 0.15,
        31,
        y + 6,
        343,
        88,
      );
    step(c, 37, y + 12, 123, 33, "#061c43db", 4);
    label(c, seas[z], 98, y + 29, 18, cream);
    step(c, 284, y + 51, 82, 34, active ? brass : mint, 3);
    label(c, active ? "当前海域" : "前往 ›", 325, y + 69, 15, ink);
    const ids = grounds[z].map((v) => v[0]);
    const special = ids.filter((id) => entries[id].zones.length === 1);
    label(
      c,
      "专属  " +
        special
          .slice(0, 3)
          .map((id) => entries[id].name)
          .join(" · ") +
        " 等 " +
        special.length +
        " 种",
      202,
      y + 108,
      14,
      brass,
    );
    const preview = ids.filter((_, i) => i % 3 === 0).slice(0, 7);
    preview.forEach((id, j) =>
      portrait(
        c,
        school[id],
        id,
        g.time + j,
        36 + ((j + 0.5) * 337) / preview.length,
        y + 136,
        0.73,
      ),
    );
  }
  label(c, "选择一片海域，立即启航", 202, 648, 14, mint);
}
function locker(c: C, g: Game) {
  const o = g.outfit,
    k = o.kit,
    tab = o.tab,
    s = o.selected,
    l = k.levels[tab][s];
  label(c, "钓具箱", 202, 66, 22, cream);
  disk(c, 290, 66, 9, "#ab602a");
  disk(c, 290, 65, 8, brass);
  box(c, 289, 60, 3, 9, cream);
  label(c, "" + g.save.coins, 331, 66, 15, brass);
  categories.forEach((v, j) =>
    button(c, 25 + j * 119, 104, 116, 48, v, j === tab ? brass : blue),
  );
  for (let j = 0; j < 3; j++) {
    const y = 165 + j * 100,
      lv = k.levels[tab][j],
      active = k.active[tab] === j;
    step(c, 30, y, 345, 92, j === s ? mint : ink, 5);
    step(c, 32, y + 2, 341, 88, j === s ? "#17577a" : "#11385c", 4);
    step(c, 40, y + 10, 70, 70, navy, 5);
    icon(c, tab, j, 75, y + 46);
    label(c, items[tab][j], 172, y + 26, 17, cream);
    label(c, lv ? "Lv." + lv : "未解锁", 265, y + 26, 14, brass);
    if (active) label(c, "已装备", 331, y + 26, 14, mint);
    label(c, description(tab, j, lv), 226, y + 60, 15, "#ccf7ff");
  }
  step(c, 30, 477, 345, 100, navy, 5);
  label(
    c,
    l === 5
      ? "已达满级"
      : !l
        ? "解锁后自动装备"
        : "升级至 Lv." + (l + 1) + " 后自动装备",
    202,
    498,
    15,
    cream,
  );
  label(c, description(tab, s, Math.min(l + 1, 5)), 202, 527, 16, mint);
  label(
    c,
    o.message || ["抛竿前可更换", "线绷紧时仍需松手", "鱼饵可重复使用"][tab],
    202,
    555,
    13,
    brass,
  );
  button(
    c,
    30,
    602,
    136,
    57,
    !l ? "未解锁" : k.active[tab] === s ? "已装备" : "装备",
    l && k.active[tab] !== s ? mint : blue,
  );
  button(
    c,
    177,
    602,
    198,
    57,
    l === 5 ? "已满级" : (l ? "升级" : "解锁") + " · " + price(l) + " 金币",
    l === 5 ? blue : brass,
  );
}
export function outfitView(c: C, g: Game) {
  const o = g.outfit;
  if (!o.available) return;
  if (!o.screen) {
    button(c, 14, 637, 91, 54, "海域", blue, 17);
    button(c, 300, 637, 91, 54, "装备", blue, 17);
    return;
  }
  box(c, 0, 0, 405, 720, "#030f28bb");
  frame(c, 10, 22, 385, 665, brass, "#103458");
  button(c, 30, 46, 79, 40, "‹ 返回", navy, 14);
  if (o.screen === "sea") map(c, g);
  else locker(c, g);
}
