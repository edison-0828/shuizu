import type { Game } from "../game";
import { accents, baseId, entries, morphName, morphOf } from "../catalog";
import {
  type C,
  box,
  label,
  cream,
  brass,
  step,
  halo,
  ink,
} from "../fishing/pixels";
import { bottomDweller } from "../life/registry";
import { rareSpecies, special } from "./genetics";
import { egg, glint, burst, rays, filigree, orbit } from "./eggArt";
import {
  burstAt,
  smooth,
  stage,
  stages,
  intro,
  duration,
  revealEnd,
} from "./timeline";
import { aqua, muted, navy, swim, panel, button } from "./art";
const { sin, cos, PI } = Math;
function water(
  c: C,
  bg: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  t: number,
) {
  c.drawImage(bg, x, y, w, h);
  box(c, x, y, w, h, "#041c4377");
  for (let j = 0; j < 23; j++) {
    const px = x + 10 + ((j * 61) % (w - 20)) + 4 * sin(t + j),
      py = y + h - 6 - ((j * 113 + t * 19) % (h - 12));
    box(c, px, py, 2 + (j % 3), 2 + (j % 3), "#acffff88");
  }
}
function laying(c: C, g: Game, bg: HTMLImageElement) {
  const b = g.nursery.brood!,
    t = g.time,
    a = g.nursery.time;
  panel(c, 0, 129, 1100, 428, aqua, navy);
  c.save();
  c.beginPath();
  c.rect(7, 136, 1086, 414);
  c.clip();
  water(c, bg, 7, 136, 1086, 414, t);
  for (let i = 0; i < 2; i++) {
    const dir = i ? -1 : 1,
      approach = smooth(a / 4),
      leave = smooth((a - 7) / 3);
    const x =
      550 - dir * (330 - approach * 205 + leave * 615 + 15 * sin(t * 1.7 + i));
    swim(
      c,
      i,
      b.parents[i],
      x,
      287 + sin(t * 1.6 + i) * 15 - 70 * leave,
      t,
      3.26,
      dir * Math.tanh((0.22 - leave) * 9),
    );
  }
  for (let j = 0; j < 8; j++) {
    const u = (a * 0.38 + j * 0.33) % 1;
    c.globalAlpha = sin(u * PI) * (1 - smooth((a - 6) / 3));
    label(
      c,
      "♥",
      550 + 44 * sin(j * 5 + u),
      310 - u * 146,
      13 + (j % 4) * 4,
      "#ff9ab0",
    );
  }
  c.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const age = a - 4 - i * 1.32;
    if (age <= 0) continue;
    const drop = smooth(age / 2.5),
      rise = smooth((a - 8.75) / 1.25);
    c.save();
    c.translate(
      550 + (256 + 114 * rise) * (i - 1) * drop,
      314 +
        139 * drop -
        24 * sin(drop * PI) +
        sin(t * 2 + i) * 5 * (1 - rise) -
        145 * rise,
    );
    const s = (0.81 + 0.19 * rise) * smooth(age / 0.6);
    c.scale(s, s);
    egg(c, age, t + i, 10, aqua);
    c.restore();
  }
  c.restore();
}
function capsule(c: C, g: Game, bg: HTMLImageElement, i: number) {
  const n = g.nursery,
    b = n.brood!,
    id = b.children[i].id,
    t = g.time,
    a = n.time,
    age = a - burstAt(i),
    m = morphOf(id);
  const rare = special(id),
    focus = age >= -1.55 && age < 2.45;
  const charge = smooth((age + 1.55) / 1.55);
  const tone =
    age < -1.55 ? aqua : m === 3 ? accents[3] : rare ? "#ffdb79" : accents[m];
  const x = 180 + i * 370;
  c.save();
  c.translate(x, 343);
  const scale = 1 + 0.035 * charge * (1 - smooth((age - 1.4) / 1));
  c.scale(scale, scale);
  if (focus && rare) {
    c.save();
    c.globalAlpha = charge * (1 - smooth((age - 1.6) / 0.85));
    halo(c, 0, 0, 280, tone + "85");
    c.restore();
  }
  panel(c, -167, -201, 334, 402, tone, navy);
  panel(c, -158, -192, 316, 384, tone + "80", "#0b2947");
  c.save();
  c.beginPath();
  c.rect(-152, -186, 304, 290);
  c.clip();
  water(c, bg, -152, -186, 304, 290, t + i);
  box(
    c,
    -152,
    -186,
    304,
    290,
    rare && age >= -1.55 ? "#2f105167" : "#02173748",
  );
  c.translate(0, -35);
  const glow = charge * (1 - smooth((age - 1.4) / 1));
  if (focus || (age >= 0 && rare))
    rays(
      c,
      t + i,
      tone,
      glow * (rare ? 1.8 : 1.1) + (rare ? charge * 0.52 : 0),
    );
  if (rare) orbit(c, t, tone, charge);
  if (age < 0) {
    for (let j = 0; j < 14; j++) {
      const angle = t + charge * 2.6 + j * 2.4,
        r = (97 + 24 * sin(j * 3 + t)) * (1 - charge * 0.42);
      glint(
        c,
        cos(angle) * r,
        sin(angle) * r * 0.88,
        2 + 4 * sin(t * 3 + j) + charge * 4,
        tone,
      );
    }
    egg(c, a - 4 - i * 1.32, t + i, -age, tone);
  } else {
    const growth = smooth((a - revealEnd) / (duration - revealEnd)),
      bed = bottomDweller(baseId(id)),
      u = t * 0.67 + 2 * i;
    const s =
      (1.38 + growth * 1.88 + 2.08 * (1 - smooth((age - 1.22) / 1.25))) *
      smooth(age / 0.48);
    const dir = bed
      ? 1
      : 1 + smooth((age - 2) / 1.7) * (Math.tanh(5 * cos(u)) - 1);
    halo(c, 0, 0, 138, tone + (rare ? "80" : "45"));
    swim(
      c,
      i,
      id,
      bed ? 0 : sin(u) * 32 * smooth((age - 1) / 2),
      bed
        ? 54 * smooth((age - 1) / 2)
        : sin(t * 1.8 + i) * 10 - 13 * sin(PI * smooth(age / 1.18)),
      t,
      s,
      dir,
    );
    burst(c, age, t, tone, rare);
  }
  c.restore();
  if (rare) filigree(c, t, tone, charge);
  const title =
    age < 0
      ? "秘卵  0" + (i + 1)
      : rareSpecies(id)
        ? m >= 2
          ? "双重珍稀"
          : "稀有物种"
        : m >= 2
          ? "珍稀花色"
          : m === 1
            ? "异色新生"
            : "新生伙伴";
  step(c, -104, -179, 208, 36, rare && age >= 0 ? tone : navy, 6);
  label(c, title, 0, -160, 20, rare && age >= 0 ? ink : cream);
  glint(c, -123, -160, 9, tone);
  glint(c, 123, -160, 9, tone);
  const fresh =
    age >= 0 &&
    !g.save.stock[id] &&
    !g.save.best?.[id] &&
    !b.children.slice(0, i).some((child) => child.id === id);
  if (fresh) {
    step(c, -142, 64, 82, 31, navy, 4);
    label(c, "新发现", -101, 80, 17, brass);
  }
  label(
    c,
    age < 0 ? (focus ? "即将破壳" : "未知生物") : entries[baseId(id)].name,
    0,
    131,
    25,
    cream,
  );
  label(
    c,
    age < 0
      ? "✦   ✦   ✦"
      : morphName(id) +
          "   ·   " +
          (a >= duration ? "成年" : a < revealEnd ? "初生" : "成长中"),
    0,
    168,
    19,
    tone,
  );
  if (focus && age >= 0) {
    const r = 1 - smooth(age / 0.7);
    if (r > 0) {
      c.globalAlpha = r * 0.85;
      halo(c, 0, -30, 220, "#fffedb");
      c.globalAlpha = 1;
    }
    for (let j = 0; j < (rare ? 18 : 6); j++) {
      const angle = j * 2.4 + t * 0.45;
      glint(
        c,
        cos(angle) * 164,
        sin(angle) * 194,
        4 + sin(j + t * 5) * 5,
        tone,
      );
    }
  }
  c.restore();
}
export function incubator(c: C, g: Game, bg: HTMLImageElement) {
  const n = g.nursery,
    b = n.brood!,
    a = n.time,
    replay = n.replay >= 0;
  const reveal = a >= intro && a < revealEnd;
  const focus = Math.floor((a - intro) / 4);
  if (a < 10) laying(c, g, bg);
  else {
    const i = Math.floor((a - intro) / 4);
    const magic = reveal && special(b.children[i].id);
    const u = a - intro - i * 4;
    for (const j of [0, 1, 2]) {
      capsule(c, g, bg, j);
      if (magic && j !== i) {
        c.save();
        c.globalAlpha = 0.45 * smooth(u) * (1 - smooth(u - 3));
        step(c, 12 + j * 370, 138, 336, 415, navy, 9);
        c.restore();
      }
    }
  }
  if (a >= 9.68 && a < 10.42) {
    c.save();
    c.globalAlpha = 0.8 * (1 - smooth(Math.abs(a - 10) / 0.34));
    for (let j = 0; j < 3; j++) halo(c, 180 + j * 370, 308, 227, "#c3fff9");
    c.restore();
  }
  const status = replay
    ? "成长回放"
    : reveal
      ? "第 " + (focus + 1) + " 枚秘卵"
      : stages[stage(a)];
  const info = n.ready
    ? "已长成   ·   领取后收录图鉴"
    : reveal
      ? "破壳揭晓"
      : a < 10
        ? "亲本不会消耗"
        : a < 20
          ? "正在孕育新生命"
          : "幼体正在长大";
  label(c, status + "    /    " + info, 550, 101, 21, cream);
  const p = (replay ? a : b.elapsed) / duration;
  step(c, 5, 573, 1090, 12, "#215175", 3);
  if (p > 0.005) step(c, 5, 573, 1090 * p, 12, aqua, 3);
  glint(c, 5 + p * 1090, 579, 10, cream);
  label(
    c,
    b.parents.map((k) => entries[baseId(k)].name).join("   ×   "),
    228,
    626,
    21,
    cream,
  );
  label(
    c,
    replay
      ? "回放不改变结果"
      : b.elapsed >= duration
        ? "本窝已长成"
        : "距成年 " +
          Math.ceil(duration - b.elapsed) +
          " 秒   ·   离开后继续成长",
    228,
    660,
    17,
    muted,
  );
  if (n.ready) button(c, 490, 611, 219, 60, "成长回放");
  button(
    c,
    739,
    611,
    356,
    60,
    replay
      ? "结束回放"
      : n.ready
        ? "全部领取   ·   暂养箱"
        : reveal
          ? b.elapsed >= revealEnd
            ? "跳过揭晓"
            : "后台成长"
          : "后台成长",
    n.ready,
  );
}
