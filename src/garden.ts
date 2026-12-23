import { sampleSwim } from "./swim";
import { bottomDweller } from "./life/registry";
import { baseId, total, morphs, accents } from "./catalog";
import { upgradeCost } from "./economy";
import { wingWater } from "./wingWater";
import { wings, wingOf } from "./ranks";
import { crest } from "./spotlight";
import { drawFood } from "./feeding";
import { layout, pieces, type Ornament } from "./exhibits";
import { kinds, Fish } from "./shoal";
import type { Game } from "./game";
import { paintFish } from "./fishArt";
import { ornament } from "./reefArt";
export { ornament } from "./reefArt";
import { seabed, caustics, shafts, plankton } from "./seabed";
type C = CanvasRenderingContext2D;
const ink = "#081e43",
  gold = "#ffc558",
  milk = "#ffefc8";
const icons = kinds.map((_, k) => new Fish(k, 0, 0, 1));
function label(c: C, s: string, x: number, y: number, n = 14, color = ink) {
  c.font = "bold " + n + 'px "Microsoft YaHei",sans-serif';
  c.fillStyle = color;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(s, x, y);
}
function button(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  s: string,
  bg = milk,
  n = 15,
) {
  c.fillStyle = ink;
  c.beginPath();
  c.roundRect(x - w / 2, y - h / 2, w, h, 7);
  c.fill();
  c.fillStyle = bg;
  c.beginPath();
  c.roundRect(x - w / 2 + 2, y - h / 2 + 2, w - 4, h - 6, 5);
  c.fill();
  c.fillStyle = "#ffffff77";
  c.fillRect(x - w / 2 + 5, y - h / 2 + 3, w - 10, 2);
  label(c, s, x, y - 1, n);
}
export function scene(
  c: C,
  g: Game,
  i: number,
  width: number,
  height: number,
  mini = false,
) {
  const ex = g.exhibits,
    content = ex.list[i];
  if (!content) return;
  c.save();
  c.beginPath();
  c.rect(0, 0, width, height);
  c.clip();
  c.imageSmoothingEnabled = false;
  seabed(c, width, height, mini);
  if (!mini) {
    shafts(c, g.time, width, height);
    caustics(c, g.time, width, height, 0.61);
  }
  const wing = wingOf(g.save.tanks[i]);
  if (wing) wingWater(c, wing, g.time, width, height, mini);
  else if (i % 3) {
    c.fillStyle = i % 3 === 1 ? "#5638af50" : "#02ad9450";
    c.fillRect(0, 0, width, height);
  }
  const scale = mini ? 0.18 : layout(width).scale;
  const decor = content.decor.slice().sort((a, b) => a.y - b.y);
  function item(d: Ornament) {
    const x = d.x * width,
      y = d.y * height;
    ornament(c, d.kind, x, y, d.size * scale, g.time, d.x * 2.3 + d.y * 0.93);
    if (!mini && ex.tab === "decor" && ex.current.decor[ex.selected] === d) {
      c.strokeStyle = "#fff3af";
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(
        x,
        y,
        44 * scale * d.size,
        10 * scale * d.size,
        0,
        0,
        Math.PI * 2,
      );
      c.stroke();
    }
  }
  for (const d of decor) if (d.y < 0.76) item(d);
  for (const [index, f] of ex.groups[i].entries()) {
    const yy = (f.y - 135) / 195;
    if (bottomDweller(baseId(f.k))) {
      const x = (0.07 + (f.x / 405) * 0.86) * width,
        y =
          (0.17 + ((325 - f.bed * 11 - 135) / 195) * 0.47) * height +
          scale * 15 * f.size * f.density;
      c.fillStyle = "#0923424d";
      c.beginPath();
      c.ellipse(
        x,
        y,
        31 * scale * f.size * f.density,
        5 * scale,
        0,
        0,
        Math.PI * 2,
      );
      c.fill();
    }
    paintFish(
      c,
      f,
      (0.07 + (f.x / 405) * 0.86) * width,
      (0.17 + yy * 0.47) * height,
      f.density * (mini ? 0.39 : scale * 1.88),
    );

    if (
      !mini &&
      ex.tab === "view" &&
      g.controlsUntil > g.time &&
      g.hall.rep.display.tanks[i]?.star?.slot === index
    )
      crest(
        c,
        (0.07 + (f.x / 405) * 0.86) * width,
        (0.17 + yy * 0.47) * height - 40 * scale,
        g.time,
      );
  }
  for (const d of decor) if (d.y >= 0.76) item(d);
  if (!mini) plankton(c, g.time, width, height);
  drawFood(
    c,
    g.tankWater(i),
    width,
    height,
    g.time,
    !mini && ex.tab === "view" && g.controlsUntil > g.time,
  );
  c.restore();
}
export function garden(c: C, g: Game) {
  const ex = g.exhibits,
    i = ex.index,
    width = c.canvas.width / 2,
    { unit, center, w } = layout(width);
  const pos = (v: number) => center + w * (v - 0.5),
    t = g.hall.tanks[i];
  scene(c, g, i, width, 720);
  const ui = ex.tab !== "view" || g.controlsUntil > g.time;
  if (ui) {
    c.fillStyle = "#fff6dfc7";
    c.beginPath();
    c.roundRect(center - 82 * unit, 20, 148 * unit, 38, 8);
    c.fill();
    button(
      c,
      50 * unit,
      39,
      86 * unit,
      44,
      ex.tab === "view" ? "‹ 展厅" : "‹ 返回",
      milk,
      15 * unit,
    );
    if (ex.tab !== "decor") {
      label(
        c,
        wings[wingOf(t)].tank +
          " " +
          (i + 1) +
          "  ·  " +
          ex.current.residents.length +
          "/" +
          ex.capacity,
        center - 8,
        39,
        16 * unit,
      );
      button(c, width - 85 * unit, 39, 45 * unit, 44, "◀");
      button(c, width - 32 * unit, 39, 45 * unit, 44, "▶");
    }
    if (ex.tab === "view") {
      const tank = g.hall.rep.display.tanks[i],
        star = tank.star;
      if (star)
        button(
          c,
          center,
          98,
          Math.min(w, 310),
          36,
          kinds[star.id] +
            (star.score ? " " + star.score + "分" : "") +
            " · 本缸人气 +" +
            tank.power,
          gold,
          14 * unit,
        );
      button(c, pos(0.17), 673, w * 0.31, 53, "放鱼", gold, 16 * unit);
      button(c, pos(0.5), 673, w * 0.31, 53, "造景", milk, 16 * unit);
      button(
        c,
        pos(0.83),
        673,
        w * 0.31,
        53,
        t.level === 3 ? "已满级" : "升级 " + upgradeCost(t.level) + "金",
        milk,
        14 * unit,
      );
      if (!ex.current.residents.length)
        button(c, center, 300, 208, 42, "从暂养箱放入第一尾鱼");
    } else if (ex.tab === "fish") {
      c.fillStyle = "#061d42ed";
      c.beginPath();
      c.roundRect(pos(0), 222, w, 480, 16);
      c.fill();
      button(
        c,
        center,
        198,
        Math.min(w, 306),
        31,
        "同款优先移动高分鱼 · 数量下方为评分",
        milk,
        13 * unit,
      );
      morphs.forEach((str, m) =>
        button(
          c,
          pos((m + 0.5) / 4),
          151,
          w * 0.228,
          43,
          str,
          Math.floor((ex.page * 6) / total) === m ? accents[m] : milk,
          15 * unit,
        ),
      );
      label(c, "暂养箱", pos(0.22), 260, 18, white);
      label(c, "待放", pos(0.455), 260, 13, white);
      label(c, "本缸", pos(0.586), 260, 13, white);
      label(c, "收回", pos(0.727), 260, 13, white);
      label(c, "放入", pos(0.89), 260, 13, white);
      kinds.slice(ex.page * 6, ex.page * 6 + 6).forEach((name, row) => {
        const k = ex.page * 6 + row;
        const y = 316 + row * 55,
          n = ex.current.residents.filter((a) => a === k).length,
          available = ex.reserve(k);
        c.fillStyle = "#243f63";
        c.fillRect(pos(0.035), y + 26, w * 0.93, 1);
        sampleSwim(icons[k], g.time, 1, k);
        paintFish(c, icons[k], pos(0.105), y, 0.87 * unit);
        label(
          c,
          name,
          pos(0.285),
          y,
          (k >= total ? 10 : 13) * unit,
          k >= total ? gold : white,
        );

        const best = ex.current.scores![ex.bestSlot(k)],
          held = ex.topScore(k);
        label(c, String(available), pos(0.455), y - (held ? 8 : 0), 15, gold);
        label(c, String(n), pos(0.586), y - (best ? 8 : 0), 15, white);
        if (held) label(c, held + "分", pos(0.455), y + 10, 11 * unit, gold);
        if (best) label(c, best + "分", pos(0.586), y + 10, 11 * unit, white);
        button(c, pos(0.727), y, w * 0.13, 42, "−", n ? milk : "#7088a0", 22);
        button(
          c,
          pos(0.89),
          y,
          w * 0.13,
          42,
          "+",
          available && ex.current.residents.length < ex.capacity
            ? gold
            : "#7088a0",
          22,
        );
      });
      button(c, pos(0.145), 664, w * 0.21, 45, "◀");
      button(
        c,
        center,
        664,
        w * 0.46,
        45,
        "完成   " + (ex.page + 1) + " / " + Math.ceil(kinds.length / 6),
        gold,
      );
      button(c, pos(0.855), 664, w * 0.21, 45, "▶");
    } else {
      button(c, center, 39, 93 * unit, 44, "撤销");
      button(c, width - 49 * unit, 39, 84 * unit, 44, "完成", gold);
      if (ex.selected >= 0) {
        button(c, pos(0.29), 107, w * 0.18, 42, "缩小");
        button(c, pos(0.49), 107, w * 0.18, 42, "放大");
        button(c, pos(0.7), 107, w * 0.2, 42, "移除", "#ffab8c");
      } else
        button(
          c,
          center,
          105,
          Math.min(w, 275),
          37,
          ex.tool >= 0
            ? "点沙床放置" + pieces[ex.tool]
            : "选装饰后点沙床 · 拖动已有装饰",
        );
      c.fillStyle = "#071d40ea";
      c.fillRect(0, 621, width, 99);
      pieces.forEach((s, k) => {
        const x = pos((k + 0.5) / 6);
        if (ex.tool === k) {
          c.fillStyle = "#336380";
          c.fillRect(x - w / 12, 622, w / 6, 98);
        }
        ornament(c, k, x, 679, 0.33 * unit, g.time);
        label(c, s, x, 699, 13 * unit, ex.tool === k ? gold : white);
      });
    }
  }
  if (g.until > g.time)
    button(c, center, 175, Math.min(w, 289), 41, g.msg, milk, 14 * unit);
}
const white = "#fff7df";
