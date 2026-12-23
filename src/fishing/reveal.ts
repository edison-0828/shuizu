import { morphName } from "../catalog";
import { wings, wingOf } from "../ranks";
import { appeal } from "../appeal";
import { orbit, flourish } from "./ceremony";
import { ornament } from "../reefArt";
import type { Game } from "../game";
import { type C, box, step, label, halo, ink, cream, shape } from "./pixels";
import { seas, kinds } from "../catalog";
import { quality } from "./prize";
import { ease, pulse } from "./duel";
import { face, frame, hues, portrait, reverse, spark } from "./cardArt";
const { cos, sin, PI } = Math;
const gold = "#ffcc66",
  teal = "#6affe0";
function button(
  c: C,
  x: number,
  y: number,
  w: number,
  text: string,
  fill: string,
) {
  step(c, x, y, w, 54, ink, 6);
  step(c, x + 2, y + 2, w - 4, 49, fill, 5);
  box(c, x + 8, y + 4, w - 16, 2, "#ffffff91");
  box(c, x + 7, y + 45, w - 14, 5, "#05143338");
  label(
    c,
    text,
    x + w / 2,
    y + 26,
    17,
    fill === gold || fill === teal ? ink : cream,
  );
}
function choice(c: C, g: Game) {
  const l = g.landing,
    p = l.prize!,
    t = g.time,
    confirm = l.screen === "confirm",
    swap = l.screen === "swap";
  frame(c, 23, 66, 359, 524, hues[quality(p.score)], "#10345a");
  label(
    c,
    confirm
      ? "放回" + seas[g.zone] + "？"
      : swap
        ? "选择一尾移回暂养箱"
        : "选择入住的鱼缸",
    202,
    109,
    22,
    cream,
  );
  label(c, kinds[p.id] + "  ·  " + p.score + " 分", 202, 146, 16, gold);
  if (confirm) {
    halo(c, 202, 290, 140, "#47ebff80");
    portrait(c, l.fish!, p.id, t, 212, 289 + 6 * sin(t * 2), 4);
    label(c, "放生后无法再带回这条鱼", 202, 425, 17, cream);
    label(c, "图鉴和最高分仍会保留", 202, 461, 15, teal);
  } else {
    label(
      c,
      swap
        ? "第 " + (l.tank + 1) + " 缸已满 · 原住鱼会保留"
        : "满缸可换鱼 · 也可以先暂养",
      202,
      173,
      13,
      teal,
    );
    for (let j = 0; j < 5; j++) {
      const i = swap ? l.tank : l.page * 5 + j,
        y = 193 + j * 67,
        tank = g.hall.tanks[i];
      if (!tank) break;
      const list = g.exhibits.list[i].residents,
        capacity = g.hall.capacity(i),
        full = list.length >= capacity;
      const slot = l.swapPage * 5 + j;
      if (swap && list[slot] === undefined) break;
      step(c, 40, y, 325, 58, ink, 4);
      step(c, 42, y + 2, 321, 54, "#17527a", 3);
      if (swap) {
        portrait(c, l.fish!, list[slot], t + j, 82, y + 29, 1.07);
        const old = g.hall.rep.display.tanks[i].fish[slot];
        const delta = appeal(p.id, p.score).points - old.points;
        label(
          c,
          kinds[list[slot]] + (old.score ? " " + old.score + "分" : ""),
          195,
          y + 18,
          14,
          cream,
        );
        label(
          c,
          "本缸人气 " + (delta >= 0 ? "+" : "") + delta,
          195,
          y + 40,
          12,
          delta < 0 ? "#ffb696" : teal,
        );
        label(c, "换入 ›", 322, y + 29, 14, gold);
      } else {
        label(
          c,
          wings[wingOf(tank)].name + " " + (i + 1),
          84,
          y + 19,
          11,
          cream,
        );
        label(
          c,
          "Lv." + tank.level + "  " + list.length + "/" + capacity,
          82,
          y + 40,
          13,
          teal,
        );
        list.forEach((id, m) =>
          portrait(
            c,
            l.fish!,
            id,
            t + m,
            201 + (m - (list.length - 1) / 2) * Math.min(44, 151 / list.length),
            y + 29,
            list.length > 3 ? Math.min(0.59, 3.25 / list.length) : 0.79,
          ),
        );
        label(
          c,
          full ? "换鱼 ›" : "入住 ›",
          328,
          y + 29,
          15,
          full ? gold : teal,
        );
      }
    }
    const pages = Math.ceil(
      (swap ? g.exhibits.list[l.tank].residents.length : g.hall.tanks.length) /
        5,
    );
    const count = swap
      ? g.exhibits.list[l.tank].residents.length
      : g.hall.tanks.length - l.page * 5;
    if (count <= 3) {
      const y = pages > 1 && !swap ? 472 : 500;
      halo(c, 202, y, 75, "#28cde852");
      for (const sign of [-1, 1]) {
        ornament(c, 1, 202 + sign * 135, y + 56, 0.85, t);
        ornament(c, 0, 202 + sign * 118, y + 62, 0.61, t);
        ornament(c, 2, 202 + sign * 95, y + 62, 0.79, t);
      }
      portrait(c, l.fish!, p.id, t, 208 + sin(t) * 8, y + sin(t * 2) * 4, 2.6);
    }
    if (pages > 1) {
      label(c, "‹ 上页", 100, 553, 15, cream);
      label(
        c,
        (swap ? l.swapPage : l.page) + 1 + " / " + pages,
        202,
        553,
        15,
        teal,
      );
      label(c, "下页 ›", 303, 553, 15, cream);
    }
  }
  button(c, 36, 610, 110, "‹ 返回", "#24547a");
  if (!swap)
    button(
      c,
      166,
      610,
      203,
      confirm ? "确认放生" : "先放入暂养箱",
      confirm ? "#ad4b56" : teal,
    );
}
export function reveal(c: C, g: Game) {
  const l = g.landing,
    p = l.prize!,
    t = g.time;
  const age = l.age,
    a = age - l.flip,
    appear = ease((age - 0.48) / 0.5);
  if (appear <= 0) return;
  c.save();
  c.globalAlpha = appear;
  box(c, 0, 0, 405, 720, "#04132de8");
  if (l.screen !== "card") {
    choice(c, g);
    c.restore();
    return;
  }
  const col = a < 0 ? teal : hues[quality(p.score)];
  c.translate(202, 302);
  halo(c, 0, 0, 368, col + "6c");
  for (let i = 0; i < 24; i++) {
    c.rotate(PI / 12);
    c.save();
    c.rotate(t * 0.09);
    shape(c, i % 2 ? "#ffffed0e" : col + "14", [0, 0, -13, -460, 38, -460]);
    c.restore();
  }
  c.translate(-202, -302);
  const shine = l.rare ? 0.59 : 0;
  const flip = ease((a + 0.32) / 0.64);
  const zoom = (0.26 + 0.74 * appear) * (1 + 0.055 * pulse(a - 0.28, 0.17));
  c.save();
  c.translate(
    202 + 49 * (1 - appear),
    326 - 94 * (1 - appear) + 2 * sin(t * 2),
  );
  c.rotate((1 - appear) * 0.36);
  c.scale(Math.max(0.015, Math.abs(cos(PI * flip))) * zoom, zoom);
  c.translate(-202, -326);
  if (a < 0) reverse(c, t);
  else face(c, p, l.fish!, t, a, l.record, l.first);
  c.restore();
  if (l.special) orbit(c, a, col, l.rare);
  for (const start of l.rare ? [0, shine] : [0]) {
    const q = a - start;
    if (q < 0) continue;
    const r = ease(q / 1.35);
    c.save();
    c.globalAlpha = 0.76 * (1 - r);
    halo(c, 202, 266, 340, (start ? "#ffdb9b" : "#d5fffe") + "ce");
    for (let i = 0; i < (l.special ? 72 : 32); i++) {
      const angle = i * 2.4,
        dist = (1 - (1 - r) ** 4) * (210 + ((i * 53) % 210));
      spark(
        c,
        202 + dist * cos(angle),
        266 + dist * sin(angle) + 66 * r * r,
        4 + (i % 7),
        [gold, cream, col, teal][i % 4],
      );
    }
    c.restore();
  }
  for (let i = 0; i < 42; i++)
    spark(
      c,
      i % 2 ? 16 + ((i * 31) % 32) : 357 + ((i * 31) % 32),
      705 - ((i * 37 + t * 24) % 702),
      3 + 3 * sin(t * 3 + i),
      i % 2 ? gold : col,
    );
  const title =
    a < 0
      ? seas[g.zone] + " · 秘藏"
      : l.rare && a > 0.55
        ? p.species >= 350
          ? "珍稀双闪"
          : morphName(p.id) + "现身"
        : p.species >= 350
          ? "稀有物种现身"
          : seas[g.zone];
  label(c, title, 202, 57, 24, cream);
  for (const v of [-1, 1])
    spark(c, 202 + v * 120, 56, 9 + 2 * sin(t * 5), gold);
  if (l.special) flourish(c, a - (l.rare ? 0.55 : 0), col);
  if (l.ready) {
    const power = appeal(p.id, p.score).points;
    if (power) {
      step(c, 115, 562, 175, 29, ink, 4);
      label(c, "展出人气  +" + power, 202, 577, 15, gold);
    }
    button(c, 29, 602, 119, "放  生", "#224e74");
    button(c, 157, 602, 219, "带回水族馆  ›", gold);
    label(c, "放生也会保留图鉴与最高分", 202, 681, 13, "#b0dae4");
  } else label(c, "轻触跳过", 202, 636, 14, cream);
  c.restore();
}
