import { kinds, accents, morphOf } from "../../../src/catalog";
import { wings } from "../../../src/ranks";
import { types, limit } from "../tanks/catalog";
import type { Voyage } from "./voyage";
export function choices(
  host: HTMLElement,
  v: Voyage,
  run: (action: () => void) => void,
) {
  const s = v.save,
    p = s.pending!,
    l = v.landing;
  const swap = l.screen === "swap",
    i = l.tank;
  host.replaceChildren();
  function line(text: string, cls = "") {
    const el = document.createElement("div");
    el.textContent = text;
    el.className = cls;
    host.append(el);
    return el;
  }
  line(kinds[p.id] + " · " + p.score + " 分", "catchName").style.color =
    accents[morphOf(p.id)];
  line(swap ? "请选择移回暂养箱的居民" : "选择入住展缸", "pickTitle");
  const list = line("", "destinations");
  const button = (parent: HTMLElement, text: string, fn: () => void) => {
    const b = document.createElement("button");
    b.textContent = text;
    b.onclick = () => run(fn);
    parent.append(b);
    return b;
  };
  if (swap) {
    s.exhibits[i].uids!.forEach((uid, j) => {
      const kind = s.exhibits[i].residents[j];
      const b = button(
        list,
        "#" +
          uid +
          "　" +
          kinds[kind] +
          "　" +
          s.exhibits[i].scores![j] +
          " 分",
        () => v.settle(i, uid),
      );
      b.style.borderLeftColor = accents[morphOf(kind)];
    });
  } else {
    s.fleet.active.forEach((a, j) => {
      const n = s.exhibits[j].residents.length,
        max = limit(a, s.rank);
      button(
        list,
        wings[s.tanks[j].wing ?? 0].name +
          " · " +
          a.id +
          "　" +
          types[a.spec].name +
          "　" +
          n +
          "/" +
          max +
          (n >= max ? "　换鱼" : "　入住"),
        () => v.target(j),
      );
    });
    if (!s.tanks.length) list.innerText = "当前还没有展缸，可以先送去暂养箱。";
  }
  const actions = line("", "boatActions");
  button(actions, "返回", () => l.back());
  if (!swap) button(actions, "先暂养", () => v.settle(-1));
}
