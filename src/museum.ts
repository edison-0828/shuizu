import { showReport, placard, publicity } from "./spotlight";
import { discovered } from "./fishing/prize";
import { glyph, type Glyph } from "./hallIcons";
import { seabed } from "./seabed";
import { person } from "./visitors";
import { kiosk, frame, floor, mainWindow } from "./hallArt";
import { stage, stages } from "./breeding";
import { speciesCount } from "./catalog";
import { scene } from "./garden";
import { ocean } from "./ocean";
import type { Game } from "./game";
import { X, Y, Tank } from "./hall";

const navy = "#0c2046",
  white = "#fff6da",
  gold = "#ffbd37",
  light = "#fffad4";
type C = CanvasRenderingContext2D;
function r(c: C, x: number, y: number, w: number, h: number, color: string) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function text(c: C, s: string, x: number, y: number, n = 14, color = navy) {
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = color;
  c.font = "bold " + n + 'px "Microsoft YaHei",sans-serif';
  c.fillText(s, x, y);
}
function sign(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  s: string,
  bg = white,
  n = 14,
) {
  const bar = y === 9;
  const deep = bar || y === 596 || y === 397;
  const base = deep ? "#102e51" : bg;
  const rim = deep ? "#ebae57" : bg === gold ? "#fdd26b" : "#9de1df";
  function fill(a: number, b: number, d: number, e: number, col: string) {
    r(c, a + 4, b, d - 8, e, col);
    r(c, a, b + 4, d, e - 8, col);
    r(c, a + 2, b + 2, d - 4, e - 4, col);
  }
  fill(x, y + 2, w, h, navy);
  fill(x, y, w, h, navy);
  fill(
    x + 1.5,
    y + 1.5,
    w - 3,
    h - 3,
    deep ? "#985f36" : bg === gold ? "#b46128" : "#48829e",
  );
  fill(x + 1.5, y + 1.5, w - 3, h - 6, rim);
  fill(x + 3, y + 3, w - 6, h - 9, base);
  r(c, x + 6, y + 2, w - 12, 1, light);
  r(c, x + 5, y + 4, w - 10, deep ? 2 : 3, deep ? "#8beaff50" : "#ffffff7e");
  if (!deep)
    r(c, x + 5, y + h - 9, w - 10, 2, bg === gold ? "#ed912b" : "#efc68a");
  if (bar || y === 652 || y === 592 || y === 594 || y === 596) {
    for (let d of [x + 5, x + w - 7])
      r(c, d, y + h * 0.5 - 1, 2, 2, deep ? gold : "#b37b42");
  }
  const icon: Glyph | undefined = bar
    ? x < 100
      ? "whale"
      : x < 240
        ? "ticket"
        : "coin"
    : s.startsWith("建缸")
      ? "build"
      : s.startsWith("渔网")
        ? "net"
        : s === "出海钓鱼"
          ? "boat"
          : s.startsWith("繁育")
            ? "egg"
            : s.startsWith("图鉴")
              ? "book"
              : undefined;
  const glyphSize = y === 652 ? 2 : 1.5;
  const shift = icon ? glyphSize * 7 : 0;
  if (icon) glyph(c, icon, x + shift + 11, y + h * 0.5 - 1, glyphSize);
  const font = Math.min(
    n,
    (w - 14 - shift * 2) /
      Array.from(s).reduce((a, v) => a + (v.charCodeAt(0) > 255 ? 1 : 0.61), 0),
  );
  text(c, s, x + w / 2 + shift, y + h / 2 - 1, font, deep ? light : navy);
}
function tank(c: C, g: Game, t: Tank, i: number) {
  const h = g.hall,
    l = t.level,
    x = X(t.col),
    y = Y(t.row),
    time = g.time;
  c.save();
  c.translate(x, y);
  frame(c, l, i, time, () => {
    c.save();
    c.translate(-40, -78);
    if (g.exhibits.list[i]) scene(c, g, i, 80, 62, true);
    else seabed(c, 80, 62, true);
    c.restore();
  });
  const power = h.rep.power(i);
  if (power && !h.preview) placard(c, power, time);
  if (h.selected === i) {
    c.lineWidth = 2;
    c.strokeStyle = h.preview ? (h.valid ? "#6bff9a" : "#ff5353") : "#ffffbe";
    c.strokeRect(-48, -88, 96, 92);
  }
  c.restore();
}
export function museum(c: C, g: Game, bg: HTMLImageElement) {
  const h = g.hall,
    t = g.time,
    s = g.save;
  c.drawImage(bg, 0, 0, 405, 720);
  ocean(c, g);
  mainWindow(c);
  floor(c, t);
  if (h.preview)
    for (let i = 0; i < 13; i++)
      for (let j = 1; j <= 9; j++)
        r(c, X(i) - 12, Y(j) - 12, 24, 24, "#a6fff83d");
  const layers: { y: number; draw: () => void }[] = [];
  h.tanks.forEach((v, i) => {
    if (!h.preview || h.selected !== i)
      layers.push({ y: Y(v.row), draw: () => tank(c, g, v, i) });
  });
  h.guests.forEach((v) => layers.push({ y: v.sy, draw: () => person(c, v) }));

  layers.push({
    y: 493,
    draw: () =>
      kiosk(
        c,
        t,
        h.guests.some((v) => v.phase === "pay")
          ? 0.5 + 0.5 * Math.sin(t * 5)
          : 0,
      ),
  });
  layers.sort((a, b) => a.y - b.y).forEach((l) => l.draw());
  if (h.preview) tank(c, g, h.preview, h.selected);
  for (const a of h.floats)
    sign(c, a.x - 19, a.y - 36 + a.life * 20, 44, 25, a.text, gold);
  if (!h.preview) publicity(c, g);
  sign(c, 9, 9, 122, 38, "人气  " + h.rep.value + " ›");
  sign(c, 137, 9, 118, 38, "票价  " + h.price + " 金");
  sign(c, 261, 9, 135, 38, "金币  " + s.coins, "#ffdf8e");
  r(c, 0, 639, 405, 81, navy);
  r(c, 0, 638, 405, 3, gold);
  r(c, 0, 639, 405, 1, light);
  for (let x = 8; x < 405; x += 13) {
    r(c, x, 644, 6, 1, "#417199");
    r(c, x, 711, 6, 1, "#417199");
  }
  const btn = (x: number, w: number, label: string, bg = white) =>
    sign(c, x, 652, w, 53, label, bg, 14);
  if (h.preview) {
    sign(
      c,
      64,
      597,
      277,
      33,
      h.valid ? "拖动或点地面摆放 · 营业暂停" : "位置重叠，请换个位置",
      h.valid ? white : "#ff9d95",
    );
    btn(10, 181, "取消");
    btn(
      202,
      192,
      h.selected === h.tanks.length ? "建造 · " + h.cost + " 金" : "确认移动",
      gold,
    );
  } else if (h.active) {
    sign(
      c,
      101,
      597,
      203,
      33,
      "展缸 " +
        (h.selected + 1) +
        "   Lv." +
        h.active.level +
        "   ·   容量 " +
        (h.active.level + 2),
    );
    btn(9, 82, "返回");
    btn(100, 91, "移动");
    btn(
      200,
      195,
      h.active.level === 3 ? "已满级" : "升级 · " + 25 * h.active.level + " 金",
      gold,
    );
  } else {
    sign(
      c,
      157,
      596,
      131,
      36,
      "售票 " + s.tickets + " · 拍照 " + s.photos,
      white,
      11,
    );
    sign(
      c,
      292,
      594,
      106,
      40,
      "图鉴 " + speciesCount(discovered(s)) + "/12 ›",
      gold,
      13,
    );
    const b = g.nursery.brood;
    sign(
      c,
      14,
      592,
      118,
      43,
      b
        ? stage(b.elapsed) === 5
          ? "繁育 · 可领取"
          : "繁育 · " + stages[stage(b.elapsed)]
        : "繁育室 ›",
      b ? "#95f1da" : gold,
      14,
    );
    btn(8, 187, "建缸 " + h.cost + "金");
    btn(206, 191, "出海钓鱼", gold);
  }
  const waiting = g.save.stock.reduce(
    (sum, _, k) => sum + g.exhibits.reserve(k),
    0,
  );
  if (waiting && !h.preview && !h.active)
    sign(c, 168, 551, 118, 34, "暂养箱  " + waiting + " 尾", gold, 13);
  if (t < 4 && !h.preview && !h.active)
    sign(c, 103, 397, 199, 29, "点缸观赏和造景 · 拖动移位", white, 12);
  if (g.until > t) sign(c, 68, 55, 269, 34, g.msg);
  if (h.reportOpen) showReport(c, g);
}
