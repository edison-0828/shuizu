import type { Game } from "./game";
import {
  type C,
  box,
  label,
  step,
  brass,
  cream,
  ink,
  disk,
  halo,
} from "./fishing/pixels";
import { glyph } from "./hallIcons";
import { emblem } from "./growthArt";
import { wings } from "./ranks";
import { frame, action, chest } from "./pixelPanels";
import { screenFit } from "./viewport";
import { offlineLimit, stampCoins } from "./economy";
import { estimate } from "./returns";
const mint = "#84f4db",
  sky = "#9ac6db",
  navy = "#092642";
const origin = () => screenFit.width / 2 - 540;
function duration(s: number) {
  const hours = Math.floor(s / 3600);
  return s < 60
    ? s + " 秒"
    : (hours ? hours + " 小时 " : "") + Math.floor((s % 3600) / 60) + " 分";
}
function coast(c: C, t: number) {
  c.save();
  c.translate(43, 142);
  const night = [
    "#10244d",
    "#163461",
    "#23467b",
    "#34598c",
    "#536d9e",
    "#947ba1",
    "#ea9b84",
  ];
  night.forEach((tone, i) => box(c, 0, i * 14, 384, 14, tone));
  for (let i = 0; i < 34; i++) {
    const x = 8 + ((i * 87) % 364),
      y = 5 + ((i * 23) % 63);
    box(c, x, y, 2, 2, i % 4 ? "#96d2f6" : cream);
    if (Math.sin(i + t * 2) > 0.85) {
      box(c, x - 2, y, 6, 2, cream);
      box(c, x, y - 2, 2, 6, cream);
    }
  }
  disk(c, 300, 49, 27, "#fab26d");
  disk(c, 300, 47, 24, "#ffedaf");
  for (let i = 0; i < 48; i++) {
    const h =
      7 + Math.round(9 * (1 + Math.sin(i * 0.36)) + 5 * Math.cos(i * 0.89));
    box(c, i * 8, 98 - h, 8, h, "#264575");
  }
  box(c, 0, 98, 384, 49, "#12527b");
  for (let i = 0; i < 72; i++) {
    const x = ((i * 97 + Math.round(5 * Math.sin(t + i))) % 352) + 6;
    box(
      c,
      x,
      100 + ((i * 27) % 45),
      7 + (i % 15),
      2,
      Math.abs(x - 300) < 31 ? "#ffca83" : i % 3 ? "#267fa5" : "#6ac4ce",
    );
  }
  for (let i = 0; i < 6; i++)
    box(c, 0, 111 - i * 5, 160 - i * 14, 9, "#0a284a");
  box(c, 79, 47, 20, 48, "#ffedbf");
  box(c, 92, 47, 7, 48, "#c78661");
  for (const y of [56, 75]) box(c, 79, y, 20, 9, "#ef7355");
  box(c, 73, 42, 32, 6, ink);
  box(c, 79, 29, 20, 13, ink);
  box(c, 82, 31, 14, 10, "#ffe876");
  box(c, 88, 31, 2, 10, "#e69750");
  for (let i = 0; i < 5; i++)
    box(c, 87 - i * 3, 17 + i * 2, 4 + i * 6, 3, "#f68152");
  for (let i = 0; i < 25; i++)
    box(c, 99 + i * 6, 33 - Math.floor(i * 0.5), 6, 6 + i, "#ffea9225");
  glyph(c, "boat", 207, 104 + Math.round(2 * Math.sin(t * 2)), 4);
  c.restore();
}
function report(c: C, g: Game) {
  const d = g.returns.data.latest,
    rate = estimate(g.save, g.hall.rep);
  frame(c, 26, 121, 418, 540, "#103758", "#386484");
  coast(c, g.time);
  const date = d ? new Date(d.at) : null;
  label(
    c,
    date
      ? "离线营业 · " + (date.getMonth() + 1) + " 月 " + date.getDate() + " 日"
      : "离线营业预估",
    235,
    318,
    22,
    cream,
  );
  const coins = d?.income ?? Math.floor(rate.rate * offlineLimit) * rate.price;
  glyph(c, "coin", 130, 369, 3.5);
  label(c, "+" + coins + " 金", 258, 369, 34, brass);
  const values = d
    ? [
        ["离开时长", duration(d.seconds)],
        ["结算时长", duration(d.worked)],
        ["营业展厅", d.halls + " 个"],
        ["售票明细", d.tickets + " 张 × " + d.price + " 金"],
        ["返馆当日任务", d.today + " 张"],
      ]
    : [
        ["离线时长上限", "8 小时"],
        ["营业展厅", rate.halls + " 个"],
        ["常规票价", rate.price + " 金"],
        ["预计每小时", (rate.rate * 3600).toFixed(1) + " 张"],
        ["预计 8 小时", Math.floor(rate.rate * offlineLimit) + " 张"],
      ];
  values.forEach(([k, v], i) => {
    const y = 425 + i * 36;
    box(c, 54, y + 17, 361, 1, "#295574");
    label(c, k, 127, y, 17, sky);
    label(c, v, 318, y, 18, cream);
  });
  label(
    c,
    d
      ? d.income
        ? "收益已自动入账"
        : "不足一张票的客流已保留"
      : "离线后自动营业，返回时入账",
    235,
    605,
    18,
    mint,
  );
  label(c, "最多结算 8 小时 · 不含临时热度", 235, 636, 16, sky);
}
function reveal(c: C, remaining: number, gold: number, badge?: number) {
  const age = 2 - remaining,
    tint = badge === undefined ? brass : wings[badge].light;
  c.save();
  c.globalAlpha = Math.min(1, age * 8, remaining * 3);
  c.translate(756, 257 + 16 * Math.exp(-6 * age) * Math.sin(age * 13));
  frame(c, -291, -138, 582, 275, "#072644", brass);
  halo(c, 0, -20, 140, tint + "77");
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12 + age * 0.45;
    const r = 80 + 20 * Math.sin(4 * age + i * 15);
    const x = Math.round(r * 1.65 * Math.cos(a)),
      y = Math.round(r * 0.78 * Math.sin(a)) - 15;
    box(c, x - 1, y - 4, 3, 9, i % 2 ? brass : cream);
    box(c, x - 4, y - 1, 9, 3, i % 2 ? brass : cream);
  }
  label(
    c,
    badge === undefined ? "海风宝箱" : "全新展厅纪念章",
    0,
    -109,
    22,
    cream,
  );
  if (badge !== undefined) {
    disk(c, 0, -16, 58, brass);
    disk(c, 0, -16, 54, "#713f31");
    disk(c, 0, -16, 50, wings[badge].dark);
    emblem(c, badge, 0, -16, 8);
    label(c, wings[badge].name, 0, 68, 24, tint);
  } else {
    c.save();
    c.scale(2.5, 2.5);
    chest(c, 0, -6, true, age);
    c.restore();
  }
  label(c, "额外奖励  +" + gold + " 金", 0, 105, 21, brass);
  c.restore();
}
export function returnView(c: C, g: Game) {
  const a = g.returns,
    d = a.data,
    s = d.stamp;
  box(c, 0, 0, screenFit.width, 720, "#001125cb");
  c.save();
  c.translate(origin(), 0);
  frame(c, 0, 28, 1080, 662, navy, "#4d9fb7");
  box(c, 15, 37, 1050, 3, brass);
  glyph(c, "whale", 65, 80, 4);
  label(c, "营业报告", 174, 80, 28, cream);
  glyph(c, "coin", 347, 80, 2.5);
  label(c, String(g.save.coins), 425, 81, 20, brass);
  label(c, "海风签到", 641, 81, 26, cream);
  label(c, "连续 " + a.streak + " 天", 866, 81, 20, mint);
  action(c, 982, 53, 73, 54, "关闭", false, true);
  report(c, g);
  for (let i = 0; i < 7; i++) {
    const x = 464 + (i % 4) * 149,
      y = i < 4 ? 121 : 257,
      w = i === 6 ? 289 : 140;
    const done = i < a.index || (i === a.index && a.signed),
      now = i === a.index && !a.signed;
    frame(
      c,
      x,
      y,
      w,
      125,
      now ? "#594127" : done ? "#104a51" : "#103758",
      now ? brass : done ? mint : "#37637d",
    );
    const mid = x + w / 2;
    label(
      c,
      "第 " + (i + 1) + " 天" + (now ? " · 今天" : ""),
      mid,
      y + 23,
      17,
      now ? brass : cream,
    );
    if (i === 2 || i === 6) chest(c, mid, y + 63, done, g.time);
    else
      glyph(c, "coin", mid, y + 61 + Math.round(Math.sin(g.time * 2 + i)), 3);
    const prize = "+" + stampCoins[i] * a.scale + " 金";
    label(
      c,
      done
        ? "已签到"
        : prize + (i === 2 ? " + ?" : i === 6 ? " + 惊喜宝箱" : ""),
      mid,
      y + 103,
      17,
      done ? mint : brass,
    );
  }
  const badges = d.badges;
  label(c, "展厅纪念章   " + badges.length + " / 6", 566, 417, 19, cream);
  label(c, "每逢第 7 天获得一枚，集齐为止", 876, 417, 16, sky);
  wings.forEach((w, i) => {
    const x = 513 + 96 * i,
      owned = badges.includes(i);
    frame(
      c,
      x - 34,
      443,
      68,
      60,
      owned ? w.dark : "#0c304c",
      owned ? brass : "#285375",
    );
    c.save();
    c.globalAlpha = owned ? 1 : 0.28;
    emblem(c, i, x, 472, 4.5);
    c.restore();
    label(c, w.name, x, 522, 15, owned ? w.light : sky);
  });
  const signed = a.signed && s;
  const reward = signed
    ? "今日已领 " +
      s.amount +
      " 金" +
      (s.bonus ? "（含惊喜 " + s.bonus + " 金）" : "") +
      (s.badge !== undefined ? " · " + wings[s.badge].name + "纪念章" : "")
    : "第 3、7 天加赠随机金币 · 本地零点刷新，漏签重新开始";
  label(c, reward, 758, 565, 17, signed ? mint : sky);
  action(
    c,
    468,
    595,
    576,
    62,
    signed
      ? "返回水族馆"
      : "签到领取  +" +
          stampCoins[a.index] * a.scale +
          " 金" +
          ([2, 6].includes(a.index) ? "  ·  开启宝箱" : ""),
    true,
  );
  if (a.flash > 0 && s?.bonus) {
    reveal(c, a.flash, s.bonus, s.badge);
  } else if (a.flash > 0) {
    c.save();
    c.globalAlpha = Math.min(1, a.flash * 2);
    const k = 1 - a.flash / 2;
    for (let i = 0; i < 14; i++) {
      const x = 475 + i * 42,
        y = 590 - 135 * k + 44 * Math.sin(k * 6 + i);
      box(c, x - 1, y - 5, 3, 11, brass);
      box(c, x - 5, y - 1, 11, 3, cream);
    }
    c.restore();
  }
  c.restore();
}
export function returnTap(g: Game, px: number, y: number) {
  const x = px - origin(),
    a = g.returns;
  if (x < 0 || x > 1080 || y < 28 || y > 690 || (x > 970 && y < 115)) {
    a.open = false;
    return;
  }
  if (x < 468 || x > 1044 || y < 595 || y > 657) return;
  if (a.signed) {
    a.open = false;
    return;
  }
  const prize = a.sign();
  if (prize) g.ping(prize.bonus ? 1175 : 784);
  else g.note("请检查设备日期");
}
