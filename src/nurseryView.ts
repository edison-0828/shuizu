import { seabed } from "./seabed";
import { sampleSwim } from "./swim";
import type { Game } from "./game";
import { entries, total } from "./catalog";
import { duration, stage, stages, odds } from "./breeding";
import { clamp, Fish } from "./shoal";
import { paintFish } from "./fishArt";
import { ornament } from "./garden";
import { light } from "./ocean";
type C = CanvasRenderingContext2D;

const navy = "#071d42",
  blue = "#16395e",
  gold = "#ffcf68",
  milk = "#fff1c9",
  aqua = "#70f5db";
const { sin, cos, PI } = Math;
const sprites = Array.from({ length: 5 }, () => new Fish(0, 0, 0, 1));
function text(c: C, s: string, x: number, y: number, n = 14, color = milk) {
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold " + n + 'px "Microsoft YaHei", sans-serif';
  c.fillStyle = color;
  c.fillText(s, x, y);
}
function plate(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  bg: string,
  line = navy,
) {
  c.fillStyle = bg;
  c.strokeStyle = line;
  c.lineWidth = 2;
  c.beginPath();
  c.roundRect(x, y, w, h, 7);
  c.fill();
  c.stroke();
  c.fillStyle = "#ffffff33";
  c.fillRect(x + 5, y + 2, w - 10, 2);
}
function button(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  s: string,
  bg = milk,
) {
  plate(c, x, y, w, h, bg);
  text(c, s, x + w / 2, y + h / 2, 15, navy);
}
function swim(
  c: C,
  i: number,
  k: number,
  x: number,
  y: number,
  dir: number,
  t: number,
  size: number,
  tilt: number,
) {
  const f = sprites[i];
  f.k = k;
  f.size = 1;
  f.pitch = tilt;
  f.effort = 0.5;
  sampleSwim(f, t, dir, i * 2, size < 1);
  paintFish(c, f, x, y, size);
}
function egg(c: C, x: number, y: number, age: number, t: number) {
  c.save();
  c.translate(x + sin(t * 25) * clamp((age - 10) / 3, 0, 1) * 2, y);
  const scale = 0.45 + 0.55 * clamp(age / 7, 0, 1);
  c.scale(scale, scale);
  const circle = (r: number, col: string) => {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(0, 0, r, r * 1.1, 0, 0, PI * 2);
    c.fill();
  };
  circle(20, "#17406e");
  circle(18, "#fff6cf");
  circle(16, "#ffb552");
  circle(13, "#ffda7f");
  if (age > 3) {
    c.save();
    c.rotate(0.3 * sin(t * 4));
    c.strokeStyle = "#914b45";
    c.lineWidth = 3;
    c.beginPath();
    c.arc(0, 0, 8, 0.2, 4.7);
    c.stroke();
    c.fillStyle = navy;
    c.fillRect(1, -10, 5, 5);
    c.restore();
  }
  c.fillStyle = "white";
  c.fillRect(-11, -12, 6, 4);
  c.fillRect(-14, -8, 3, 3);
  if (age > 11) {
    c.strokeStyle = "#773d43";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-14, -13);
    c.lineTo(-4, -5);
    c.lineTo(-9, 1);
    c.lineTo(2, 4);
    if (age > 13) c.lineTo(-3, 19);
    c.stroke();
  }
  c.restore();
}
function scene(c: C, g: Game) {
  const n = g.nursery,
    b = n.brood,
    a = n.time,
    t = g.time;
  c.save();
  c.beginPath();
  c.roundRect(12, 137, 381, 231, 9);
  c.clip();
  c.imageSmoothingEnabled = false;
  c.save();
  c.translate(12, 137);
  seabed(c, 381, 231);
  c.restore();
  for (let j = 0; j < 2; j++) {
    const x = j ? 363 : 42;
    ornament(c, 1, x, 335, 0.9, t + j);
    ornament(c, j ? 3 : 0, x, 350, 0.56, t);
    ornament(c, 2, j ? 322 : 83, 356, 0.6, t);
  }
  c.save();
  c.translate(12, 137);
  light(c, t, 381, 231);
  c.restore();
  if (!b || a < 13) {
    const approach = b ? clamp(a / 4, 0, 1) : 0,
      leave = clamp((a - 9) / 4, 0, 1);
    for (let i = 0; i < 2; i++) {
      const d = i ? -1 : 1;
      const x =
        202 - d * (93 + 11 * sin(t * 1.4 + i) - approach * 34 + leave * 245);
      swim(
        c,
        i,
        n.pair[i],
        x,
        238 + sin(t * 1.8 + i) * 12 - leave * 60,
        d * Math.tanh((0.26 - leave) * 12),
        t,
        (n.species === 10 ? 1.96 : 2.32) - approach * 0.6,
        0.1 * cos(t + i),
      );
    }
    if (!b || a < 8) text(c, "♥", 202, 194 + sin(t * 3) * 4, 25, "#ff486a");
  }
  if (b)
    b.children.forEach((baby, i) => {
      const delay = i * 1.4,
        laid = 4 + delay,
        hatch = 20 + i * 2;
      if (a < laid) return;
      const x = 126 + i * 76,
        fall = clamp((a - laid) / 2.5, 0, 1);
      const y = 324 - 68 * (1 - fall) ** 2;
      if (a < hatch) {
        egg(c, x + (1 - fall) * (163 - x), y, a - laid, t + i);
        return;
      }
      const life = a - hatch;
      if (life < 1.8) {
        c.globalAlpha = 1 - life / 1.8;
        for (const d of [-1, 1]) {
          c.save();
          c.translate(
            x + d * (4 + 19 * Math.min(1, life * 2)),
            y + Math.min(16, life * 15),
          );
          c.scale(d, 1);
          c.rotate(life * 0.6);
          c.fillStyle = milk;
          c.strokeStyle = "#bb8039";
          c.lineWidth = 1.4;
          c.beginPath();
          c.arc(0, 0, 17, -1.56, 1.56);
          c.lineTo(5, 8);
          c.lineTo(0, 4);
          c.lineTo(6, -2);
          c.lineTo(1, -6);
          c.closePath();
          c.fill();
          c.stroke();
          c.restore();
        }
        for (let j = 0; j < 12; j++) {
          c.fillStyle = j % 2 ? milk : gold;
          c.fillRect(
            x + cos(j * 5) * life * 30,
            y - sin(j) * life * 36 - 16 * life,
            4,
            4,
          );
        }
        c.globalAlpha = 1;
      }
      const growth = clamp(life / (duration - hatch), 0, 1),
        swimUp = clamp(life / 3, 0, 1);
      const u =
        (life + (a >= duration && n.replay < 0 ? n.adultClock : 0)) * 0.79 +
        i * 2;
      swim(
        c,
        i + 2,
        baby.id,
        x + sin(u) * swimUp * 33,
        y - (1 - (1 - swimUp) ** 2) * (55 + (i % 2) * 57 + sin(u * 2) * 13),
        Math.tanh(cos(u) * 4),
        t,
        0.42 + (n.species === 10 ? 1.1 : 1.36) * growth,
        -0.14 * cos(u * 2),
      );
    });
  c.restore();
}
export function nurseryView(c: C, g: Game) {
  const n = g.nursery,
    b = n.brood,
    info = entries[n.species],
    a = n.time;
  c.save();
  c.fillStyle = navy;
  c.fillRect(0, 0, 405, 720);
  button(c, 12, 15, 77, 39, "‹ 展厅");
  text(c, "繁育室", 202, 35, 22);
  text(c, "育成 " + g.save.hatched + " 尾", 344, 35, 13, aqua);
  if (!b) {
    button(c, 15, 78, 56, 41, "◀");
    button(c, 334, 78, 56, 41, "▶");
  }
  text(c, info.name, 202, 90, 19, gold);
  text(
    c,
    b
      ? n.replay >= 0
        ? "成长回放"
        : "第 " +
          (g.save.hatched / 3 + 1) +
          " 窝  ·  " +
          b.parents.map((k) => (k >= total ? info.alt : "原色")).join(" × ")
      : "可选成鱼 " +
          (n.count(n.species) + n.count(n.species + total)) +
          " 尾   ·   " +
          (n.species + 1) +
          " / " +
          total,
    202,
    116,
    13,
    aqua,
  );
  scene(c, g);
  if (!b) {
    for (let j = 0; j < 2; j++) {
      const x = 13 + j * 193;
      text(c, "亲鱼 " + (j ? "B" : "A"), x + 93, 395, 16);
      for (let r = 0; r < 2; r++) {
        const id = n.species + r * total,
          active = n.pair[j] === id,
          count = n.count(id),
          y = 418 + r * 60;
        plate(
          c,
          x,
          y,
          185,
          51,
          active ? gold : blue,
          active ? milk : "#37577a",
        );
        text(
          c,
          (active ? "✓  " : "") +
            (r ? "✦ " + info.alt : "原色") +
            "   × " +
            count,
          x + 93,
          y + 26,
          16,
          active ? navy : count ? milk : "#87a3be",
        );
      }
    }
    const o = odds(n.pair);
    if (n.valid) {
      text(
        c,
        "每枚卵的稀有花色概率  " + (o.inherit + o.mutation) + "%",
        202,
        561,
        16,
        gold,
      );
      text(
        c,
        "直接遗传 " +
          o.inherit +
          "%    ·    变异 " +
          o.mutation +
          "%    ·    原色 " +
          (100 - o.inherit - o.mutation) +
          "%",
        202,
        589,
        13,
        aqua,
      );
    } else text(c, "需要两尾同种成鱼，可在图鉴查找海域", 202, 571, 15, gold);
    text(c, "可选展缸和暂养箱中的鱼，配对后保留亲鱼", 202, 618, 13);
    button(
      c,
      17,
      643,
      371,
      52,
      n.valid ? "开始繁育   ·   3 枚卵   ·   68 秒" : "成鱼数量不足",
      n.valid ? gold : "#738fa8",
    );
  } else {
    const phase = stage(a),
      pct = clamp((a - 20) / 48, 0, 1);
    for (let j = 0; j < 6; j++) {
      const x = 40 + j * 65;
      if (j < 5) {
        c.fillStyle = j < phase ? aqua : blue;
        c.fillRect(x, 395, 66, 4);
      }
      c.fillStyle = j <= phase ? gold : "#3e6483";
      c.fillRect(x - 6, 391, 12, 12);
      text(c, stages[j], x, 424, 13, j <= phase ? milk : "#81a1bc");
    }
    text(
      c,
      phase === 5
        ? "三尾小鱼已长成"
        : phase === 4
          ? "幼鱼成长  " + Math.floor(pct * 100) + "%"
          : [
              "亲鱼正在靠近",
              "鱼卵正在落到沙床上",
              "卵里的小鱼开始活动",
              "幼鱼正在破壳",
            ][phase],
      202,
      458,
      18,
      gold,
    );
    plate(c, 21, 484, 363, 111, blue);
    b.children.forEach((baby, i) => {
      const x = 82 + i * 120;
      if (a >= 20 + i * 2) {
        const rare = baby.id >= total;
        text(
          c,
          rare ? "✦ " + info.alt : "原色",
          x,
          524,
          16,
          rare ? gold : milk,
        );
        text(
          c,
          baby.origin === "原色" ? "普通花色" : baby.origin,
          x,
          560,
          13,
          aqua,
        );
      } else {
        text(c, "鱼卵 " + (i + 1), x, 524, 15);
        text(c, a < 4 + i * 1.4 ? "待产卵" : "等待破壳", x, 560, 13, aqua);
      }
    });
    text(
      c,
      n.replay >= 0
        ? "回放中 · 不影响繁育结果"
        : a >= duration
          ? "领取后可在暂养箱选择展缸"
          : "还需 " + Math.ceil(duration - a) + " 秒 · 离开后仍会成长",
      202,
      615,
      14,
    );
    if (n.replay >= 0) button(c, 15, 643, 375, 52, "结束回放");
    else if (a >= duration) {
      button(c, 15, 643, 125, 52, "回放成长");
      button(c, 151, 643, 239, 52, "领入暂养箱 × 3", gold);
    } else button(c, 15, 643, 375, 52, "返回展厅");
  }
  if (g.until > g.time) {
    plate(c, 58, 148, 289, 36, navy);
    text(c, g.msg, 202, 166, 14);
  }
  c.restore();
}
