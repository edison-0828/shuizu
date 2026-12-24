import { span } from "../tanks/geometry";
import {
  limit,
  types,
  specs,
  tiers,
  lights,
  price,
  type Asset,
} from "../tanks/catalog";
import { shape } from "../tanks/geometry";
import {
  request,
  quote,
  plan,
  placement,
  commit,
  type Order,
} from "../tanks/transactions";
import type { Store } from "../bridge/storage";
import type { Business } from "../simulation/business";
import type { Studio } from "../tanks/studio";
import { kinds, morphName } from "../../../src/catalog";
import { Fish } from "../../../src/shoal";
import { paintFish } from "../../../src/fishArt";

type Controls = {
  show: (title: string, mode: string) => void;
  line: (text: string, cls?: string) => HTMLDivElement;
  button: (text: string, fn: () => void, gold?: boolean) => HTMLButtonElement;
  tank: (i: number) => void;
};
const label = (a: Asset) => types[a.spec].name + "  Lv." + a.level;
export function workshop(
  store: Store,
  sim: Business,
  studio: Studio,
  ui: Controls,
) {
  const { button, line, tank } = ui,
    s = sim.save;
  let preview: object | null = null;
  function show(title: string) {
    ui.show(title, "work");
    preview = null;
  }
  function summary(a: Asset) {
    const t = span(a);
    return (
      a.id +
      " · " +
      label(a) +
      "\n" +
      t.cols +
      "×" +
      t.rows +
      " 格   /   容量 " +
      limit(a, s.rank) +
      (a.spec === "cylinder" ? "   /   " + lights[a.light] : "")
    );
  }
  function resident(uid: number, selected: boolean, fn: () => void) {
    const f = s.individuals!.find((a) => a.uid === uid)!;
    const el = button(
      "#" +
        uid +
        "  " +
        kinds[f.kind] +
        "\n" +
        morphName(f.kind) +
        " · " +
        f.score +
        " 分",
      fn,
    );
    el.className = "pick";
    el.setAttribute("aria-pressed", String(selected));
    const art = document.createElement("canvas");
    art.width = 104;
    art.height = 76;
    const fish = new Fish(f.kind, 0, 0, 1);
    fish.size = 1;
    fish.beat = 0;
    paintFish(art.getContext("2d")!, fish, 52, 38, 1.45);
    el.prepend(art);
    return el;
  }
  function receipt(r: Order) {
    const q = quote(store.record, r),
      { before, after, cost, capacity } = q,
      i = r.i;
    show(r.action === "upgrade" ? "升级预览" : "确认变更");

    const old = limit(before, s.rank);
    line(tiers[after.level - 1] + "   Lv." + after.level, "tierName");
    line(
      types[after.spec].name +
        "   ·   " +
        after.id +
        "   /   容量 " +
        old +
        " → " +
        capacity,
      "highlight",
    );
    if (r.action === "upgrade") {
      const steps = line("", "stepRow");
      types[after.spec].capacity.forEach((_, j) => {
        const el = document.createElement("span");
        el.innerText =
          "Lv." +
          (j + 1) +
          "\n" +
          limit({ ...after, level: j + 1 }, s.rank) +
          " 只";
        if (j + 1 === after.level) el.className = "next";
        steps.append(el);
      });
      let current = false;
      const compare = button("查看原缸", () => {
        current = !current;
        studio.focus(i, current ? undefined : after);
        compare.innerText = current ? "查看升级后" : "查看原缸";
      });
    } else if (q.swap)
      line(before.id + " " + label(before) + " 将作为空缸入库");
    if (r.action === "light") line("灯色   " + lights[after.light]);
    const balance = s.coins - cost;
    let result: ReturnType<typeof plan> | undefined;
    try {
      result = plan(store.record, r);
    } catch (err) {
      line((err as Error).message, "warning");
    }
    line(
      (cost ? cost + " 金" : "免费") +
        "   ·   余额 " +
        s.coins +
        (balance >= 0 ? " → " + balance : ""),
      "sum",
    );
    studio.focus(i, after, result?.next.save.exhibits[i].residents);
    if (result) {
      const count = result.next.save.exhibits[i].residents.length;
      line(
        "在展 " +
          count +
          " 只  ·  造景保留 " +
          s.exhibits[i].decor.length +
          " 件\n票价 " +
          sim.rep.price +
          " → " +
          result.ticket +
          " 金" +
          (r.action === "upgrade" ? "   ·   成长 +12 XP" : ""),
      );
    }
    if (r.remove.length) line("转入暂养   #" + r.remove.join("、#"));
    if (r.add.length) line("转入展缸   #" + r.add.join("、#"));
    preview = { ...r, cost, capacity, valid: !!result };
    let done = false;
    const btn = button(
      r.action === "upgrade" ? "确认升级" : "确认变更",
      () => {
        if (done || !result) return;
        const final = commit(store, r);
        done = true;
        show(r.action === "upgrade" ? "升级成功" : "布置完成");
        studio.rebuild(i, r.action === "upgrade" || q.swap);
        line("✦  " + tiers[after.level - 1] + "  ✦", "tierName prize");
        line(label(after) + " · " + after.id, "highlight");
        line("容量 " + old + " → " + capacity + " 只", "sum prize");
        if (q.swap) line(before.id + " 已入库 · 可免费复用");
        line("剩余 " + s.coins + " 金   ·   门票 " + final.ticket + " 金");
        button("完成", () => tank(i), true);
        if (after.level < 5)
          button("继续升级", () =>
            receipt(request(store.record, i, "upgrade")),
          );
        else line("已达到最高等级", "highlight");
      },
      true,
    );
    btn.disabled = !result;
    if (q.swap || r.action === "move") button("重新摆放", () => place(r));
    button("取消", () => tank(i));
  }
  function choose(r: Order) {
    const q = quote(store.record, r),
      i = r.i,
      transfer = r.action === "residents",
      uids = s.exhibits[i].uids!;
    show(transfer ? "调整居民" : "选择暂养个体");
    studio.focus(i, q.after);
    const note = line("", "highlight");
    const next = button("核对名单", () => receipt(r), true);
    button("取消", () => tank(i));
    const update = () => {
      const n = uids.length - r.remove.length + r.add.length;
      note.innerText = transfer
        ? "在展 " + n + " / " + q.capacity + "   ·   选中后移到另一侧"
        : "还需选择 " + (q.needed - r.remove.length) + " 只转入暂养箱";
      next.disabled = transfer
        ? n > q.capacity || !(r.add.length + r.remove.length)
        : r.remove.length !== q.needed;
    };
    function list(items: number[], marked: number[]) {
      for (const uid of items) {
        const el = resident(uid, marked.includes(uid), () => {
          const at = marked.indexOf(uid);
          if (at >= 0) marked.splice(at, 1);
          else if (transfer || marked.length < q.needed) marked.push(uid);
          el.setAttribute("aria-pressed", String(marked.includes(uid)));
          update();
        });
      }
    }
    line("在展 · 勾选转入暂养箱");
    list(uids, r.remove);
    if (transfer) {
      const active = new Set(s.exhibits.flatMap((e) => e.uids!));
      const free = s
        .individuals!.filter((f) => !active.has(f.uid))
        .map((f) => f.uid);
      line("暂养箱 · " + free.length + " 只");
      list(free, r.add);
    }
    update();
  }
  function place(r: Order) {
    const { after, needed, swap, cost } = quote(store.record, r),
      i = r.i;
    show("摆放展缸");
    line(summary(after), "highlight");
    line("点按或拖动定位，黄色为观赏点。");
    const status = line("");
    let positioned = false;
    function move(col: number, row: number) {
      if (positioned && col === r.col && row === r.row) return;
      positioned = true;
      r.col = col;
      r.row = row;
      const b = shape({ ...s.tanks[i], col, row }, after, i);
      let error = "";
      try {
        placement(store.record, r);
      } catch (e) {
        error = (e as Error).message;
      }
      status.className = error ? "warning" : "highlight";
      status.innerText =
        error ||
        "可放置   ·   第 " + (col + 1) + " 列，第 " + (row + 1) + " 行";
      studio.draw(b, !error);
      next.disabled = !!error;
      preview = { ...r, cost, valid: !error, error };
    }
    for (const [key, x, z] of [
      ["←", -1, 0],
      ["↑", 0, -1],
      ["↓", 0, 1],
      ["→", 1, 0],
    ] as const)
      button(key, () => move(r.col + x, r.row + z));
    line(
      (cost ? "购置 " + cost + " 金" : "免费") +
        (needed && swap ? "   ·   需暂养 " + needed + " 只" : ""),
    );
    const next = button(
      needed && swap ? "选择暂养" : "下一步",
      () => (needed && swap ? choose(r) : receipt(r)),
      true,
    );
    if (swap) button("重选", () => catalog(i));
    button("取消", () => tank(i));
    studio.place(i, move);
    move(r.col, r.row);
  }
  function catalog(i: number) {
    show("替换展缸");
    studio.focus(i);
    line("展缸仓库   ·   " + s.fleet.stock.length + " 口", "highlight");
    if (!s.fleet.stock.length) line("旧缸会自动入库，再次使用免费。");
    function row(a: Asset, buy: boolean) {
      const t = types[a.spec],
        n = s.fleet.stock.filter((x) => x.spec === a.spec).length;
      const text = buy
        ? t.name +
          "   " +
          t.price +
          " 金\n" +
          t.cols +
          "×" +
          t.rows +
          " 格   Lv.1 · " +
          limit(a, s.rank) +
          " 只" +
          (n ? "   库存 " + n : "")
        : summary(a) + "  ·  免费";
      const el = button(text, () => {
        const r = request(
          store.record,
          i,
          buy ? "buy" : "reuse",
          buy ? a.spec : a.id,
        );
        show("规格预览");
        studio.focus(i, a);
        line(summary(quote(store.record, r).after), "highlight");
        line(
          "容量上限   " +
            t.capacity[4] +
            " 只   ·   " +
            (buy ? t.price + " 金" : "仓库复用免费"),
        );
        const gap = (buy ? t.price : 0) - s.coins;
        if (gap > 0) line("还差 " + gap + " 金", "warning");
        if (n && buy) line("仓库已有 " + n + " 口同规格展缸，可返回免费选用。");
        button("选择位置", () => place(r), true).disabled = gap > 0;
        button("重选", () => catalog(i));
        button("取消", () => tank(i));
      });
      el.className = "pick";
      const icon = document.createElement("span");
      icon.className = "mini " + a.spec;
      icon.innerText = "L" + a.level;
      el.prepend(icon);
    }
    for (const a of s.fleet.stock) row(a, false);
    line("购置新缸   ·   余额 " + s.coins + " 金", "highlight");
    for (const spec of specs) row({ spec, id: "", level: 1, light: 0 }, true);
    button("返回", () => tank(i));
  }
  function showcase(i: number, level: number) {
    const a = { ...s.fleet.active[i], level };
    show("五级外观 · " + types[a.spec].name);
    studio.focus(i, a);
    line("自由预览 · 不消耗金币", "highlight");
    const details = [
      "暖木板与铆钉，琥珀色底砂",
      "银色包角与冰蓝灯带",
      "碧玉底座与摇曳的水草",
      "悬浮金边与双层流光",
      "棱面水晶与极光水色",
    ];
    for (let j = 1; j <= 5; j++) {
      const b = button(
        "Lv." +
          j +
          "   " +
          tiers[j - 1] +
          "  ·  " +
          limit({ ...a, level: j }, s.rank) +
          " 只\n" +
          details[j - 1],
        () => showcase(i, j),
      );
      b.className = "pick grade g" + j;
      b.setAttribute("aria-pressed", String(level === j));
    }
    button("返回展缸", () => tank(i), true);
  }
  function menu(i: number) {
    const a = s.fleet.active[i];
    line(
      tiers[a.level - 1] +
        "   ·   " +
        span(a).cols +
        "×" +
        span(a).rows +
        " 格",
      "tierName",
    );
    button(
      a.level === 5 ? "已满级" : "升级 · " + price(a) + " 金",
      () => receipt(request(store.record, i, "upgrade")),
      true,
    ).disabled = a.level === 5;
    button("替换展缸", () => catalog(i));
    button("五级预览", () => showcase(i, a.level));
    button("移动", () => place(request(store.record, i, "move")));
    button("调整居民", () => choose(request(store.record, i, "residents")));
    if (a.spec === "cylinder")
      button("灯色 · " + lights[a.light], () => {
        const r = request(store.record, i, "light");
        r.light = (a.light + 1) % 3;
        receipt(r);
      });
  }
  return { menu, preview: () => preview };
}
