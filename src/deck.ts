import { intro, revealEnd } from "./hatchery/timeline";
import { quote } from "./decorShop";
import { type C, box, step, label, cream, brass, ink } from "./fishing/pixels";
import { glyph, type Glyph } from "./hallIcons";
import type { Game } from "./game";
import { mapLeft, screenFit } from "./viewport";
import { emblem } from "./growthArt";
import { wings, threshold, maxRank } from "./ranks";
import { floors, furniture } from "./interior";
import { objectArt, paving } from "./interiorArt";
import { discovered } from "./fishing/prize";
import { total, speciesCount } from "./catalog";
export function plate(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  hot = false,
  icon?: Glyph,
) {
  step(c, x, y + 3, w, h, "#05132b", 6);
  step(c, x, y, w, h, hot ? "#a65725" : "#041938", 5);
  step(c, x + 2, y + 2, w - 4, h - 5, hot ? "#fff4a6" : "#4992a6", 4);
  step(c, x + 4, y + 4, w - 8, h - 10, hot ? brass : "#133958", 3);
  box(c, x + 8, y + 4, w - 16, 2, "#ffffff4a");
  if (icon) glyph(c, icon, x + 25, y + h / 2, 1.9);
  label(
    c,
    text,
    x + w / 2 + (icon ? 13 : 0),
    y + h / 2,
    Math.min(21, (w - (icon ? 44 : 15)) / Math.max(1, text.length * 0.9)),
    hot ? ink : cream,
  );
}
type Action = () => void;
export function deck(
  g: Game,
  watch: (i: number) => void,
  c?: C,
  px = -1,
  py = -1,
) {
  const h = g.hall,
    d = g.designer,
    a = g.growth,
    s = g.save,
    W = screenFit.width,
    L = mapLeft(),
    w = Math.min(244, L - 24),
    l = (L - w) / 2,
    r = W - l - w,
    theme = wings[h.wing];
  let action: Action | undefined;
  function btn(
    x: number,
    y: number,
    v: number,
    height: number,
    name: string,
    fn: Action,
    hot = false,
    icon?: Glyph,
  ) {
    if (c) plate(c, x, y, v, height, name, hot, icon);
    if (px >= x && px < x + v && py >= y && py < y + height) action = fn;
  }
  function text(str: string, x: number, y: number, size = 17, col = cream) {
    if (c) label(c, str, x, y, size, col);
  }
  if (c) {
    for (const x of [l, r]) {
      step(c, x - 6, 12, w + 12, 695, "#041a38ed", 7);
      box(c, x + 4, 16, w - 8, 2, theme.light);
    }
    step(c, L, 7, 821, 43, "#052241dc", 4);
    step(c, L, 695, 821, 25, "#051a35dc", 3);
  }
  text(
    "我的水族世界",
    l + w / 2,
    51,
    Math.min(24, Math.floor((w - 12) / 6)),
    brass,
  );
  text(theme.name, L + 102, 28, 21, theme.light);
  text("展缸 " + h.size.tanks + " / " + h.limit, L + 301, 28);
  text("在展 " + h.size.fish + " / " + h.size.space + " 尾", L + 497, 28);
  text("金币 " + s.coins, L + 703, 28, 20, brass);
  const left = (y: number, str: string, fn: Action, hot = false) =>
    btn(l + 3, y, w - 6, 58, str, fn, hot);
  const right = (
    y: number,
    str: string,
    fn: Action,
    hot = false,
    icon?: Glyph,
  ) => btn(r + 3, y, w - 6, 59, str, fn, hot, icon);
  if (d.open) {
    const tag = (k: number) => {
      const cost = quote(d.room, d.category, k);
      return cost ? cost + "金" : d.category ? "库存" : "已购";
    };
    text("展厅装修", l + w / 2, 105, 21, theme.light);
    ["地板", "绿植", "座椅", "灯光", "移动地图"].forEach((name, i) =>
      left(
        154 + 69 * i,
        name,
        () => {
          d.category = i;
          d.choice = 0;
          d.selected = -1;
          d.message = "";
        },
        d.category === i,
      ),
    );
    left(531, "撤销", () => d.action("undo"));
    left(615, "完成装修", () => d.close(), true);
    text(d.category === 4 ? "拖动地面" : "选择样式", r + w / 2, 55, 21, brass);
    if (d.category === 0) {
      floors.forEach((name, i) => {
        const y = 98 + i * 76;
        right(
          y,
          "　 " + name + " " + tag(i),
          () => (d.choice = i),
          d.choice === i,
        );
        if (c) paving(c, r + 16, y + 15, i, h.wing, 0);
      });
      right(591, "整厅铺设", () => d.action("fill"), true);
    } else if (d.category < 4) {
      for (let i = 0; i < 3; i++) {
        const k = 3 * (d.category - 1) + i,
          y = 125 + i * 125;
        btn(
          r + 4,
          y,
          w - 8,
          108,
          "",
          () => {
            d.choice = i;
            d.selected = -1;
          },
          d.choice === i,
        );
        if (c) objectArt(c, k, r + w / 2, y + 66, g.time, h.wing);
        text(
          furniture[k] + " " + tag(k),
          r + w / 2,
          y + 86,
          16,
          d.choice === i ? ink : cream,
        );
      }
      if (d.selected >= 0) right(580, "收回库存", () => d.action("remove"));
    } else text("滚轮也可浏览", r + w / 2, 125);
    text(
      d.message ||
        [
          "首次铺设购买本厅款式 · 之后可免费铺设",
          "点空地购买或复用 · 拖动免费 · 收回本厅库存",
          "点空地购买或复用 · 拖动免费 · 收回本厅库存",
          "点空地购买或复用 · 拖动免费 · 收回本厅库存",
          "上下拖动地图",
        ][d.category],
      W / 2,
      707,
      16,
      d.message ? "#ffb193" : cream,
    );
  } else if (h.preview) {
    text("布置展缸", l + w / 2, 160, 21);
    right(
      480,
      h.selected === h.tanks.length ? "建造 " + h.cost + " 金" : "确认移动",
      () => h.place(),
      true,
    );
    right(565, "取消", () => h.cancel());
    text(
      h.valid ? "拖动展缸到合适位置" : "请避开家具、展缸和观赏通道",
      W / 2,
      707,
      17,
      h.valid ? cream : "#ff988d",
    );
  } else {
    left(
      89,
      "Lv." +
        a.rank +
        (a.due ? (a.cost ? "  扩建" : "  升级领奖") : "  成长 ›"),
      () => (a.open = true),
      a.due && !a.shortage,
    );
    if (c) {
      box(c, l + 12, 158, w - 24, 7, ink);
      box(c, l + 12, 158, (w - 24) * a.progress, 7, theme.light);
    }
    text(
      a.rank === maxRank
        ? "已满级"
        : a.due
          ? a.shortage
            ? "还差 " + a.shortage + " 金"
            : "可升级 · " + a.xp + " XP"
          : a.xp + " / " + threshold(a.rank + 1) + " XP",
      l + w / 2,
      187,
      16,
    );
    wings.forEach((item, i) => {
      const y = 214 + 57 * i;
      if (i < a.count) {
        btn(
          l + 3,
          y,
          w - 6,
          50,
          "　" + item.name,
          () => a.select(i),
          i === h.wing,
        );
      } else {
        if (c) {
          step(c, l + 4, y, w - 8, 50, "#0c2741", 4);
          emblem(c, i, l + 24, y + 26, 2);
        }
        text(item.name, l + w / 2 + 13, y + 18, 16, "#bdd6ea");
        text("Lv." + item.at + " 开放", l + w / 2 + 13, y + 36, 13, "#88a9bf");
      }
      if (c && i < a.count) emblem(c, i, l + 25, y + 26, 2.6);
    });
    btn(
      l + 3,
      560,
      w - 6,
      58,
      g.returns.signed ? "营业报告" : "每日签到",
      () => g.returns.show(),
      !g.returns.signed,
      "ticket",
    );
    const n = g.journal.available;
    btn(
      l + 3,
      629,
      w - 6,
      61,
      n ? "任务成就 · " + n : "任务与成就",
      () => g.journal.show(),
      n > 0,
      "coin",
    );
    right(
      36,
      "人气 " + h.rep.value,
      () => (h.reportOpen = true),
      false,
      "whale",
    );
    right(
      105,
      "票价 " + h.price + " 金",
      () => (h.reportOpen = true),
      false,
      "ticket",
    );
    right(
      192,
      h.camera.overview ? "返回展厅" : "全景地图",
      () => (h.camera.overview = !h.camera.overview),
    );
    right(260, "自由装修", () => d.enter());
    right(
      328,
      h.local.length >= h.limit ? "本厅已满" : "建缸 " + h.cost + "金",
      () => h.build(),
      false,
      "build",
    );
    right(
      415,
      "暂养箱 " + s.stock.reduce((n, _, k) => n + g.exhibits.reserve(k), 0),
      () => {
        let i = s.tanks.findIndex(
          (t, j) =>
            (t.wing ?? 0) === h.wing &&
            s.exhibits[j].residents.length < h.capacity(j),
        );
        if (i < 0) i = s.tanks.findIndex((t) => (t.wing ?? 0) === h.wing);
        watch(i);
        g.exhibits.tab = "fish";
        const first = s.stock.findIndex((_, k) => g.exhibits.reserve(k) > 0);
        g.exhibits.page = Math.max(0, Math.floor(first / 6));
      },
    );
    right(
      483,
      g.nursery.brood
        ? g.nursery.ready
          ? "领取新生"
          : g.nursery.brood.elapsed >= intro && g.nursery.time < revealEnd
            ? "待揭晓"
            : "繁育中"
        : "繁育室",
      () => {
        g.nursery.open = true;
        g.nursery.advance(0);
      },
      false,
      "egg",
    );
    right(
      551,
      "图鉴 " + speciesCount(discovered(s)) + "/" + total,
      () => (g.atlas.page = "book"),
      false,
      "book",
    );
    right(626, "出海钓鱼", () => g.goFishing(), true, "boat");
    text(
      h.camera.overview
        ? "点选地图定位"
        : h.extra
          ? "上下滑动地板浏览 · 点击观赏 · 拖动移缸"
          : "售票 " +
            s.tickets +
            "  ·  拍照 " +
            s.photos +
            "    ｜    点鱼缸观赏 · 拖动移缸",
      W / 2,
      707,
      16,
    );
  }
  if (action) {
    action();
    return true;
  }
  return false;
}
