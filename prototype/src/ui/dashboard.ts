import { workshop } from "./workshop";
import type { Studio } from "../tanks/studio";
import { wings, wingCount } from "../../../src/ranks";
import { limit, types } from "../tanks/catalog";
import { kinds, morphName, accents, morphOf } from "../../../src/catalog";
import {
  Store,
  decode,
  preview,
  download,
  original,
  type Record3D,
} from "../bridge/storage";
import { Business, waiting } from "../simulation/business";
import { modelOf } from "../hall/collection";

const $ = (id: string) => document.getElementById(id)!;
export function dashboard(
  store: Store,
  sim: Business,
  studio: Studio,
  design: (i: number) => void,
  feed: (i: number) => void,
  bay: (focus: number) => void,
) {
  const s = sim.save,
    state = sim.state,
    panel = $("panel"),
    content = $("content"),
    root = document.querySelector("main")!;
  const { focus, solo } = studio;
  const shop = workshop(store, sim, studio, { show, line, button, tank });
  const wing = s.wing ?? 0;
  let current = "",
    selected = -1,
    last = "";
  function show(title: string, mode: string) {
    root.classList.remove("hide");
    if (
      (current === "tank" || current === "work") &&
      mode !== "tank" &&
      mode !== "work"
    ) {
      solo(selected, -1);
      focus(null);
    }
    current = mode;
    panel.hidden = false;
    $("title").textContent = title;
    content.replaceChildren();
    content.scrollTop = 0;
  }
  function close() {
    if (current === "tank" || current === "work") {
      solo(selected, -1);
      focus(null);
    }
    current = "";
    panel.hidden = true;
    content.replaceChildren();
  }
  function line(text: string, cls = "") {
    const node = document.createElement("div");
    node.className = cls;
    node.innerText = text;
    content.append(node);
    return node;
  }
  function button(text: string, fn: () => void, main = false) {
    const node = document.createElement("button");
    node.innerText = text;
    node.className = main ? "gold" : "";
    node.onclick = () => {
      try {
        fn();
      } catch (e) {
        message(String(e));
      }
    };
    content.append(node);
    return node;
  }
  function message(text: string) {
    const note = line(text, "warning");
    content.prepend(note);
    content.scrollTop = 0;
  }
  function replace(next: Record3D) {
    if (store.write(next)) location.reload();
    else message(store.error);
  }
  function confirm(next: Record3D, notes: string[] = []) {
    show("确认馆藏副本", "confirm");
    const a = next.save,
      n = a.exhibits.reduce((v, e) => v + e.residents.length, 0);
    line("Lv." + a.rank + "   ·   " + a.coins + " 金币", "highlight");
    line(
      a.tanks.length +
        " 口展缸   /   " +
        n +
        " 只在展   /   " +
        (a.individuals!.length - n) +
        " 只暂养",
    );
    line("将替换当前 3D 进度并保留上次快照。原版不受影响，两边进度独立。");
    button("确认载入", () => replace(next), true);
    button("取消", close);
    if (notes.length) line(notes.join("\n"));
  }
  function load(raw: string | null) {
    if (raw && JSON.parse(raw)?.format) confirm(decode(raw));
    else {
      const info = preview(raw);
      confirm(info.record, info.notes);
    }
  }
  function library(recent: number[] = []) {
    show("我的水族馆", "library");
    line(
      (sim.sample ? "示例馆" : "独立馆藏") +
        "   ·   " +
        s.tanks.length +
        " 缸   ·   " +
        s.individuals!.length +
        " 只",
      "highlight",
    );
    if (recent.length) {
      line("暂养箱 · 新伙伴", "highlight");
      for (const uid of recent) {
        const f = s.individuals!.find((f) => f.uid === uid)!;
        line("#" + uid + "　" + kinds[f.kind] + " · " + morphName(f.kind));
      }
      line("选择展缸，点「调整居民」将新伙伴接回。");
      for (const b of sim.floor.tanks)
        button("前往 " + s.tankIds[b.index], () => tank(b.index));
    }
    button("读取原版副本", () => load(original()), true);
    button("导入 JSON", () => $("file").click());
    line(
      "只读导入，确认前可预览。两版进度独立。若未找到同源存档，请用原浏览器打开原版地址并在末尾加 #export-3d。",
    );
    const link = document.createElement("a");
    link.href = "../index.html#export-3d";
    link.target = "_blank";
    link.rel = "noopener";
    link.innerText = "打开原版只读导出页 ↗";
    content.append(link);
    line("3D 存档", "highlight");
    button("导出进度", () => download(store.record));
    button("恢复备份", () => confirm(store.backup()));
    button(sim.sample ? "继续我的馆" : "体验示例馆", () =>
      replace(store.alternate()),
    );
    if (store.error) {
      message(store.error);
      button("重试保存", () => {
        if (store.write()) close();
        else message(store.error);
      });
    }
    line("展厅与馆藏", "highlight");
    for (let i = 0; i < wingCount(s.rank!); i++) {
      const j = i;
      button(
        wings[j].name,
        () => {
          if (j === wing) return library();
          if (store.switchWing(j)) location.reload();
          else message(store.error);
        },
        i === wing,
      );
    }
    for (const b of sim.floor.tanks)
      button(
        s.tankIds[b.index] +
          "  ·  " +
          s.exhibits[b.index].residents.length +
          " 只",
        () => tank(b.index),
      );
    const used = new Set(s.exhibits.flatMap((e) => e.uids!));
    const reserved = s.individuals!.filter((f) => !used.has(f.uid));
    line("暂养箱   ·   " + reserved.length + " 只", "highlight");
    for (const f of reserved)
      line("#" + f.uid + "  " + kinds[f.kind] + "  " + f.score + " 分");
  }
  function tank(i: number) {
    if (i < 0) {
      show("鲸鲨全景缸", "feature");
      line("公共展景 · 不占用馆藏名额");
      button("互动投喂", () => feed(i), true);
      button("潜入珊瑚浅湾", () => bay(1), true);
      return;
    }
    selected = i;
    show(
      s.tankIds[i] +
        "   " +
        types[s.fleet.active[i].spec].name +
        "   Lv." +
        s.tanks[i].level,
      "tank",
    );
    focus(i);
    solo(i, -1);
    shop.menu(i);
    button("互动投喂", () => feed(i), true);
    button("缸内造景", () => design(i));
    const e = s.exhibits[i];
    line(
      "居民 " +
        e.residents.length +
        " / " +
        limit(s.fleet.active[i], s.rank) +
        "     造景 " +
        e.decor.length +
        " 件",
      "highlight",
    );
    if (!e.residents.length) line("这口展缸暂时没有居民。");
    if (e.residents.length) line("点选个体独赏，再点一次恢复群游");
    e.residents.forEach((kind, j) => {
      const n = document.createElement("button");
      n.className = "resident";
      content.append(n);
      n.innerText =
        kinds[kind] +
        "   #" +
        e.uids![j] +
        "\n" +
        morphName(kind) +
        "  ·  " +
        e.scores![j] +
        " 分" +
        (modelOf(kind) ? "" : "  ·  像素预览");
      n.setAttribute("aria-pressed", "false");
      n.onclick = () => {
        const on = n.getAttribute("aria-pressed") !== "true";
        content
          .querySelectorAll(".resident")
          .forEach((b) => b.setAttribute("aria-pressed", "false"));
        n.setAttribute("aria-pressed", String(on));
        solo(i, on ? j : -1);
      };
      n.style.borderLeftColor = accents[morphOf(kind)];
    });
    if (sim.sample) button("潜入珊瑚浅湾", () => bay(i === 0 ? 2 : 5), true);
    button("返回展厅", close, true);
    button("全部展缸", () => library());
  }
  function report() {
    show("今日营业", "report");
    const d = state.daily,
      r = sim.rep;
    line(state.day + "   ·   全馆门票", "highlight");
    line("入馆 " + d.sold + " 人   ·   收入 " + d.revenue + " 金", "sum");
    line(
      "基础 " + d.base + "   +   人气 " + d.premium + "   +   装修 " + d.decor,
    );
    line(
      "拍照 " +
        d.photos +
        " 次    休息 " +
        d.rests +
        " 次    离馆 " +
        d.departed +
        " 人",
    );
    line("当前票价 " + r.price + " 金 / 人", "highlight");
    line(
      "基础 " +
        r.base +
        "   +   人气 " +
        r.premium +
        "   +   装修 " +
        r.decor.fee,
    );
    line(
      "人气 " +
        r.value +
        " / 100   ·   排队 " +
        state.people.filter(waiting).length +
        " 人",
    );
    line(
      "展缸成长 " +
        s.fleet.upgradeXP +
        " XP   ·   仓库 " +
        s.fleet.stock.length +
        " 口",
      "highlight",
    );
    line("仅结算当前展厅在线门票。查看报表时暂停营业。");
    button("返回营业", close, true);
  }
  $("close").onclick = close;
  $("library").onclick = () => library();
  $("report").onclick = report;
  $("warning").onclick = () => library();
  let lastX = 0;
  content.addEventListener("touchstart", (e) => {
    lastX = e.touches[0].clientX;
  });
  content.addEventListener("touchmove", (e) => {
    if (innerWidth < innerHeight) {
      const x = e.touches[0].clientX;
      content.scrollTop += x - lastX;
      lastX = x;
    }
  });
  const file = $("file") as HTMLInputElement;
  file.onchange = async () => {
    const f = file.files?.[0];
    file.value = "";
    if (!f) return;
    try {
      if (f.size > 8 * 1024 * 1024) throw Error("文件过大");
      load(await f.text());
    } catch (e) {
      message(String(e));
    }
  };
  $("name").textContent =
    (sim.sample ? "示例馆" : wings[wing].name) + " Lv." + s.rank;
  return {
    close,
    library,
    tank,
    preview: () => (current === "work" ? shop.preview() : null),
    get selected() {
      return current === "tank" ? selected : null;
    },
    get open() {
      return !!current;
    },
    get frozen() {
      return !!current && current !== "tank";
    },
    update() {
      const status = s.coins + " 金  ·  " + sim.count + " 人在馆";
      if (last !== status) {
        last = status;
        $("stats").textContent = status;
      }
      $("warning").hidden = !store.error;
      $("gain").style.opacity = String(Math.min(1, state.flash * 3));
      $("gain").style.transform = "translateY(" + (-1.5 + state.flash) + "em)";
      if (state.flash > 0) $("gain").textContent = "门票 +" + state.amount;
    },
  };
}
