import { tour, canTour } from "../building/presets";
import type { Store } from "../bridge/storage";
import { floors, furniture } from "../../../src/interior";
import { pieces } from "../../../src/exhibits";
import { floorPrices, furniturePrices } from "../../../src/economy";
import { inventory } from "../../../src/decorShop";
import type { Studio } from "../tanks/studio";
import { estimate, Project } from "../building/project";
import { Tools } from "../building/tools";
import { gestures } from "../building/gestures";
import type { DesignView } from "../building/view";
import { X, Z, span } from "../tanks/geometry";
import { anchor } from "../building/reef";
import { types } from "../tanks/catalog";
import { icon, skin } from "./buildSkin";

export function designer(
  store: Store,
  studio: Studio,
  view: DesignView,
  rig: Parameters<typeof gestures>[1],
  closeHud: () => void,
) {
  const style = document.createElement("style");
  style.textContent = skin;
  document.head.append(style);
  const main = document.querySelector("main")!,
    ui = document.createElement("div");
  ui.id = "designer";
  main.append(ui);
  ui.innerHTML =
    '<div id="rail"></div><div id="desk"><div class="band"><strong></strong><span></span></div><div id="rack"></div><div class="bill"><div id="billText"></div><div id="due" class="row"></div></div></div><div id="hint"></div>';
  const node = (id: string) => document.getElementById(id)!;
  const rack = node("rack"),
    rail = node("rail"),
    hint = node("hint"),
    due = node("due");
  let t: Tools,
    session: Project | undefined,
    saved = { ...rig.goal },
    tab = 0,
    inspect = false,
    dialog = "",
    hiddenFish = false;
  const input = gestures(document.querySelector("canvas")!, rig, view, {
    active: () => !!session,
    inspect: () => inspect,
    reef: () => t.reef >= 0,
    pan: () => !!dialog || t.tool === "pan",
    down(p) {
      t.down(p);
      draw();
    },
    move(p) {
      t.move(p);
      draw();
    },
    up() {
      t.up();
      if (t.tool === "select" && t.reef < 0 && t.selected) tab = 0;
      refresh();
    },
    cancel() {
      t.cancel();
      refresh();
    },
  });
  function draw() {
    view.render(
      t.plan,
      t.selected,
      t.reef,
      inspect,
      !!t.error,
      t.area,
      hiddenFish,
    );
    hint.className = t.error ? "warn" : "";
    hint.innerText =
      t.error ||
      t.notice ||
      (inspect
        ? "拖动旋转 · 双指缩放 · 预览时锁定物件"
        : t.tool === "pan"
          ? "拖动平移 · 双指缩放 · 点「编辑」继续布置"
          : t.tool === "floor"
            ? "按住拖动连续铺设 · 每次落笔算一步"
            : t.tool === "add"
              ? "轻点或拖动放置" + furniture[t.choice] + " · 松手落位"
              : t.tool === "plant"
                ? "轻点底砂种下" + pieces[t.choice] + " · 拖动调整位置"
                : t.tool === "copy"
                  ? "拖动框选地板与家具 · 松手复制"
                  : t.tool === "paste"
                    ? "点选粘贴位置的左上角"
                    : t.reef >= 0
                      ? "拖动造景 · 亮点标记根部 · 双指缩放"
                      : "拖动展缸或家具 · 金色标记为通道与座位前方");
  }
  function frame(entry = false) {
    view.frame(t.target, inspect, entry);
  }
  function choose(i: number) {
    t.reef = i;
    t.select();
    tab = 0;
    dialog = "";
    inspect = false;
    if (i >= 0) t.notice = "选择右侧造景，再点缸内底砂 · 可拖动已有造景";
    frame();
  }
  function open(i = -1) {
    if (session) return;
    closeHud();
    saved = { ...rig.goal };
    session = new Project(store.record);
    t = new Tools(session, view);
    main.classList.remove("hide");
    main.classList.add("design");
    hiddenFish = false;
    choose(i);
    refresh();
  }
  function exit(apply = false) {
    if (!session) return;
    if (apply) session.commit(store);
    if (apply) studio.rebuild(null, false);
    view.render(apply ? session.current : session.start, undefined, -1, true);
    view.clear();
    rig.aimAt(1.93);
    Object.assign(rig.goal, saved);
    session = undefined;
    input.reset();
    main.classList.remove("design");
  }
  function run(fn: () => void) {
    if (!session || t.draft) return;
    t.notice = t.error = "";
    try {
      fn();
    } catch (e) {
      t.error = (e as Error).message;
    }
    if (session) refresh();
  }
  function btn(
    parent: HTMLElement,
    title: string,
    fn: () => void,
    cls = "",
    disabled = false,
  ) {
    const b = document.createElement("button");
    b.innerText = title;
    b.className = cls;
    b.disabled = disabled;
    b.onclick = () => run(fn);
    parent.append(b);
    return b;
  }
  function block(cls = "row", parent = rack) {
    const n = document.createElement("div");
    n.className = cls;
    parent.append(n);
    return n;
  }
  function note(text: string, cls = "") {
    block("note " + cls).innerText = text;
  }
  function history(redo = false) {
    if (redo) t.project.redo();
    else t.project.undo();
    t.select();
    dialog = "";
  }
  function cancel() {
    if (dialog) {
      dialog = "";
      return;
    }
    if (t.project.changed) dialog = "discard";
    else exit();
  }
  function refresh() {
    const project = t.project,
      plan = t.plan,
      s = project.base.save;
    const { cost, score, list } = estimate(project.base, plan),
      balance = s.coins - cost;
    const room = plan.room;
    rack.replaceChildren();
    due.replaceChildren();
    rail.replaceChildren();
    ui.querySelector("strong")!.textContent = t.target
      ? t.target.id + " · 缸内造景"
      : "自由建造";
    ui.querySelector(".band span")!.textContent = t.target
      ? t.target.decor.length + " 件"
      : "美观 " + score + " / 100";
    node("billText").textContent =
      "花费 " + cost + " 金　 余 " + balance + " 金";
    node("billText").className = balance < 0 ? "warn" : "";
    const railBtn = (title: string, fn: () => void, on = false) =>
      btn(rail, title, fn, on ? "on" : "");
    if (!dialog) {
      btn(rail, "撤销", () => history(), "undo", !project.history.length);
      btn(rail, "重做", () => history(true), "undo", !project.future.length);
      block("cut", rail);
    }
    if (!inspect) {
      railBtn(
        t.tool === "pan" ? "编辑" : "平移",
        () => t.select(t.tool === "pan" ? "select" : "pan"),
        t.tool === "pan",
      );
      railBtn("－", () => input.zoom(0.8));
      railBtn("＋", () => input.zoom(1.25));
      railBtn("全览", () => frame());
      if (t.reef < 0) railBtn("入口", () => frame(true));
      else
        railBtn(
          hiddenFish ? "显示鱼群" : "隐藏鱼群",
          () => (hiddenFish = !hiddenFish),
          hiddenFish,
        );
    }
    railBtn(
      inspect ? "返回编辑" : "预览",
      () => {
        inspect = !inspect;
        frame();
      },
      inspect,
    );
    if (inspect) railBtn("昼夜", () => node("sun").click());
    if (dialog) {
      if (dialog === "discard") {
        note("放弃本次修改？", "brass");
        note("展厅将恢复进入建造前的布局，不扣金币。主动存下的方案仍然保留。");
        btn(due, "继续编辑", () => (dialog = ""));
        btn(due, "放弃修改", () => exit(), "gold");
      } else {
        note("核对建造清单", "brass");
        note("受影响展缸　" + (project.affected.join("、") || "无"));
        note("新增购置　" + (list.join("、") || "无"));
        note("入场和观赏通道已连通 · 收回家具存入本厅库存", "jade");
        note("余额　" + s.coins + " → " + balance + " 金");
        if (balance < 0) note("还差 " + -balance + " 金，请调整布置", "warn");
        btn(due, "返回", () => (dialog = ""));
        btn(due, "确认建造", () => exit(true), "gold", balance < 0);
      }
    } else {
      if (inspect) {
        note("自由观赏", "brass");
        note("拖动场景切换观赏角度，缩放查看细节。本次布置尚未结算。");
        block("line");
        note("本次布置", "brass");
        note("展缸改动　" + (project.affected.join("、") || "无"));
        note("展厅家具　" + plan.room.items.length + " 件");
        note("新增购置　" + (list.join("、") || "无"), "jade");
        btn(block(), "返回俯视编辑", () => {
          inspect = false;
          frame();
        });
      } else if (t.target) {
        const bar = block();
        btn(bar, "返回展厅", () => choose(-1));
        btn(
          bar,
          "选择 / 移动",
          () => t.select(),
          t.tool === "select" ? "on" : "",
        );
        if (t.piece) {
          note(
            pieces[t.piece.kind] +
              "   ·   " +
              Math.round(t.piece.size * 100) +
              "%",
            "brass",
          );
          const row = block();
          btn(row, "缩小", () => t.scale(-0.18));
          btn(row, "放大", () => t.scale(0.18));
          btn(row, "收回", () => t.remove());
        }
        const tiles = block("tiles");
        pieces.forEach((n, i) =>
          btn(
            tiles,
            n,
            () => t.select("plant", i),
            t.tool === "plant" && t.choice === i ? "on" : "",
          ).insertAdjacentHTML("afterbegin", icon(i + 10)),
        );
        note("造景免费 · 随展缸一起移动、旋转和换缸", "jade");
        btn(
          block(),
          "清空造景",
          () => {
            project.edit(
              (p) => (p.poses.find((a) => a.i === t.reef)!.decor = []),
            );
            t.select();
          },
          "",
          !t.target.decor.length,
        );
      } else {
        const tabs = block("tiles");
        ["选择", "地板", "绿植", "座椅", "灯光", "方案"].forEach((n, i) =>
          btn(
            tabs,
            n,
            () => {
              tab = i;
              t.select();
              rack.scrollTop = 0;
            },
            i === tab ? "on" : "",
          ),
        );
        if (tab === 0) {
          const p = t.tank,
            a = t.item;
          if (p || a) {
            const asset = p ? view.display(p).asset : undefined;
            note(
              (asset
                ? p!.id + " · " + types[asset.spec].name
                : furniture[a!.kind]) +
                "　" +
                (p?.turn ?? a?.turn ?? 0) * 90 +
                "°",
              "brass",
            );
            const row = block();
            btn(row, "旋转 90°", () => t.turn(), "on");
            if (a) btn(row, "收回", () => t.remove());
            if (p) btn(row, "缸内造景", () => choose(p.i), "gold");
            if (asset)
              note(
                "占地 " +
                  span(asset).cols +
                  " × " +
                  span(asset).rows +
                  " 格 · 拖动重新摆放",
              );
          } else
            note(
              "点选展缸或家具，拖动移动位置。旋转时同步调整观赏点和座位朝向。",
              "jade",
            );
          for (const pose of plan.poses) {
            const a = view.display(pose).asset;
            btn(
              block(),
              a.id + "   " + types[a.spec].name + "   Lv." + a.level,
              () => {
                t.select();
                t.selected = { type: "tank", i: pose.i };
              },
              p === pose ? "on" : "",
            );
          }
        } else if (tab < 5) {
          const owned = inventory(
            structuredClone(
              s.rooms?.[s.wing!] ?? { base: 0, tiles: {}, items: [] },
            ),
          );
          const tiles = block("tiles");
          const floor = tab === 1;
          (floor
            ? floors
            : furniture.slice((tab - 2) * 3, (tab - 1) * 3)
          ).forEach((name, j) => {
            const i = floor ? j : (tab - 2) * 3 + j;
            const n =
              (owned.counts[i] ?? 0) -
              room.items.filter((a) => a.kind === i).length;
            const price = floor
              ? owned.floors.includes(i) ||
                room.base === i ||
                Object.values(room.tiles).includes(i)
                ? "已选"
                : floorPrices[i] + " 金"
              : n > 0
                ? "库存 " + n
                : furniturePrices[i] + " 金";
            const action = floor ? "floor" : "add";
            const el = btn(
              tiles,
              name,
              () => t.select(action, i),
              t.tool === action && t.choice === i ? "on" : "",
            );
            el.insertAdjacentHTML("afterbegin", icon(floor ? 20 + i : i));
            el.insertAdjacentHTML("beforeend", "<small>" + price + "</small>");
          });
          if (floor) {
            btn(
              block(),
              "整厅铺设",
              () =>
                project.edit((d) => {
                  d.room.base = t.choice;
                  d.room.tiles = {};
                }),
              "",
              t.tool !== "floor",
            );
            note("同款地板本厅买断，按住拖动连铺。", "jade");
          } else
            note(
              "选择款式，再点空地放置。切回「选择」可移动、旋转和收回。",
              "jade",
            );
        } else {
          const row = block();
          btn(
            row,
            "框选复制",
            () => t.select("copy"),
            t.tool === "copy" ? "on" : "",
          );
          btn(
            row,
            "粘贴",
            () => t.select("paste"),
            t.tool === "paste" ? "on" : "",
            !t.paste,
          );
          if (canTour(project.base)) {
            note("示例布局 · 可撤销", "brass");
            const templates = block();
            for (const [i, name] of ["贝壳广场", "星光长廊"].entries())
              btn(templates, name, () => {
                project.edit((d) => tour(d, !!i));
                t.select();
                frame();
                t.notice = "已载入" + name + " · 预览后可继续修改";
              });
          }
          note("布局方案 · 本厅专用", "brass");
          for (let i = 0; i < 3; i++) {
            const r = block();
            btn(
              r,
              (project.slots[i] ? "覆盖 " : "存入 ") + ["A", "B", "C"][i],
              () => {
                project.saveSlot(store, i);
                t.notice = "方案已保存 · 尚未应用到展厅";
              },
            );
            btn(
              r,
              "载入草稿",
              () => {
                project.load(i);
                t.select();
                frame();
              },
              "",
              !project.slots[i],
            );
          }
          note("保存位置和装饰，不复制鱼和库存。载入后可撤销。");
        }
      }
      btn(due, "取消", cancel);
      btn(
        due,
        "结算建造",
        () => {
          dialog = "pay";
          rack.scrollTop = 0;
        },
        "gold",
        !project.changed,
      );
    }
    draw();
  }
  window.addEventListener(
    "keydown",
    (e) => {
      if (!session) return;
      if (
        e.key === "Escape" ||
        e.key === " " ||
        e.key === "r" ||
        e.ctrlKey ||
        e.metaKey
      ) {
        e.stopImmediatePropagation();
        if (e.key === "Escape") run(cancel);
        if (!dialog && e.key === "r" && !inspect) run(() => t.turn());
        if (
          !dialog &&
          (e.ctrlKey || e.metaKey) &&
          ["y", "z"].includes(e.key.toLowerCase())
        ) {
          e.preventDefault();
          run(() => history(e.shiftKey || e.key.toLowerCase() === "y"));
        }
      }
    },
    true,
  );
  node("build").onclick = () => open();
  return {
    open,
    get active() {
      return !!session;
    },
    resize() {
      if (session) frame();
    },
    state() {
      if (!session) return null;
      const pt = (c: number, r: number) =>
        view.inspectPoint({ x: X(c), z: Z(r) });
      const b = t.target && view.display(t.target);
      return {
        tool: t.tool,
        reef: t.reef,
        tab,
        inspect,
        dialog,
        selected: t.selected,
        error: t.error,
        undo: session.history.length,
        redo: session.future.length,
        plan: t.plan,
        cost: estimate(session.base, t.plan).cost,
        grid: [pt(0, 0), pt(1, 0), pt(0, 1)],
        basin: b && view.inspectPoint(b, 0.86),
        anchors:
          b &&
          t.target?.decor.map((d) => {
            const q = anchor(b, d);
            return view.inspectPoint(view.at(t.target!, q.x, q.z), 0.86);
          }),
      };
    },
  };
}
